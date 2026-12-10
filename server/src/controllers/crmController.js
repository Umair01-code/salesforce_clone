import { CrmRecord } from '../models/CrmRecord.js';

function buildStarterRecords(user) {
  const orgCompany = user.company || 'Acme Innovations';
  return [
    // Contacts
    {
      user: user._id,
      type: 'contact',
      title: 'Ayesha Siddiqui',
      subtitle: 'VP of Sales',
      email: 'ayesha.siddiqui@horizonlabs.io',
      phone: '+92 300 4128901',
      company: 'Horizon Labs',
      status: 'Active',
      notes: 'Interested in Agentforce Starter Suite for 45 reps.',
    },
    {
      user: user._id,
      type: 'contact',
      title: 'Marcus Vance',
      subtitle: 'Head of Customer Operations',
      email: 'm.vance@vertexcloud.com',
      phone: '+1 415 890 2314',
      company: 'Vertex Cloud',
      status: 'Qualified',
      notes: 'Requested Service Cloud & Omni-Channel routing walkthrough.',
    },
    {
      user: user._id,
      type: 'contact',
      title: 'Priya Nair',
      subtitle: 'Director of Growth Marketing',
      email: 'priya@solarisretail.com',
      phone: '+91 98201 55412',
      company: 'Solaris Retail',
      status: 'Active',
      notes: 'Evaluating Marketing Cloud automated customer journeys.',
    },
    // Accounts
    {
      user: user._id,
      type: 'account',
      title: 'Horizon Labs',
      subtitle: 'Technology • Enterprise',
      phone: '+92 42 35781900',
      company: 'Lahore, Pakistan',
      status: 'Customer',
      amount: 145000,
    },
    {
      user: user._id,
      type: 'account',
      title: 'Vertex Cloud',
      subtitle: 'SaaS & Cloud Infrastructure',
      phone: '+1 415 555 0198',
      company: 'San Francisco, CA',
      status: 'Prospect',
      amount: 88000,
    },
    {
      user: user._id,
      type: 'account',
      title: orgCompany,
      subtitle: 'Primary Workspace Account',
      company: 'Headquarters',
      status: 'Active',
      amount: 210000,
    },
    // Sales Deals / Opportunities
    {
      user: user._id,
      type: 'deal',
      title: 'Horizon Labs — Agentforce Rollout',
      subtitle: 'Horizon Labs',
      company: 'Horizon Labs',
      stage: 'Proposal / Quote',
      status: 'Open',
      amount: 64000,
      notes: 'Decision scheduled for end of quarter.',
    },
    {
      user: user._id,
      type: 'deal',
      title: 'Vertex Cloud — Service Desk Upgrade',
      subtitle: 'Vertex Cloud',
      company: 'Vertex Cloud',
      stage: 'Qualification',
      status: 'Open',
      amount: 42000,
    },
    {
      user: user._id,
      type: 'deal',
      title: 'Solaris Retail — Commerce + Marketing',
      subtitle: 'Solaris Retail',
      company: 'Solaris Retail',
      stage: 'Closed Won',
      status: 'Closed Won',
      amount: 95000,
    },
    // Service Cases
    {
      user: user._id,
      type: 'case',
      title: 'CASE-1042: SSO login latency on mobile app',
      subtitle: 'Horizon Labs • Ayesha Siddiqui',
      company: 'Horizon Labs',
      status: 'In Progress',
      priority: 'High',
      notes: 'Engineering reviewing token cache TTL.',
    },
    {
      user: user._id,
      type: 'case',
      title: 'CASE-1043: Bulk import CSV mapping question',
      subtitle: 'Vertex Cloud • Marcus Vance',
      company: 'Vertex Cloud',
      status: 'New',
      priority: 'Medium',
      notes: 'Customer wants field-mapping template for 2,000 leads.',
    },
    {
      user: user._id,
      type: 'case',
      title: 'CASE-1039: Add 5 additional Starter licenses',
      subtitle: 'Solaris Retail • Priya Nair',
      company: 'Solaris Retail',
      status: 'Closed',
      priority: 'Low',
    },
    // Marketing Campaigns
    {
      user: user._id,
      type: 'campaign',
      title: 'Q2 Agentic Enterprise Launch Series',
      subtitle: 'Email + Webinar • 4,280 recipients',
      status: 'Active',
      amount: 38, // open rate %
      notes: '38% open rate • 11.4% click-through rate',
    },
    {
      user: user._id,
      type: 'campaign',
      title: 'Starter Suite 60% Promo Outreach',
      subtitle: 'Drip Email • 1,950 recipients',
      status: 'Scheduled',
      amount: 42,
      notes: 'Scheduled to send automatically to qualified trial leads.',
    },
    // Commerce Orders
    {
      user: user._id,
      type: 'order',
      title: 'ORD-8821 • Starter Suite Annual (25 Seats)',
      subtitle: 'Horizon Labs',
      company: 'Horizon Labs',
      status: 'Fulfilled',
      amount: 7500,
    },
    {
      user: user._id,
      type: 'order',
      title: 'ORD-8822 • Data 360 Flex Credit Pack',
      subtitle: 'Solaris Retail',
      company: 'Solaris Retail',
      status: 'Processing',
      amount: 4200,
    },
    // Automations (Flows)
    {
      user: user._id,
      type: 'automation',
      title: 'Auto-Assign New Web Leads',
      subtitle: 'Trigger: New Lead created → Route by Country & notify owner',
      status: 'Active',
      active: true,
    },
    {
      user: user._id,
      type: 'automation',
      title: 'High-Priority Case Escalation',
      subtitle: 'Trigger: Case Priority = High → Alert Service Manager in 15 mins',
      status: 'Active',
      active: true,
    },
    {
      user: user._id,
      type: 'automation',
      title: 'Welcome Email on Closed Won Deal',
      subtitle: 'Trigger: Opportunity Stage = Closed Won → Launch Onboarding Flow',
      status: 'Paused',
      active: false,
    },
    // To Do List
    {
      user: user._id,
      type: 'todo',
      title: 'Process your first lead from Horizon Labs',
      subtitle: 'Sales • Due Today',
      completed: false,
    },
    {
      user: user._id,
      type: 'todo',
      title: 'Review Agentforce Coworker Agent insights',
      subtitle: 'Getting Started • Due Tomorrow',
      completed: false,
    },
    {
      user: user._id,
      type: 'todo',
      title: 'Complete Salesforce Guided Setup tour',
      subtitle: 'Onboarding • Completed',
      completed: true,
    },
  ];
}

export async function listCrmRecords(req, res, next) {
  try {
    const count = await CrmRecord.countDocuments({ user: req.user._id });
    if (count === 0) {
      await CrmRecord.insertMany(buildStarterRecords(req.user));
    }

    const filter = { user: req.user._id };
    if (req.query.type) {
      filter.type = String(req.query.type).trim().toLowerCase();
    }

    const items = await CrmRecord.find(filter).sort({ createdAt: -1 }).lean();
    return res.status(200).json({
      success: true,
      message: 'CRM workspace records retrieved.',
      data: { items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}

export async function createCrmRecord(req, res, next) {
  try {
    const body = req.body || {};
    const type = String(body.type || '').trim().toLowerCase();
    const title = String(body.title || '').trim();

    if (!type || !title) {
      return res.status(400).json({
        success: false,
        message: 'Record type and title are required.',
        data: null,
      });
    }

    const record = await CrmRecord.create({
      user: req.user._id,
      type,
      title,
      subtitle: String(body.subtitle || '').trim(),
      email: String(body.email || '').trim().toLowerCase(),
      phone: String(body.phone || '').trim(),
      company: String(body.company || '').trim(),
      status: String(body.status || 'Active').trim(),
      stage: String(body.stage || '').trim(),
      priority: String(body.priority || 'Medium').trim(),
      amount: Number(body.amount) || 0,
      active: body.active !== undefined ? Boolean(body.active) : true,
      completed: Boolean(body.completed),
      notes: String(body.notes || '').trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'CRM record created.',
      data: record,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateCrmRecord(req, res, next) {
  try {
    const allowed = [
      'title',
      'subtitle',
      'email',
      'phone',
      'company',
      'status',
      'stage',
      'priority',
      'amount',
      'active',
      'completed',
      'notes',
    ];
    const updates = {};
    for (const key of allowed) {
      if (req.body && key in req.body) {
        updates[key] = req.body[key];
      }
    }

    const record = await CrmRecord.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true },
    ).lean();

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'CRM record not found.',
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'CRM record updated.',
      data: record,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteCrmRecord(req, res, next) {
  try {
    const record = await CrmRecord.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    }).lean();

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'CRM record not found.',
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'CRM record deleted.',
      data: { id: record._id },
    });
  } catch (error) {
    return next(error);
  }
}
