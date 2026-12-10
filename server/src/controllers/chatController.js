import crypto from 'node:crypto';
import { GoogleGenAI } from '@google/genai';
import { ChatSession } from '../models/ChatSession.js';
import { CrmRecord } from '../models/CrmRecord.js';
import { CustomerStory } from '../models/CustomerStory.js';
import { Event } from '../models/Event.js';
import { Product } from '../models/Product.js';

const OPENING_MESSAGE =
  'Salesforce unifies data across sales, service, and marketing to automate workflows and deliver smarter experiences. What’s your biggest integration challenge?';

const MAX_MESSAGE_LENGTH = 2000;

let cachedClient = null;
let cachedApiKey = '';

function getGeminiApiKey() {
  return (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GEMINI_API_KEY ||
    ''
  ).trim();
}

function getGeminiClient() {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return null;
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

async function buildLiveContextSummary() {
  try {
    const [products, storyCount, eventCount] = await Promise.all([
      Product.find({}, { name: 1, href: 1 }).sort({ order: 1 }).limit(17).lean(),
      CustomerStory.countDocuments({ section: 'directory' }),
      Event.countDocuments(),
    ]);

    const productList = products.map((p) => `${p.name} (${p.href})`).join(', ');
    return [
      `Catalog products: ${productList || 'Agentforce, Data 360, Sales, Service, Marketing, Commerce, Tableau, Slack, MuleSoft, Platform'}.`,
      `Customer stories available at /customer-stories (${storyCount || 24} stories).`,
      `Featured events available at /events (${eventCount || 17} events including Dreamforce, Connections, World Tours).`,
      'Pricing starts with Starter Suite ($25 USD/user/mo) and Pro Suite ($100 USD/user/mo), detailed at /pricing.',
      'Free trial signup is at /get-started (Starter Suite) and /free-trial/sales (30-day Sales Enterprise Edition).',
      'Contact sales is at /contact or phone 1800-420-7332.',
    ].join('\n');
  } catch {
    return 'Products: Agentforce, Data 360, Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, Tableau, Slack. Starter Suite starts at $25/user/mo; Pro Suite at $100/user/mo. Free trial at /get-started; Contact at /contact.';
  }
}

async function buildUserOrgContext(user, agentName = 'Piper') {
  if (!user) return 'Visitor is browsing the public Salesforce website.';
  try {
    const records = await CrmRecord.find({ user: user._id })
      .sort({ createdAt: -1 })
      .limit(30)
      .lean();
    const contacts = records.filter((r) => r.type === 'contact');
    const deals = records.filter((r) => r.type === 'deal');
    const openDeals = deals.filter((d) => d.status !== 'Closed Won');
    const pipeline = openDeals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
    const openCases = records.filter((r) => r.type === 'case' && r.status !== 'Closed');
    const campaigns = records.filter((r) => r.type === 'campaign');
    const todos = records.filter((r) => r.type === 'todo' && !r.completed);

    const sampleContacts = contacts
      .slice(0, 5)
      .map((c) => `${c.title} (${c.company || c.subtitle || c.email})`)
      .join(', ');
    const sampleDeals = deals
      .slice(0, 5)
      .map((d) => `${d.title} [$${Number(d.amount || 0).toLocaleString()} - ${d.stage || d.status}]`)
      .join(', ');

    return [
      `Active Agent Persona: ${agentName} inside Salesforce Lightning Starter Org.`,
      `Logged-in user: ${user.name} (email: ${user.email}, company: ${user.company || 'Not set'}).`,
      `Org live data: ${contacts.length} contacts (${sampleContacts || 'none'}), ${openDeals.length} open deals worth $${pipeline.toLocaleString()} (${sampleDeals || 'none'}), ${openCases.length} open service cases, ${campaigns.length} marketing campaigns, ${todos.length} pending to-do tasks.`,
    ].join('\n');
  } catch {
    return `Logged-in user: ${user.name} (${user.email}).`;
  }
}

async function generateGeminiReply(historyMessages, userText, pagePath, user = null, agentMode = 'piper') {
  const ai = getGeminiClient();
  if (!ai) return null;

  const model = (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim();
  const [liveContext, userContext] = await Promise.all([
    buildLiveContextSummary(),
    buildUserOrgContext(user, agentMode === 'coworker' ? 'Coworker Agent' : 'Piper'),
  ]);

  const isCoworker = agentMode === 'coworker';
  const systemInstruction = [
    isCoworker
      ? 'You are Salesforce Agentforce Coworker Agent inside the logged-in user’s Salesforce Starter Org.'
      : 'You are Piper, the Salesforce AI SDR Agent embedded on Salesforce.com.',
    'Be warm, crisp, intelligent, accurate, and directly helpful (2-5 concise sentences, or clean bullet points when drafting emails, summarizing deals/cases, or listing steps).',
    isCoworker
      ? 'Use the user’s real name and live org records (contacts, deals, cases, campaigns, tasks) below whenever relevant. You can answer general questions, greet the user by name, summarize their pipeline/cases, draft outreach emails, and guide them through Salesforce.'
      : 'Answer product, pricing, Agentforce, Data 360, Slack, Tableau, industry, event, customer story, and general CRM questions thoroughly using the live site context below.',
    userContext,
    `Current page: ${pagePath}`,
    '--- Live Site Context ---',
    liveContext,
  ].join('\n');

  const contents = [
    ...historyMessages.slice(-10).map((msg) => ({
      role: msg.from === 'visitor' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userText }],
    },
  ];

  const config = {
    systemInstruction,
    temperature: 0.4,
    maxOutputTokens: 600,
    ...(model.startsWith('gemini-2.5') ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
  };

  const response = await ai.models.generateContent({
    model,
    contents,
    config,
  });

  const directText = typeof response?.text === 'string' ? response.text.trim() : '';
  if (directText) return directText;

  const fallbackParts = response?.candidates?.[0]?.content?.parts
    ?.map((part) => (typeof part?.text === 'string' ? part.text : ''))
    .join('')
    .trim();
  return fallbackParts || null;
}

async function generateFallbackReply(userText, user = null) {
  const lower = userText.toLowerCase();
  const firstName = user?.name?.trim()?.split(/\s+/)[0] || '';

  if (/\b(my name is|i am |i'm |hi\b|hello\b|hey\b)/.test(lower) && firstName) {
    return `Nice to meet you, ${firstName}! That's actually the same name as the current user in the system — so it sounds like you're already all set up here. How can I help you today?`;
  }

  if (user && /deal|pipeline|opportunity|lead|contact|case|ticket|task|todo|summary|org/.test(lower)) {
    const records = await CrmRecord.find({ user: user._id }).lean().catch(() => []);
    const contacts = records.filter((r) => r.type === 'contact').length;
    const openDeals = records.filter((r) => r.type === 'deal' && r.status !== 'Closed Won');
    const pipeline = openDeals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
    const openCases = records.filter((r) => r.type === 'case' && r.status !== 'Closed').length;
    return `Here’s a quick snapshot of your Salesforce Org, ${firstName || 'Trailblazer'}: you have ${contacts} contacts, ${openDeals.length} open deals totaling $${pipeline.toLocaleString()}, and ${openCases} open service cases. Add your GEMINI_API_KEY in server/.env to unlock full conversational AI responses here.`;
  }

  if (/starter|pro suite|price|pricing|cost|plan|edition/.test(lower)) {
    return 'Starter Suite starts at $25 USD/user/mo for essential sales, service, and marketing; Pro Suite is $100 USD/user/mo and adds deeper customization and automation. You can compare every tier at /pricing or launch a free trial at /get-started.';
  }

  if (/trial|free|demo|start|sign ?up/.test(lower)) {
    return 'You can launch a Starter Suite free trial in minutes at /get-started, or request a 30-day Sales Enterprise Edition trial at /free-trial/sales. Would you also like a sales specialist to reach out via /contact?';
  }

  if (/event|dreamforce|webinar|world tour|tdx|connections/.test(lower)) {
    const upcomingCount = await Event.countDocuments().catch(() => 17);
    return `We currently have ${upcomingCount || 17} featured Salesforce events and Agentforce World Tours live on /events — including Dreamforce, Connections, and on-demand Salesforce+ sessions.`;
  }

  if (/customer|story|stories|case study|wiley|fedex|pandora|genpact|indigo/.test(lower)) {
    const storyCount = await CustomerStory.countDocuments({ section: 'directory' }).catch(() => 24);
    return `Explore ${storyCount || 24} verified customer success stories at /customer-stories — filterable by Product, Industry, Business Size, and Topic to see how teams deploy Agentforce and Data 360.`;
  }

  if (/agentforce|agent|ai|piper|data 360|data cloud|slack|tableau|sales|service|marketing|commerce/.test(lower)) {
    const keyword =
      lower.match(/agentforce|data|slack|tableau|sales|service|marketing|commerce/)?.[0] ||
      'agentforce';
    const matched = await Product.findOne({ name: new RegExp(keyword, 'i') })
      .lean()
      .catch(() => null);
    if (matched) {
      return `${matched.name} helps your teams connect trusted data and autonomous AI agents in one unified CRM. ${matched.tagline || matched.description} Explore details at ${matched.href} or speak with our team at /contact.`;
    }
  }

  if (/contact|call|phone|support|help|rep|sales specialist/.test(lower)) {
    return 'You can request a callback from our sales team at /contact or call us directly at 1800-420-7332. For existing customer support and Success Plans, visit /support.';
  }

  return 'I can walk you through how Salesforce brings Agentforce, Data 360, Slack, and Customer 360 apps together for your business. Ask me about pricing, free trials, customer stories, upcoming events, or connect with a specialist at /contact.';
}

export async function postMessage(req, res, next) {
  try {
    const text = String(req.body?.message ?? '').trim();
    if (!text) {
      return res.status(400).json({
        success: false,
        message: 'Message text is required.',
        data: null,
      });
    }

    if (text.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
        data: null,
      });
    }

    const sessionId =
      String(req.body?.sessionId ?? '').trim() || `piper_${crypto.randomUUID()}`;
    const pagePath = String(req.body?.pagePath ?? '/').trim();
    const agentMode = String(req.body?.agentMode ?? 'piper').trim().toLowerCase();

    let session = await ChatSession.findOne({ sessionId });
    if (!session) {
      session = new ChatSession({
        sessionId,
        user: req.user?._id || null,
        pagePath,
        messages:
          agentMode === 'coworker'
            ? []
            : [{ from: 'piper', text: OPENING_MESSAGE }],
      });
    } else if (req.user && !session.user) {
      session.user = req.user._id;
    }

    let replyText = null;
    let provider = 'fallback';
    try {
      replyText = await generateGeminiReply(session.messages, text, pagePath, req.user, agentMode);
      if (replyText) provider = 'gemini';
    } catch (aiError) {
      console.warn('[Ask Piper] Gemini fallback triggered:', aiError.message);
    }

    if (!replyText) {
      replyText = await generateFallbackReply(text, req.user);
    }

    session.pagePath = pagePath;
    session.messages.push({ from: 'visitor', text }, { from: 'piper', text: replyText });
    await session.save();

    return res.status(200).json({
      success: true,
      data: {
        sessionId: session.sessionId,
        provider,
        reply: { from: 'piper', text: replyText },
        messages: session.messages,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getSession(req, res, next) {
  try {
    const session = await ChatSession.findOne({
      sessionId: req.params.sessionId,
    }).lean();

    if (!session) {
      return res.status(200).json({
        success: true,
        data: {
          sessionId: req.params.sessionId,
          messages: [{ from: 'piper', text: OPENING_MESSAGE }],
        },
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        sessionId: session.sessionId,
        messages: session.messages,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteSession(req, res, next) {
  try {
    await ChatSession.findOneAndDelete({ sessionId: req.params.sessionId });
    return res.status(200).json({
      success: true,
      message: 'Chat session cleared.',
      data: null,
    });
  } catch (error) {
    return next(error);
  }
}
