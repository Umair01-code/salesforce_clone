import { useEffect, useRef, useState } from 'react';
import { api } from '../../lib/api.js';

const COWORKER_SESSION_KEY = 'sf-clone-coworker-session';

const AGENTS = [
  { id: 'coworker', label: 'Coworker Agent', subtitle: 'General CRM & Workspace Assistant' },
  { id: 'sales', label: 'Sales Coach', subtitle: 'Pipeline, Deals & Outreach' },
  { id: 'service', label: 'Service Agent', subtitle: 'Cases & Customer Resolution' },
];

const STARTER_PROMPTS = [
  'Summarize my open deals and pipeline',
  'What open service cases need attention?',
  'Draft a follow-up email for Horizon Labs',
];

function BotAvatar() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[#0176d3]">
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
        <circle cx="12" cy="13" r="6.5" stroke="currentColor" strokeWidth="1.9" />
        <path d="M8.5 6.5L7 4.5M15.5 6.5L17 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9.8" cy="12.5" r="1.2" fill="currentColor" />
        <circle cx="14.2" cy="12.5" r="1.2" fill="currentColor" />
        <path d="M9.5 15.6c.7.7 1.5 1 2.5 1s1.8-.3 2.5-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function UserAvatar() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0ea5e9] text-white">
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3.3 0-6 1.8-6 4v1h12v-1c0-2.2-2.7-4-6-4z" />
      </svg>
    </span>
  );
}

export default function CoworkerAgentPanel({
  open,
  onClose,
  activeModule = 'Home',
  externalPrompt = '',
  onExternalPromptConsumed,
  userName = '',
}) {
  const [agentMenuOpen, setAgentMenuOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);
  const [pinned, setPinned] = useState(true);
  const [showContextTip, setShowContextTip] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [provider, setProvider] = useState('');
  const [feedback, setFeedback] = useState({});
  const [copiedIdx, setCopiedIdx] = useState(-1);
  const [sessionId, setSessionId] = useState(() => {
    try {
      return localStorage.getItem(COWORKER_SESSION_KEY) || '';
    } catch {
      return '';
    }
  });

  const scrollRef = useRef(null);

  useEffect(() => {
    if (!open || !sessionId) return undefined;
    let active = true;
    api
      .get(`/api/chat/${encodeURIComponent(sessionId)}`)
      .then((res) => {
        if (active && Array.isArray(res?.data?.messages) && res.data.messages.length > 0) {
          const filtered = res.data.messages.filter(
            (m) => !(res.data.messages.length === 1 && m.from === 'piper'),
          );
          if (filtered.length > 0) setMessages(filtered);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open, sessionId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending]);

  async function submitPrompt(rawText) {
    const text = String(rawText || '').trim();
    if (!text || sending) return;

    setDraft('');
    setMessages((prev) => [...prev, { from: 'visitor', text }]);
    setSending(true);

    try {
      const res = await api.post('/api/chat/message', {
        sessionId: sessionId || undefined,
        message: text,
        pagePath: `/org/${activeModule.toLowerCase()}`,
        agentMode: 'coworker',
      });
      if (res?.data?.sessionId) {
        setSessionId(res.data.sessionId);
        try {
          localStorage.setItem(COWORKER_SESSION_KEY, res.data.sessionId);
        } catch {
          // ignore
        }
      }
      if (res?.data?.provider) {
        setProvider(res.data.provider);
      }
      if (Array.isArray(res?.data?.messages) && res.data.messages.length > 0) {
        setMessages(res.data.messages);
      } else if (res?.data?.reply) {
        setMessages((prev) => [...prev, res.data.reply]);
      }
    } catch {
      const firstName = userName?.trim()?.split(/\s+/)[0] || 'there';
      setMessages((prev) => [
        ...prev,
        {
          from: 'piper',
          text: `Hi ${firstName}! I couldn't reach the backend API right now. Make sure the server is running and GEMINI_API_KEY is configured in server/.env.`,
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  useEffect(() => {
    if (!open || !externalPrompt) return undefined;
    const timer = window.setTimeout(() => {
      submitPrompt(externalPrompt);
      onExternalPromptConsumed?.();
    }, 0);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, externalPrompt]);

  async function handleClearChat() {
    if (sessionId) {
      api.delete(`/api/chat/${encodeURIComponent(sessionId)}`).catch(() => {});
    }
    setMessages([]);
    setFeedback({});
    setSessionId('');
    try {
      localStorage.removeItem(COWORKER_SESSION_KEY);
    } catch {
      // ignore
    }
  }

  function handleCopy(text, idx) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(-1), 1600);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitPrompt(draft);
    }
  }

  if (!open) return null;

  return (
    <aside
      aria-label="Coworker Agent"
      className={`flex h-full w-full shrink-0 flex-col border-l border-[#d8dee6] bg-white shadow-[-6px_0_24px_rgba(3,45,96,0.08)] sm:w-[360px] ${
        pinned ? '' : 'fixed top-[92px] right-0 bottom-8 z-40'
      }`}
    >
      {/* Header matching Salesforce Coworker Agent screenshot */}
      <header className="relative flex items-center justify-between border-b border-[#e5ebf2] px-4 py-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setAgentMenuOpen((o) => !o)}
            className="inline-flex cursor-pointer items-center gap-1.5 font-display text-[17px] font-semibold text-[#0176d3] hover:text-[#032d60]"
          >
            <span>{selectedAgent.label}</span>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
              <path d="M4 6l4 4 4-4H4z" />
            </svg>
          </button>

          {agentMenuOpen ? (
            <div className="absolute top-full left-0 z-30 mt-2 w-60 rounded-xl border border-[#d8dee6] bg-white p-1.5 shadow-lg">
              {AGENTS.map((ag) => (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => {
                    setSelectedAgent(ag);
                    setAgentMenuOpen(false);
                  }}
                  className={`flex w-full cursor-pointer flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-[#eaf5fe] ${
                    selectedAgent.id === ag.id ? 'bg-[#eaf5fe]' : ''
                  }`}
                >
                  <span className="text-sm font-semibold text-[#032d60]">{ag.label}</span>
                  <span className="text-[11px] text-[#5c6b73]">{ag.subtitle}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-1 text-[#0176d3]">
          <button
            type="button"
            onClick={handleClearChat}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded hover:bg-[#eaf5fe]"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M4 5h12v8H8l-4 3V5z" strokeLinejoin="round" />
              <path d="M8.5 7.5l3 3m0-3l-3 3" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setShowContextTip((v) => !v)}
            title="AI Engine & Org Context"
            aria-label="AI Engine & Org Context"
            className={`grid h-7 w-7 cursor-pointer place-items-center rounded hover:bg-[#eaf5fe] ${
              showContextTip ? 'bg-[#eaf5fe]' : ''
            }`}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M10 2a6 6 0 0 0-3.5 10.87V15a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-2.13A6 6 0 0 0 10 2zm-1.5 15h3v1h-3v-1z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPinned((p) => !p)}
            title={pinned ? 'Unpin panel' : 'Pin panel'}
            aria-label={pinned ? 'Unpin panel' : 'Pin panel'}
            className={`grid h-7 w-7 cursor-pointer place-items-center rounded hover:bg-[#eaf5fe] ${
              pinned ? 'bg-[#eaf5fe]' : ''
            }`}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M12.5 3.5l4 4-1.5 1.5-1-.5-3.2 3.2.7 2.8-1.4 1.4-2.6-2.6-3.3 3.3-1-1 3.3-3.3-2.6-2.6 1.4-1.4 2.8.7 3.2-3.2-.5-1L12.5 3.5z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close Coworker Agent"
            aria-label="Close Coworker Agent"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded hover:bg-[#eaf5fe]"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {showContextTip ? (
        <div className="border-b border-[#e5ebf2] bg-[#f4f8fe] px-4 py-2.5 text-[11.5px] leading-5 text-[#032d60]">
          <p className="font-semibold">
            Engine: {provider === 'gemini' ? 'Google Gemini API (Live)' : 'Google Gemini Ready (Active context)'}
          </p>
          <p className="text-[#444]">
            Grounded with your logged-in profile, Contacts, Deals, Cases, Campaigns, and active module ({activeModule}).
          </p>
        </div>
      ) : null}

      {/* Scrollable conversation thread */}
      <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-2.5 rounded-xl bg-[#f3f5f8] p-3.5">
              <BotAvatar />
              <div className="text-[13px] leading-5 text-[#181818]">
                <p>
                  Hi{userName ? `, ${userName.split(' ')[0]}` : ''}! I&apos;m your{' '}
                  <strong>{selectedAgent.label}</strong> powered by Gemini AI. Ask me anything about
                  your contacts, open deals, service cases, or Salesforce workflows.
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-wide text-[#5c6b73] uppercase">
                Try asking
              </p>
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitPrompt(prompt)}
                  className="block w-full cursor-pointer rounded-lg border border-[#d8dee6] bg-white px-3 py-2 text-left text-xs font-medium text-[#032d60] transition-colors hover:border-[#0176d3] hover:bg-[#eaf5fe]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) =>
            msg.from === 'visitor' ? (
              <div key={`u-${idx}`} className="flex items-start gap-2.5 px-1">
                <UserAvatar />
                <p className="pt-1 text-[13.5px] leading-5 text-[#181818]">{msg.text}</p>
              </div>
            ) : (
              <div key={`b-${idx}`} className="rounded-xl bg-[#f3f5f8] p-3.5">
                <div className="flex items-start gap-2.5">
                  <BotAvatar />
                  <div className="min-w-0 flex-1 space-y-2 whitespace-pre-line text-[13.5px] leading-[1.55] text-[#181818]">
                    {msg.text}
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-end gap-2 text-[#0176d3]">
                  <button
                    type="button"
                    aria-label="Helpful"
                    onClick={() => setFeedback((f) => ({ ...f, [idx]: 'up' }))}
                    className={`cursor-pointer rounded p-1 transition-colors hover:bg-[#dbeafe] ${
                      feedback[idx] === 'up' ? 'bg-[#dbeafe] text-[#022ac0]' : ''
                    }`}
                  >
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                      <path d="M2 10h3v8H2v-8zm16 1c0-1.1-.9-2-2-2h-4.3l.7-3.4.02-.25c0-.32-.13-.62-.35-.83L11.2 3.7 6.6 8.3c-.37.36-.6.86-.6 1.4v6.3c0 1.1.9 2 2 2h6.8c.83 0 1.54-.5 1.84-1.22l1.86-4.34c.06-.18.1-.37.1-.56V11z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Not helpful"
                    onClick={() => setFeedback((f) => ({ ...f, [idx]: 'down' }))}
                    className={`cursor-pointer rounded p-1 transition-colors hover:bg-[#dbeafe] ${
                      feedback[idx] === 'down' ? 'bg-[#dbeafe] text-[#ba0517]' : ''
                    }`}
                  >
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                      <path d="M18 10h-3V2h3v8zM2 9c0 1.1.9 2 2 2h4.3l-.7 3.4-.02.25c0 .32.13.62.35.83l.87.82 4.6-4.6c.37-.36.6-.86.6-1.4V4c0-1.1-.9-2-2-2H5.2c-.83 0-1.54.5-1.84 1.22L1.5 7.56c-.06.18-.1.37-.1.56V9z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Copy response"
                    onClick={() => handleCopy(msg.text, idx)}
                    className="cursor-pointer rounded p-1 text-[11px] font-semibold transition-colors hover:bg-[#dbeafe]"
                  >
                    {copiedIdx === idx ? (
                      <span>Copied</span>
                    ) : (
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                        <path d="M6 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6l-4-4H6zm5 1.5L14.5 7H11V3.5z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            ),
          )
        )}

        {sending ? (
          <div className="flex items-center gap-2.5 rounded-xl bg-[#f3f5f8] p-3 text-xs text-[#5c6b73]">
            <BotAvatar />
            <span>Coworker Agent is thinking…</span>
          </div>
        ) : null}
      </div>

      {/* Bottom rounded navy-bordered prompt input matching screenshots */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitPrompt(draft);
        }}
        className="border-t border-[#e5ebf2] bg-white px-3 pt-2.5 pb-2"
      >
        <div className="relative rounded-xl border-2 border-[#032d60] bg-white p-2 focus-within:border-[#0176d3] focus-within:ring-2 focus-within:ring-[#0176d3]/20">
          <textarea
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your task or ask a question..."
            className="block w-full resize-none border-0 bg-transparent pr-8 text-[13px] leading-5 text-[#181818] outline-none placeholder:text-[#5c6b73]"
          />
          <button
            type="submit"
            disabled={!draft.trim() || sending}
            aria-label="Send message"
            className="absolute right-2.5 bottom-2 cursor-pointer rounded p-1 text-[#0176d3] transition-colors hover:bg-[#eaf5fe] disabled:cursor-not-allowed disabled:text-[#b0b8c4]"
          >
            <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
              <path d="M2.5 3.5l15 6.5-15 6.5 2.5-6.5-2.5-6.5zm3.3 5.5l-.8 2 6.8-1-6-1z" />
            </svg>
          </button>
        </div>
        <p className="mt-1.5 text-[10.5px] text-[#5c6b73]">
          Agentforce is AI and can make mistakes.
        </p>
      </form>
    </aside>
  );
}
