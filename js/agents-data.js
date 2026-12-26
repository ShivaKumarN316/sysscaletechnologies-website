// ==========================================================================
// SYS Scale Technologies — Agent Catalog Data
// Version: 1.0
// To add a new agent: copy an object below, give it a unique id, and it
// automatically appears on /agents.html and the homepage gallery.
// ==========================================================================

const AGENT_CATALOG = [
  {
    id: 'support',
    name: 'Customer Support Agent',
    short: 'Auto-resolves Tier-1 support tickets 24/7 in any language.',
    icon: '🎧',
    tier: 'STARTER',
    category: 'support',
    benefits: [
      '60-80% ticket auto-resolution',
      'Multilingual (EN, AR, HI, ES, FR)',
      'Zendesk / Intercom / Freshdesk integration',
      'Knowledge base self-update'
    ],
    status: 'live',
    price: '₹4,999/mo'
  },
  {
    id: 'sdr',
    name: 'SDR / Sales Outbound Agent',
    short: 'Researches leads, writes personalized outreach, books meetings.',
    icon: '📈',
    tier: 'GROWTH',
    category: 'sales',
    benefits: [
      'Lead research & enrichment',
      'Multi-touch email + LinkedIn sequences',
      'CRM hygiene (Salesforce / HubSpot)',
      'Pay per booked meeting option'
    ],
    status: 'live',
    price: '₹9,999/mo'
  },
  {
    id: 'legal',
    name: 'Legal Document Agent',
    short: 'Reviews contracts, extracts clauses, flags risks, drafts redlines.',
    icon: '📄',
    tier: 'ENTERPRISE',
    category: 'legal',
    benefits: [
      'Contract review vs company playbook',
      'Clause extraction & comparison',
      'Redline generation with suggested language',
      'GDPR / UAE DPDP compliance checks'
    ],
    status: 'live',
    price: '₹19,999/mo'
  },
  {
    id: 'healthcare',
    name: 'Healthcare Admin Agent',
    short: 'Prior authorization, medical coding, claims processing, appointment coordination.',
    icon: '🏥',
    tier: 'ENTERPRISE',
    category: 'healthcare',
    benefits: [
      'Prior authorization automation',
      'ICD-10 / CPT coding assistance',
      'HIPAA-compliant admin workflows',
      'Insurance verification'
    ],
    status: 'live',
    price: '₹24,999/mo'
  },
  {
    id: 'realestate',
    name: 'Real Estate Back-Office Agent',
    short: 'Listing creation, instant lead response, lease abstraction, CMA generation.',
    icon: '🏠',
    tier: 'GROWTH',
    category: 'realestate',
    benefits: [
      'Auto-generated property listings',
      '5-minute lead response',
      'Lease abstraction & key terms',
      'Comparative market analysis'
    ],
    status: 'live',
    price: '₹7,999/mo'
  },
  {
    id: 'logistics',
    name: 'Logistics / Supply Chain Agent',
    short: 'Multi-carrier tracking, customs documentation, perishable goods monitoring.',
    icon: '🚚',
    tier: 'ENTERPRISE',
    category: 'logistics',
    benefits: [
      'Multi-carrier correlation',
      'TradeNet / Mersal / FASAH integration',
      'Perishable goods protocol',
      'Cold chain exception handling'
    ],
    status: 'live',
    price: '₹17,999/mo'
  },
  {
    id: 'it-helpdesk',
    name: 'IT Helpdesk / DevOps Agent',
    short: 'Password resets, access provisioning, incident triage, runbook execution.',
    icon: '💻',
    tier: 'GROWTH',
    category: 'it',
    benefits: [
      '30-50% ticket deflection',
      'ServiceNow / Jira integration',
      'Runbook automation',
      'SLA tracking'
    ],
    status: 'live',
    price: '₹11,999/mo'
  },
  {
    id: 'finance',
    name: 'Finance & Accounting Agent',
    short: 'Reconciliation, AP/AR processing, invoice matching, variance reports.',
    icon: '💰',
    tier: 'ENTERPRISE',
    category: 'finance',
    benefits: [
      '3-way invoice matching',
      'Bank reconciliation',
      'Audit-ready reporting',
      'Variance analysis'
    ],
    status: 'coming-soon',
    price: 'Contact us'
  },
  {
    id: 'recruiting',
    name: 'Recruiting Agent',
    short: 'Candidate sourcing, screening, scheduling, interview summaries.',
    icon: '👥',
    tier: 'GROWTH',
    category: 'hr',
    benefits: [
      'Resume screening at scale',
      'Bias-audited scoring',
      'Interview scheduling',
      'ATS integration'
    ],
    status: 'coming-soon',
    price: '₹12,999/mo'
  }
];

// Helper: get agent by id
function getAgent(id) {
  return AGENT_CATALOG.find(a => a.id === id);
}

// Helper: get agents by category
function getAgentsByCategory(category) {
  if (category === 'all') return AGENT_CATALOG;
  return AGENT_CATALOG.filter(a => a.category === category);
}

// Helper: status badge HTML
function statusBadge(status) {
  if (status === 'live') {
    return '<span class="agent-status live">● Live</span>';
  }
  return '<span class="agent-status coming">● Coming Soon</span>';
}

// Helper: render agent card HTML
function renderAgentCard(agent) {
  return `
    <article class="agent-card" data-category="${agent.category}">
      <div class="agent-header" style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">
        <div class="agent-icon" style="font-size:2rem;">${agent.icon}</div>
        ${statusBadge(agent.status)}
      </div>
      <h3>${agent.name}</h3>
      <p>${agent.short}</p>
      <ul class="agent-benefits" style="list-style:none;margin:1.5rem 0;">
        ${agent.benefits.map(b => `<li style="margin-bottom:0.5rem;font-size:0.9rem;color:#475569;">• ${b}</li>`).join('')}
      </ul>
      <div class="agent-footer" style="display:flex;justify-content:space-between;align-items:center;">
        <span class="agent-price" style="font-weight:700;color:#0f172a;">${agent.price}</span>
        <button class="agent-btn" onclick="bookDemo('${agent.id}')">Book Demo</button>
      </div>
    </article>
  `;
}

// Global: book demo for a specific agent
function bookDemo(agentId) {
  const agent = getAgent(agentId);
  const subject = encodeURIComponent(`Demo Request: ${agent.name} - SYS Scale Technologies`);
  const body = encodeURIComponent(
    `Hi SYS Scale Team,\n\nI'm interested in a demo of the ${agent.name}.\n\nCompany:\nContact Person:\nEmail:\nPhone:\nPreferred demo time:\n\nThank you.`
  );
  window.location.href = `mailto:hello@sysscale.in?subject=${subject}&body=${body}`;
}