import React, { useState, useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Sparkles,
  Play,
  RotateCcw,
  Check,
  CheckCircle2,
  X,
  ArrowRight,
  Zap,
  Cpu,
  ShieldCheck,
  Lock,
  Activity,
  Terminal,
  Sliders,
  BarChart3,
  FileCode2,
  Search,
  ChevronRight,
  ChevronDown,
  Clock,
  DollarSign,
  Users,
  Layers,
  GitBranch,
  MessageSquare,
  Mail,
  Database,
  AlertCircle,
  Pause,
  ExternalLink,
  Code2,
  Globe,
  Menu
} from 'lucide-react';

// ============================================================================
// CUSTOM SVG BRAND & INTEGRATION ICONS
// ============================================================================
const SynthFlowLogo = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none">
    <defs>
      <linearGradient id="sf-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6366F1" />
        <stop offset="55%" stopColor="#818CF8" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
    <rect width="36" height="36" rx="10" fill="url(#sf-grad)" fillOpacity="0.16" />
    <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="9.25" stroke="url(#sf-grad)" strokeWidth="1.5" />
    <path
      d="M11 13.5C11 11.8431 12.3431 10.5 14 10.5H22.5M25 22.5C25 24.1569 23.6569 25.5 22 25.5H13.5M14.5 18H21.5"
      stroke="url(#sf-grad)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="24" cy="10.5" r="2.5" fill="#10B981" />
    <circle cx="12" cy="25.5" r="2.5" fill="#6366F1" />
  </svg>
);

const IntegrationIcon = ({ id }) => {
  switch (id) {
    case 'slack':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5z" fill="#E01E5A" />
          <path d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5z" fill="#36C5F0" />
          <path d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5z" fill="#2EB67D" />
          <path d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5z" fill="#ECB22E" />
        </svg>
      );
    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 16V8l7.5 8V8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'stripe':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#635BFF" />
          <path
            d="M11.6 9.8c0-.6.5-.9 1.3-.9 1.1 0 2.4.4 3.4 1V7.1c-1.1-.4-2.2-.6-3.4-.6-2.8 0-4.6 1.4-4.6 3.7 0 3.6 4.9 3 4.9 4.6 0 .7-.6 1-1.5 1-1.3 0-2.8-.5-4-1.2v2.9c1.3.6 2.6.8 4 .8 2.9 0 4.8-1.4 4.8-3.8 0-3.8-4.9-3.1-4.9-4.7z"
            fill="#fff"
          />
        </svg>
      );
    case 'hubspot':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="13" cy="12" r="4" stroke="#FF7A59" strokeWidth="2.2" />
          <circle cx="13" cy="4.5" r="1.8" fill="#FF7A59" />
          <circle cx="19.5" cy="15.5" r="1.8" fill="#FF7A59" />
          <circle cx="6.5" cy="15.5" r="2.2" stroke="#FF7A59" strokeWidth="1.8" />
          <path d="M13 6.3V8M16.5 13.8l1.6 1M9.5 13.8l-1.3.8" stroke="#FF7A59" strokeWidth="1.8" />
        </svg>
      );
    case 'linear':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#818CF8" strokeWidth="2" />
          <path d="M4.5 14.5L14.5 4.5M7 18L18 7M10.5 20.5L20.5 10.5" stroke="#818CF8" strokeWidth="1.8" />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <ellipse cx="12" cy="6.5" rx="7" ry="3.2" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M5 6.5v5.5c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V6.5" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M5 12v5.5c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V12" stroke="#38BDF8" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="#F43F5E" strokeWidth="1.8" />
          <path d="M4 7l8 6 8-6" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};

// ============================================================================
// DATA CONSTANTS FOR ALL 7 INTERACTIVE SECTIONS
// ============================================================================
const HERO_PRESETS = [
  {
    id: 'support',
    label: 'Auto-Reply Support Tickets',
    prompt: 'When an urgent Zendesk ticket arrives, classify intent with Claude 3.5, draft an empathetic fix from docs, and post to #vip-support.',
    totalLatency: '342ms',
    nodes: [
      {
        step: '01 • TRIGGER',
        title: 'Zendesk Webhook',
        subtitle: 'ticket.created (priority: urgent)',
        latency: '28ms',
        icon: 'webhook'
      },
      {
        step: '02 • AI AGENT',
        title: 'Claude 3.5 Reasoning',
        subtitle: 'RAG Docs + Sentiment Triage',
        latency: '218ms',
        icon: 'agent'
      },
      {
        step: '03 • ACTION',
        title: 'Slack + Auto-Draft',
        subtitle: 'Posted to #vip-support + Reply',
        latency: '96ms',
        icon: 'action'
      }
    ],
    payload: {
      event: 'ticket.resolved_autonomous',
      ticket_id: 'ZD-9482',
      confidence: 0.984,
      model_routed: 'claude-3-5-sonnet',
      action_taken: 'Drafted SSO SAML fix & notified @oncall in #vip-support'
    }
  },
  {
    id: 'crm',
    label: 'Enrich CRM Leads',
    prompt: 'On new enterprise signup, enrich firmographics via Clearbit + LinkedIn, score ICP fit with GPT-4o, and sync hot leads to HubSpot.',
    totalLatency: '418ms',
    nodes: [
      {
        step: '01 • TRIGGER',
        title: 'Signup Event Stream',
        subtitle: 'user.registered (work_email)',
        latency: '34ms',
        icon: 'webhook'
      },
      {
        step: '02 • AI AGENT',
        title: 'GPT-4o Lead Scorer',
        subtitle: 'Firmographic Enrichment + ICP',
        latency: '272ms',
        icon: 'agent'
      },
      {
        step: '03 • ACTION',
        title: 'HubSpot + AE Alert',
        subtitle: 'Deal Created ($48k ARR Est.)',
        latency: '112ms',
        icon: 'action'
      }
    ],
    payload: {
      event: 'lead.enriched',
      domain: 'kinetix.io',
      icp_score: 94,
      model_routed: 'gpt-4o-2024-11',
      action_taken: 'Assigned Tier-1 AE & queued personalized sequence'
    }
  },
  {
    id: 'revenue',
    label: 'Weekly Revenue Digest',
    prompt: 'Every Monday at 8:00 AM, query Stripe MRR + churn cohorts, synthesize board-ready insights via Gemini 2.5 Pro, and email founders.',
    totalLatency: '295ms',
    nodes: [
      {
        step: '01 • TRIGGER',
        title: 'Cron + Stripe Sync',
        subtitle: 'Monday 08:00 UTC • 1,420 subs',
        latency: '41ms',
        icon: 'webhook'
      },
      {
        step: '02 • AI AGENT',
        title: 'Gemini 2.5 Pro Analyst',
        subtitle: 'Net Dollar Retention & Anomaly Check',
        latency: '186ms',
        icon: 'agent'
      },
      {
        step: '03 • ACTION',
        title: 'Executive Digest Email',
        subtitle: 'Delivered to founders@acme.ai',
        latency: '68ms',
        icon: 'action'
      }
    ],
    payload: {
      event: 'digest.dispatched',
      net_mrr: '$148,920 (+11.4%)',
      ndr: '118.2%',
      model_routed: 'gemini-2.5-pro',
      action_taken: 'Sent interactive KPI brief to 4 executive recipients'
    }
  }
];

const MODEL_ROUTER_DATA = [
  {
    id: 'claude',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    latency: '142ms',
    latencyPct: 74,
    cost: '$0.003 / 1K tok',
    accuracy: '99.4%',
    bestFor: 'Complex multi-step tool calling, nuanced customer replies & code synthesis',
    fallback: 'Auto-failover → GPT-4o (18ms switch)'
  },
  {
    id: 'gpt4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    latency: '118ms',
    latencyPct: 86,
    cost: '$0.0025 / 1K tok',
    accuracy: '99.1%',
    bestFor: 'Structured JSON extraction, CRM lead scoring & rapid classification',
    fallback: 'Auto-failover → Gemini 2.5 Pro (14ms switch)'
  },
  {
    id: 'gemini',
    name: 'Gemini 2.5 Pro',
    provider: 'Google DeepMind',
    latency: '96ms',
    latencyPct: 94,
    cost: '$0.00125 / 1K tok',
    accuracy: '99.3%',
    bestFor: '2M-token context digests, log analytics & high-throughput batch agents',
    fallback: 'Auto-failover → Claude 3.5 Sonnet (16ms switch)'
  }
];

const LIVE_LOG_STREAM = [
  { status: '200 OK', latency: '140ms', flow: 'support-triage-v2', time: 'just now' },
  { status: '200 OK', latency: '96ms', flow: 'stripe-mrr-sync', time: '2s ago' },
  { status: 'AGENT_STEP', latency: '58ms', flow: 'hubspot-enrichment', time: '5s ago' },
  { status: '200 OK', latency: '112ms', flow: 'github-pr-reviewer', time: '9s ago' },
  { status: '200 OK', latency: '84ms', flow: 'notion-spec-writer', time: '14s ago' },
  { status: 'GUARDRAIL_PASS', latency: '19ms', flow: 'pii-redactor-edge', time: '18s ago' }
];

const INTEGRATIONS = [
  { id: 'slack', name: 'Slack', category: 'Messaging', connected: true },
  { id: 'notion', name: 'Notion', category: 'Knowledge', connected: true },
  { id: 'github', name: 'GitHub', category: 'Engineering', connected: true },
  { id: 'stripe', name: 'Stripe', category: 'Billing', connected: true },
  { id: 'hubspot', name: 'HubSpot', category: 'CRM', connected: true },
  { id: 'linear', name: 'Linear', category: 'Issues', connected: true },
  { id: 'postgres', name: 'Postgres', category: 'Database', connected: false },
  { id: 'gmail', name: 'Gmail', category: 'Email', connected: true }
];

const SANDBOX_NODES = [
  {
    id: 'node-1',
    type: 'TRIGGER',
    title: 'Stripe Invoice Paid',
    meta: 'webhook.v2 • invoice.paid',
    model: 'Deterministic Event',
    temp: 0.0,
    prompt: 'Listen for invoice.paid events where amount_paid >= 25000 ($250+).'
  },
  {
    id: 'node-2',
    type: 'ROUTER',
    title: 'ICP Tier Classifier',
    meta: 'Rule + Semantic Branch',
    model: 'GPT-4o Mini',
    temp: 0.1,
    prompt: 'Classify customer domain into Enterprise (>200 seats) or Growth.'
  },
  {
    id: 'node-3',
    type: 'AI AGENT',
    title: 'Onboarding Architect',
    meta: 'Claude 3.5 Sonnet • Tools: 4',
    model: 'Claude 3.5 Sonnet',
    temp: 0.3,
    prompt: 'Generate tailored 30-day workspace rollout plan & provision API keys.'
  },
  {
    id: 'node-4',
    type: 'ACTION',
    title: 'Slack + Postgres Sync',
    meta: 'Multi-destination Output',
    model: 'Transactional Commit',
    temp: 0.0,
    prompt: 'Insert provisioning record into Postgres and notify #enterprise-wins.'
  }
];

const ANALYTICS_DATA = {
  '24H': {
    runs: '18,492',
    success: '99.94%',
    latency: '124ms',
    saved: '$4,820',
    bars: [48, 62, 55, 78, 84, 92, 74, 88, 96, 81, 90, 100],
    labels: ['00h', '02h', '04h', '06h', '08h', '10h', '12h', '14h', '16h', '18h', '20h', '22h']
  },
  '7D': {
    runs: '129,840',
    success: '99.92%',
    latency: '131ms',
    saved: '$33,400',
    bars: [65, 74, 82, 79, 91, 95, 100],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  '30D': {
    runs: '548,210',
    success: '99.95%',
    latency: '119ms',
    saved: '$142,900',
    bars: [52, 58, 63, 69, 74, 78, 85, 89, 94, 100],
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10']
  }
};

const AGENT_LOGS_TABLE = [
  {
    id: 'run_99482a',
    agent: 'VIP Support Triage Agent',
    status: '200 OK',
    model: 'Claude 3.5 Sonnet',
    duration: '142ms',
    tokens: '1,284 tok',
    timestamp: '2 mins ago',
    trace: [
      '1. Webhook received from Zendesk (#ZD-9482) — Customer tier: Enterprise.',
      '2. Semantic search matched 3 docs in Notion Knowledge Base (score: 0.94).',
      '3. Drafted SAML 2.0 assertion fix & dispatched Slack alert to #vip-support.'
    ]
  },
  {
    id: 'run_99481f',
    agent: 'Enterprise Refund Guardrail',
    status: 'Needs Review',
    model: 'GPT-4o',
    duration: '218ms',
    tokens: '940 tok',
    timestamp: '7 mins ago',
    trace: [
      '1. Refund request detected for $1,450.00 (exceeds $500 autonomous threshold).',
      '2. Policy check passed, paused execution awaiting human approval in Slack.',
      '3. Escalated to @finance-approvers with 1-click Approve/Reject card.'
    ]
  },
  {
    id: 'run_99479c',
    agent: 'Inbound Lead Enrichment',
    status: '200 OK',
    model: 'Gemini 2.5 Pro',
    duration: '96ms',
    tokens: '2,110 tok',
    timestamp: '14 mins ago',
    trace: [
      '1. New signup detected: sarah@linearscale.dev (Series B, 180 employees).',
      '2. Enriched tech stack (AWS, Kubernetes, Postgres) & assigned ICP Score: 96/100.',
      '3. Created HubSpot Deal & booked AE round-robin task.'
    ]
  },
  {
    id: 'run_99475e',
    agent: 'GitHub PR Security Auditor',
    status: '200 OK',
    model: 'Claude 3.5 Sonnet',
    duration: '310ms',
    tokens: '4,620 tok',
    timestamp: '29 mins ago',
    trace: [
      '1. Analyzed 14 changed files in PR #412 (auth-middleware).',
      '2. Verified zero hardcoded secrets and validated JWT expiration checks.',
      '3. Posted inline summary comment & applied "security-verified" label.'
    ]
  }
];

const TESTIMONIALS = [
  {
    quote:
      'SynthFlow replaced 14 brittle Zapier chains and custom Python cron jobs in a single afternoon. Our support agents now resolve Tier-1 tickets autonomously with full audit logs.',
    author: 'Elena Rostova',
    role: 'Co-Founder & CTO, Kinetix Cloud',
    metric: '3.4x faster support resolution',
    initials: 'ER',
    accent: 'from-indigo-500 to-purple-500'
  },
  {
    quote:
      'The Multi-Model AI Router and Human-in-the-Loop guardrails gave our enterprise security team immediate confidence to ship autonomous revenue workflows to production.',
    author: 'Marcus Vance',
    role: 'VP of Operations, VervePay',
    metric: '40 hrs/week saved',
    initials: 'MV',
    accent: 'from-emerald-500 to-teal-500'
  },
  {
    quote:
      'Being able to inspect live JSON payloads, latency per node, and instant model failover feels like Linear and Vercel built an AI orchestration engine.',
    author: 'Devika Nair',
    role: 'Founder, StackPulse AI',
    metric: '99.96% autonomous accuracy',
    initials: 'DN',
    accent: 'from-sky-500 to-indigo-500'
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Obsidian Dark Mode (#09090B) default + Light Mode switch
  const [darkMode, setDarkMode] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Section 1: Hero Workflow Simulator State
  const [activePresetIdx, setActivePresetIdx] = useState(0);
  const [simStep, setSimStep] = useState(3); // 0=idle, 1=node1, 2=node2, 3=completed
  const [autoDemoActive, setAutoDemoActive] = useState(false);

  // Section 2: Bento Grid Interactive States
  const [selectedModelId, setSelectedModelId] = useState('claude');
  const [logsPaused, setLogsPaused] = useState(false);
  const [logOffset, setLogOffset] = useState(0);
  const [requireApproval, setRequireApproval] = useState(true);
  const [approvalDecision, setApprovalDecision] = useState('pending'); // 'pending' | 'approved' | 'rejected'
  const [integrationState, setIntegrationState] = useState(() =>
    INTEGRATIONS.reduce((acc, item) => ({ ...acc, [item.id]: item.connected }), {})
  );
  const [activeSecurityBadge, setActiveSecurityBadge] = useState('SOC2 Type II');

  // Section 3: Mini-Dashboard Sandbox State
  const [sandboxTab, setSandboxTab] = useState('builder'); // 'builder' | 'analytics' | 'logs'
  const [selectedSandboxNodeId, setSelectedSandboxNodeId] = useState('node-3');
  const [sandboxTemp, setSandboxTemp] = useState(0.3);
  const [sandboxModel, setSandboxModel] = useState('Claude 3.5 Sonnet');
  const [nodeTestOutput, setNodeTestOutput] = useState(null);
  const [analyticsRange, setAnalyticsRange] = useState('7D');
  const [hoveredBarIdx, setHoveredBarIdx] = useState(null);
  const [logSearch, setLogSearch] = useState('');
  const [logStatusFilter, setLogStatusFilter] = useState('All');
  const [expandedLogId, setExpandedLogId] = useState('run_99482a');

  // Section 4: ROI Calculator State
  const [teamSize, setTeamSize] = useState(25);
  const [tasksPerWeek, setTasksPerWeek] = useState(18);
  const [hourlyRate, setHourlyRate] = useState(65);

  // Section 5: Pricing Toggle State
  const [yearlyBilling, setYearlyBilling] = useState(true);

  // Interactive Quick-Launch Modal State
  const [launchModal, setLaunchModal] = useState({ open: false, plan: 'Pro ($39/mo)' });
  const [modalEmail, setModalEmail] = useState('');
  const [modalWorkspace, setModalWorkspace] = useState('');
  const [modalSubmitted, setModalSubmitted] = useState(false);

  const activePreset = HERO_PRESETS[activePresetIdx];
  const activeModel = MODEL_ROUTER_DATA.find((m) => m.id === selectedModelId) || MODEL_ROUTER_DATA[0];
  const selectedSandboxNode =
    SANDBOX_NODES.find((n) => n.id === selectedSandboxNodeId) || SANDBOX_NODES[2];

  // Trigger animated packet execution across the 3 Hero nodes
  const triggerWorkflowSimulation = (presetIndex = activePresetIdx) => {
    setActivePresetIdx(presetIndex);
    setSimStep(1);
    setTimeout(() => setSimStep(2), 450);
    setTimeout(() => setSimStep(3), 950);
  };

  // Guided "Watch Interactive Demo" auto-walkthrough across all 3 presets
  useEffect(() => {
    if (!autoDemoActive) return;
    let stepCounter = 0;
    triggerWorkflowSimulation(0);
    const interval = setInterval(() => {
      stepCounter += 1;
      if (stepCounter >= HERO_PRESETS.length) {
        setAutoDemoActive(false);
        clearInterval(interval);
        return;
      }
      triggerWorkflowSimulation(stepCounter);
    }, 2400);
    return () => clearInterval(interval);
  }, [autoDemoActive]);

  // Live auto-scrolling execution stream in Bento Card 2
  useEffect(() => {
    if (logsPaused) return;
    const timer = setInterval(() => {
      setLogOffset((prev) => (prev + 1) % LIVE_LOG_STREAM.length);
    }, 2100);
    return () => clearInterval(timer);
  }, [logsPaused]);

  // ROI Calculations (each automated task saves ~18 mins = 0.3 hrs on average)
  const monthlyHoursSaved = Math.round(teamSize * tasksPerWeek * 4.33 * 0.3);
  const monthlyDollarSavings = monthlyHoursSaved * hourlyRate;
  const annualNetImpact = monthlyDollarSavings * 12;

  // Filtered Sandbox Logs
  const filteredSandboxLogs = AGENT_LOGS_TABLE.filter((row) => {
    const matchesStatus = logStatusFilter === 'All' || row.status === logStatusFilter;
    const matchesQuery =
      row.agent.toLowerCase().includes(logSearch.toLowerCase()) ||
      row.id.toLowerCase().includes(logSearch.toLowerCase()) ||
      row.model.toLowerCase().includes(logSearch.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const scrollToSection = (id) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openOnboarding = (planName = 'Starter ($0/mo)') => {
    setLaunchModal({ open: true, plan: planName });
    setModalSubmitted(false);
  };

  // Obsidian Dark Mode (#09090B) vs Crisp Light Mode palette
  const ui = darkMode
    ? {
        page: 'bg-[#09090B] text-[#FAFAFA]',
        nav: 'bg-[#09090B]/80 border-white/[0.08]',
        card: 'bg-[#111115] border-white/[0.08]',
        cardElevated: 'bg-[#16161D] border-white/[0.12]',
        subtleBg: 'bg-[#0D0D11] border-white/[0.07]',
        muted: 'text-[#A1A1AA]',
        faint: 'text-[#71717A]',
        border: 'border-white/[0.08]',
        pill: 'bg-white/[0.04] border-white/[0.1] text-zinc-200',
        input: 'bg-[#09090B] border-white/[0.12] text-white placeholder-zinc-500 focus:border-indigo-500'
      }
    : {
        page: 'bg-[#F8FAFC] text-[#09090B]',
        nav: 'bg-white/85 border-zinc-200/90',
        card: 'bg-white border-zinc-200/90 shadow-sm',
        cardElevated: 'bg-zinc-50 border-zinc-200',
        subtleBg: 'bg-zinc-100/80 border-zinc-200/80',
        muted: 'text-zinc-600',
        faint: 'text-zinc-500',
        border: 'border-zinc-200',
        pill: 'bg-zinc-100 border-zinc-200 text-zinc-800',
        input: 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:border-indigo-600'
      };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${ui.page} selection:bg-indigo-500 selection:text-white`}>
      {/* ====================================================================
          1. STICKY GLASS NAVBAR
      ==================================================================== */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 ${ui.nav}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <SynthFlowLogo />
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-base sm:text-lg">SynthFlow AI</span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-400 border border-indigo-500/25">
                v2.4
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {[
              { label: 'Features', target: 'features' },
              { label: 'Sandbox', target: 'sandbox' },
              { label: 'ROI Calculator', target: 'roi' },
              { label: 'Pricing', target: 'pricing' }
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className={`${ui.muted} hover:text-indigo-400 transition-colors cursor-pointer`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Theme Toggle + Primary CTA */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle Obsidian Dark Mode or Light Mode"
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${ui.card} hover:border-indigo-500/50`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Obsidian Dark Mode'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            <button
              onClick={() => openOnboarding('Starter ($0/mo)')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
            >
              <span>Start Building Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className={`md:hidden p-2 rounded-xl border ${ui.card}`}
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <div className={`md:hidden px-4 pt-2 pb-4 border-t space-y-1.5 ${ui.nav}`}>
            {[
              { label: 'Features', target: 'features' },
              { label: 'Sandbox', target: 'sandbox' },
              { label: 'ROI Calculator', target: 'roi' },
              { label: 'Pricing', target: 'pricing' }
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-indigo-500/10"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileNavOpen(false);
                openOnboarding('Starter ($0/mo)');
              }}
              className="w-full mt-2 py-2.5 rounded-xl text-sm font-semibold bg-indigo-500 text-white"
            >
              Start Building Free
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          HERO SECTION + LIVE INTERACTIVE WORKFLOW SIMULATOR
      ==================================================================== */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        {/* Subtle Linear/Vercel Ambient Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[440px] rounded-full blur-3xl opacity-20 bg-gradient-to-tr from-indigo-600 via-violet-600 to-emerald-500"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left: Bold Headline & Primary Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${ui.pill}`}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>SynthFlow Engine v2.4 • Autonomous Agents</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.06]">
                Orchestrate{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
                  Autonomous AI Agents
                </span>{' '}
                in Production.
              </h1>

              <p className={`text-base sm:text-lg leading-relaxed max-w-xl ${ui.muted}`}>
                Replace brittle scripts with deterministic multi-agent pipelines. Route across Claude 3.5, GPT-4o, and Gemini 2.5 Pro with sub-150ms latency, human-in-the-loop approvals, and full payload observability.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => openOnboarding('Starter ($0/mo)')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-xl shadow-indigo-500/25 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start Building Free</span>
                </button>

                <button
                  onClick={() => setAutoDemoActive((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                    autoDemoActive
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-400'
                      : `${ui.card} hover:border-indigo-500/50`
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{autoDemoActive ? 'Playing Guided Walkthrough...' : 'Watch Interactive Demo'}</span>
                </button>
              </div>

              {/* Trust Strip */}
              <div className={`pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium ${ui.faint}`}>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> No credit card required
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> SOC2 Type II Certified
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> 99.99% Edge SLA
                </span>
              </div>
            </div>

            {/* Hero Right: Interactive Prompt-to-Workflow Simulator */}
            <div className="lg:col-span-6">
              <div className={`rounded-2xl border p-4 sm:p-6 shadow-2xl relative overflow-hidden ${ui.card}`}>
                {/* Top Simulator Header */}
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className={`ml-2 text-xs font-mono ${ui.faint}`}>live-workflow-simulator.sf</span>
                  </div>

                  <button
                    onClick={() => triggerWorkflowSimulation(activePresetIdx)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25 border border-indigo-500/30 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Run Flow</span>
                  </button>
                </div>

                {/* 3 Clickable Preset Buttons */}
                <div className="mt-4">
                  <div className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${ui.faint}`}>
                    Select Autonomous Workflow Preset:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {HERO_PRESETS.map((preset, idx) => {
                      const isSelected = idx === activePresetIdx;
                      return (
                        <button
                          key={preset.id}
                          onClick={() => {
                            setAutoDemoActive(false);
                            triggerWorkflowSimulation(idx);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-500/25'
                              : `${ui.subtleBg} ${ui.muted} hover:border-indigo-500/40`
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Prompt Preview Box */}
                <div className={`mt-4 p-3 rounded-xl border text-xs leading-relaxed font-mono ${ui.subtleBg}`}>
                  <span className="text-indigo-400 font-semibold">PROMPT &gt; </span>
                  <span className={ui.muted}>{activePreset.prompt}</span>
                </div>

                {/* 3 Connected AI Nodes Execution Pipeline */}
                <div className="mt-5 space-y-2.5">
                  {activePreset.nodes.map((node, index) => {
                    const stepNum = index + 1;
                    const isDone = simStep >= stepNum;
                    const isProcessing = simStep === stepNum - 1;

                    return (
                      <React.Fragment key={node.title}>
                        <div
                          className={`p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between gap-3 ${
                            isDone
                              ? darkMode
                                ? 'bg-[#15151E] border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.08)]'
                                : 'bg-emerald-50/60 border-emerald-400'
                              : isProcessing
                              ? 'border-indigo-500/70 bg-indigo-500/10'
                              : `${ui.subtleBg} opacity-60`
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                                isDone
                                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                                  : 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400'
                              }`}
                            >
                              {index === 0 && <Zap className="w-4 h-4" />}
                              {index === 1 && <Cpu className="w-4 h-4" />}
                              {index === 2 && <MessageSquare className="w-4 h-4" />}
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-semibold">
                                {node.step}
                              </div>
                              <div className="text-sm font-bold truncate">{node.title}</div>
                              <div className={`text-xs truncate ${ui.muted}`}>{node.subtitle}</div>
                            </div>
                          </div>

                          {/* Live Status + Latency Pill */}
                          <div className="flex flex-col items-end shrink-0 gap-1">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold ${
                                isDone
                                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                              }`}
                            >
                              {isDone ? '200 OK' : 'RUNNING...'}
                            </span>
                            <span className={`text-[11px] font-mono ${ui.faint}`}>{node.latency}</span>
                          </div>
                        </div>

                        {/* Animated Connector Line */}
                        {index < 2 && (
                          <div className="flex items-center justify-center h-3">
                            <div
                              className={`w-0.5 h-full transition-colors duration-300 ${
                                simStep > stepNum ? 'bg-emerald-400' : 'bg-indigo-500/30'
                              }`}
                            />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Live JSON Output Payload Footer */}
                <div className={`mt-4 p-3 rounded-xl border font-mono text-[11px] ${ui.subtleBg}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-emerald-400 font-semibold">OUTPUT PAYLOAD</span>
                    <span className={ui.faint}>Total E2E: {activePreset.totalLatency}</span>
                  </div>
                  <pre className={`overflow-x-auto leading-relaxed ${ui.muted}`}>
                    {JSON.stringify(activePreset.payload, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. BENTO GRID FEATURE SHOWCASE (ASYMMETRIC 5-CARD LAYOUT)
      ==================================================================== */}
      <section id="features" className={`py-20 sm:py-28 border-t ${ui.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
              Engineered for Reliability
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Everything required to run AI agents safely at scale.
            </h2>
            <p className={`text-sm sm:text-base ${ui.muted}`}>
              Click through live model benchmarks, inspect real-time streaming logs, and test human approval guardrails directly below.
            </p>
          </div>

          {/* Asymmetric 12-Column Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* CARD 1 (Large - 7 cols): Multi-Model AI Router */}
            <div className={`lg:col-span-7 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between ${ui.card}`}>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-400">
                    <Cpu className="w-4 h-4" />
                    <span>MULTI-MODEL AI ROUTER</span>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                    Zero-Downtime Failover
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                  Route every step to the optimal frontier model
                </h3>
                <p className={`text-sm mb-6 ${ui.muted}`}>
                  Compare live latency, token cost, and reasoning accuracy across Anthropic, OpenAI, and Google models with automatic fallback routing.
                </p>

                {/* Model Selector Tabs */}
                <div className={`grid grid-cols-3 gap-2 p-1.5 rounded-xl border mb-6 ${ui.subtleBg}`}>
                  {MODEL_ROUTER_DATA.map((model) => {
                    const active = model.id === selectedModelId;
                    return (
                      <button
                        key={model.id}
                        onClick={() => setSelectedModelId(model.id)}
                        className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer truncate ${
                          active
                            ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                            : `${ui.muted} hover:text-indigo-400`
                        }`}
                      >
                        {model.name}
                      </button>
                    );
                  })}
                </div>

                {/* Live Metrics Breakdown for Selected Model */}
                <div className={`p-5 rounded-xl border space-y-4 ${ui.subtleBg}`}>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className={`text-[11px] font-mono uppercase ${ui.faint}`}>P50 Latency</div>
                      <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-0.5">
                        {activeModel.latency}
                      </div>
                    </div>
                    <div>
                      <div className={`text-[11px] font-mono uppercase ${ui.faint}`}>Blended Cost</div>
                      <div className="text-base sm:text-xl font-bold mt-1">{activeModel.cost}</div>
                    </div>
                    <div>
                      <div className={`text-[11px] font-mono uppercase ${ui.faint}`}>Eval Accuracy</div>
                      <div className="text-xl sm:text-2xl font-extrabold text-indigo-400 mt-0.5">
                        {activeModel.accuracy}
                      </div>
                    </div>
                  </div>

                  {/* Animated Speed Bar */}
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className={ui.muted}>Throughput &amp; Token Speed</span>
                      <span className="font-mono text-emerald-400">{activeModel.latencyPct}% Speed Index</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        style={{ width: `${activeModel.latencyPct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className={ui.muted}>{activeModel.bestFor}</span>
                    <span className="font-mono text-indigo-400 shrink-0">{activeModel.fallback}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2 (5 cols): Real-Time Execution Logs */}
            <div className={`lg:col-span-5 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between ${ui.card}`}>
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400">
                    <Activity className="w-4 h-4" />
                    <span>REAL-TIME EXECUTION LOGS</span>
                  </div>
                  <button
                    onClick={() => setLogsPaused((p) => !p)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${ui.subtleBg}`}
                  >
                    {logsPaused ? <Play className="w-3 h-3 text-emerald-400" /> : <Pause className="w-3 h-3 text-amber-400" />}
                    <span>{logsPaused ? 'Resume' : 'Live'}</span>
                  </button>
                </div>

                <h3 className="text-xl font-bold mb-2">Sub-second telemetry stream</h3>
                <p className={`text-sm mb-5 ${ui.muted}`}>
                  Every agent reasoning step, tool call, and webhook response is streamed with millisecond precision.
                </p>

                {/* Live Scrolling Log Badges */}
                <div className="space-y-2.5">
                  {[0, 1, 2, 3].map((offset) => {
                    const item = LIVE_LOG_STREAM[(logOffset + offset) % LIVE_LOG_STREAM.length];
                    return (
                      <div
                        key={`${item.flow}-${offset}`}
                        className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs font-mono transition-all duration-300 ${ui.subtleBg}`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold shrink-0">
                            {item.status} • {item.latency}
                          </span>
                          <span className="truncate font-medium">{item.flow}</span>
                        </div>
                        <span className={`text-[11px] shrink-0 ${ui.faint}`}>{item.time}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CARD 3 (4 cols): Human-in-the-Loop Approval */}
            <div className={`lg:col-span-4 rounded-2xl border p-6 flex flex-col justify-between ${ui.card}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-semibold text-amber-400">
                    HUMAN-IN-THE-LOOP
                  </span>
                  <button
                    onClick={() => setRequireApproval((prev) => !prev)}
                    aria-label="Toggle Human Approval Guardrail"
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      requireApproval ? 'bg-indigo-500' : 'bg-zinc-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        requireApproval ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <h3 className="text-lg font-bold mb-1.5">Approval Guardrails</h3>
                <p className={`text-xs leading-relaxed mb-4 ${ui.muted}`}>
                  Pause high-stakes actions (refunds &gt; $500, production deploys) for 1-click Slack sign-off.
                </p>
              </div>

              {/* Interactive Mini Approval Ticket */}
              <div className={`p-3.5 rounded-xl border space-y-3 ${ui.subtleBg}`}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">Refund #INV-884 ($1,250)</span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-400">
                    {requireApproval ? 'Awaiting Sign-off' : 'Auto-Approved'}
                  </span>
                </div>

                {approvalDecision === 'pending' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setApprovalDecision('approved')}
                      className="py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-colors cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => setApprovalDecision('rejected')}
                      className="py-1.5 rounded-lg text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 transition-colors cursor-pointer"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-semibold ${
                        approvalDecision === 'approved' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {approvalDecision === 'approved'
                        ? '✓ Approved & Executed'
                        : '✕ Blocked by Reviewer'}
                    </span>
                    <button
                      onClick={() => setApprovalDecision('pending')}
                      className="underline text-[11px] text-indigo-400 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* CARD 4 (4 cols): 50+ One-Click Integrations */}
            <div className={`lg:col-span-4 rounded-2xl border p-6 flex flex-col justify-between ${ui.card}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-semibold text-indigo-400">
                    50+ INTEGRATIONS
                  </span>
                  <span className={`text-[11px] font-mono ${ui.faint}`}>OAuth2 &amp; Webhooks</span>
                </div>
                <h3 className="text-lg font-bold mb-1.5">Connect your entire stack</h3>
                <p className={`text-xs leading-relaxed mb-4 ${ui.muted}`}>
                  Click any integration tile below to toggle live workspace authorization.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {INTEGRATIONS.map((tool) => {
                  const isConnected = integrationState[tool.id];
                  return (
                    <button
                      key={tool.id}
                      onClick={() =>
                        setIntegrationState((prev) => ({ ...prev, [tool.id]: !prev[tool.id] }))
                      }
                      title={`${tool.name} — Click to toggle connection`}
                      className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer relative ${
                        isConnected
                          ? 'border-indigo-500/45 bg-indigo-500/10'
                          : `${ui.subtleBg} opacity-55 hover:opacity-100`
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full absolute top-1.5 right-1.5 ${
                          isConnected ? 'bg-emerald-400' : 'bg-zinc-600'
                        }`}
                      />
                      <IntegrationIcon id={tool.id} />
                      <span className="text-[10px] font-medium truncate w-full text-center">
                        {tool.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CARD 5 (4 cols): Enterprise Security */}
            <div className={`lg:col-span-4 rounded-2xl border p-6 flex flex-col justify-between ${ui.card}`}>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>ENTERPRISE SECURITY</span>
                </div>
                <h3 className="text-lg font-bold mb-1.5">Zero-Trust AI Governance</h3>
                <p className={`text-xs leading-relaxed mb-4 ${ui.muted}`}>
                  Zero model training on your data, automated PII scrubbing, and dedicated VPC deployment.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {['SOC2 Type II', 'AES-256 E2E', 'Zero Data Retention', 'HIPAA Ready'].map((badge) => (
                    <button
                      key={badge}
                      onClick={() => setActiveSecurityBadge(badge)}
                      className={`px-2.5 py-2 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        activeSecurityBadge === badge
                          ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400'
                          : `${ui.subtleBg} ${ui.muted}`
                      }`}
                    >
                      <Lock className="w-3 h-3 shrink-0" />
                      <span className="truncate">{badge}</span>
                    </button>
                  ))}
                </div>
                <div className={`px-3 py-2 rounded-lg border text-[11px] font-mono ${ui.subtleBg} text-emerald-400`}>
                  ✓ Verified: {activeSecurityBadge} active across all EU &amp; US clusters
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. INTERACTIVE MINI-DASHBOARD SANDBOX (APP.SYNTHFLOW.AI)
      ==================================================================== */}
      <section id="sandbox" className={`py-20 sm:py-28 border-t ${ui.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
              Interactive Product Sandbox
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Test-drive the SynthFlow Studio
            </h2>
            <p className={`text-sm sm:text-base ${ui.muted}`}>
              Switch between the visual Workflow Builder, Live Analytics, and searchable Agent Reasoning Logs without creating an account.
            </p>
          </div>

          {/* Realistic SaaS Browser App Frame */}
          <div className={`rounded-2xl sm:rounded-3xl border overflow-hidden shadow-2xl ${ui.card}`}>
            {/* Browser Top Chrome */}
            <div className={`px-4 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-4 ${ui.subtleBg}`}>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-mono ${ui.card}`}>
                  <Lock className="w-3 h-3 text-emerald-400" />
                  <span>app.synthflow.ai/acme-corp/production</span>
                </div>
              </div>

              {/* 3 Clickable SaaS Tabs */}
              <div className={`inline-flex p-1 rounded-xl border ${ui.card}`}>
                {[
                  { id: 'builder', label: 'Workflow Builder', icon: GitBranch },
                  { id: 'analytics', label: 'Live Analytics', icon: BarChart3 },
                  { id: 'logs', label: 'Agent Logs', icon: Terminal }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = sandboxTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSandboxTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-500 text-white shadow-sm'
                          : `${ui.muted} hover:text-indigo-400`
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-2 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className={ui.muted}>Acme Corp • Production</span>
              </div>
            </div>

            {/* TAB 1: WORKFLOW BUILDER */}
            {sandboxTab === 'builder' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
                {/* Left Visual Node Canvas */}
                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between relative">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-[11px] font-mono uppercase text-indigo-400 font-semibold">
                        PIPELINE: ENTERPRISE_ONBOARDING_AGENT
                      </span>
                      <h3 className="text-lg font-bold">Click any node to configure parameters</h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Deployed • v4.2
                    </span>
                  </div>

                  {/* Interactive 4-Node DAG */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
                    {SANDBOX_NODES.map((node, index) => {
                      const isSelected = node.id === selectedSandboxNodeId;
                      return (
                        <button
                          key={node.id}
                          onClick={() => {
                            setSelectedSandboxNodeId(node.id);
                            setSandboxModel(node.model);
                            setSandboxTemp(node.temp);
                            setNodeTestOutput(null);
                          }}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
                            isSelected
                              ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_25px_rgba(99,102,241,0.16)]'
                              : `${ui.subtleBg} hover:border-indigo-500/40`
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-bold">
                              0{index + 1} • {node.type}
                            </span>
                            <span className={ui.faint}>{node.model}</span>
                          </div>
                          <div className="font-bold text-sm sm:text-base">{node.title}</div>
                          <div className={`text-xs mt-1 ${ui.muted}`}>{node.meta}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className={`mt-6 pt-4 border-t flex items-center justify-between text-xs ${ui.border} ${ui.faint}`}>
                    <span>Canvas: 4 Active Nodes • Deterministic Retry Policy Enabled</span>
                    <span className="font-mono text-indigo-400">Est. Cost: $0.004 / run</span>
                  </div>
                </div>

                {/* Right Live Node Config Inspector */}
                <div className={`lg:col-span-4 p-6 border-t lg:border-t-0 lg:border-l flex flex-col justify-between ${ui.subtleBg}`}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase text-indigo-400">
                        Node Inspector
                      </span>
                      <span className={`text-xs font-mono ${ui.faint}`}>{selectedSandboxNode.id}</span>
                    </div>

                    <div>
                      <div className="text-base font-bold">{selectedSandboxNode.title}</div>
                      <p className={`text-xs mt-1 leading-relaxed ${ui.muted}`}>
                        {selectedSandboxNode.prompt}
                      </p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase mb-1.5">
                        Execution Model
                      </label>
                      <select
                        value={sandboxModel}
                        onChange={(e) => setSandboxModel(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl border text-xs font-medium outline-none ${ui.input}`}
                      >
                        <option>Claude 3.5 Sonnet</option>
                        <option>GPT-4o</option>
                        <option>Gemini 2.5 Pro</option>
                        <option>Deterministic Event</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span>TEMPERATURE</span>
                        <span className="text-indigo-400">{sandboxTemp.toFixed(1)}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={sandboxTemp}
                        onChange={(e) => setSandboxTemp(parseFloat(e.target.value))}
                        className="w-full accent-indigo-500 cursor-pointer"
                      />
                    </div>

                    {nodeTestOutput && (
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                        {nodeTestOutput}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      setNodeTestOutput(
                        `✓ Executed "${selectedSandboxNode.title}" via ${sandboxModel} (temp=${sandboxTemp.toFixed(1)}) in 118ms`
                      )
                    }
                    className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Test Node Step</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: LIVE ANALYTICS */}
            {sandboxTab === 'analytics' && (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold">Autonomous Fleet Telemetry</h3>
                    <p className={`text-xs ${ui.muted}`}>
                      Real-time execution volume, SLA success rate, and operational savings.
                    </p>
                  </div>

                  <div className={`inline-flex p-1 rounded-xl border ${ui.subtleBg}`}>
                    {['24H', '7D', '30D'].map((range) => (
                      <button
                        key={range}
                        onClick={() => setAnalyticsRange(range)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                          analyticsRange === range
                            ? 'bg-indigo-500 text-white'
                            : `${ui.muted} hover:text-indigo-400`
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4 KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Agent Runs', value: ANALYTICS_DATA[analyticsRange].runs, delta: '+18.4%' },
                    { label: 'Autonomous Success', value: ANALYTICS_DATA[analyticsRange].success, delta: '+0.12%' },
                    { label: 'Avg E2E Latency', value: ANALYTICS_DATA[analyticsRange].latency, delta: '-24ms' },
                    { label: 'Compute & Ops Saved', value: ANALYTICS_DATA[analyticsRange].saved, delta: '+31.2%' }
                  ].map((kpi) => (
                    <div key={kpi.label} className={`p-4 rounded-2xl border ${ui.subtleBg}`}>
                      <div className={`text-xs ${ui.muted}`}>{kpi.label}</div>
                      <div className="text-2xl sm:text-3xl font-extrabold mt-1">{kpi.value}</div>
                      <div className="text-[11px] font-mono text-emerald-400 mt-1">{kpi.delta} vs prior</div>
                    </div>
                  ))}
                </div>

                {/* Interactive Bar Chart */}
                <div className={`p-5 rounded-2xl border ${ui.subtleBg}`}>
                  <div className="flex items-center justify-between mb-4 text-xs">
                    <span className="font-semibold">Execution Throughput ({analyticsRange})</span>
                    <span className="font-mono text-indigo-400">
                      {hoveredBarIdx !== null
                        ? `${ANALYTICS_DATA[analyticsRange].labels[hoveredBarIdx]}: ${
                            ANALYTICS_DATA[analyticsRange].bars[hoveredBarIdx] * 142
                          } runs`
                        : 'Hover bars for exact volume'}
                    </span>
                  </div>

                  <div className="h-44 flex items-end gap-2 sm:gap-3 pt-4">
                    {ANALYTICS_DATA[analyticsRange].bars.map((val, idx) => (
                      <div
                        key={idx}
                        onMouseEnter={() => setHoveredBarIdx(idx)}
                        onMouseLeave={() => setHoveredBarIdx(null)}
                        className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer"
                      >
                        <div
                          style={{ height: `${val}%` }}
                          className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-emerald-400 opacity-80 group-hover:opacity-100 transition-all duration-300"
                        />
                        <span className={`text-[10px] font-mono ${ui.faint}`}>
                          {ANALYTICS_DATA[analyticsRange].labels[idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: AGENT LOGS */}
            {sandboxTab === 'logs' && (
              <div className="p-6 sm:p-8 space-y-5">
                {/* Search & Status Filter Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${ui.faint}`} />
                    <input
                      type="text"
                      value={logSearch}
                      onChange={(e) => setLogSearch(e.target.value)}
                      placeholder="Filter by run ID, agent name, or model..."
                      className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs outline-none ${ui.input}`}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    {['All', '200 OK', 'Needs Review'].map((status) => (
                      <button
                        key={status}
                        onClick={() => setLogStatusFilter(status)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                          logStatusFilter === status
                            ? 'bg-indigo-500 text-white border-indigo-400'
                            : `${ui.subtleBg} ${ui.muted}`
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Expandable Trace Table */}
                <div className="space-y-2.5">
                  {filteredSandboxLogs.map((row) => {
                    const isOpen = expandedLogId === row.id;
                    return (
                      <div key={row.id} className={`rounded-xl border overflow-hidden ${ui.subtleBg}`}>
                        <button
                          onClick={() => setExpandedLogId(isOpen ? null : row.id)}
                          className="w-full px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left text-xs cursor-pointer hover:bg-indigo-500/5"
                        >
                          <div className="flex items-center gap-3">
                            {isOpen ? (
                              <ChevronDown className="w-4 h-4 text-indigo-400" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-zinc-500" />
                            )}
                            <span className="font-mono text-indigo-400">{row.id}</span>
                            <span className="font-bold text-sm">{row.agent}</span>
                          </div>

                          <div className="flex items-center gap-3 font-mono">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                row.status === '200 OK'
                                  ? 'bg-emerald-500/15 text-emerald-400'
                                  : 'bg-amber-500/15 text-amber-400'
                              }`}
                            >
                              {row.status}
                            </span>
                            <span className={ui.muted}>{row.model}</span>
                            <span className={ui.faint}>{row.duration}</span>
                          </div>
                        </button>

                        {isOpen && (
                          <div className={`px-5 py-3.5 border-t text-xs font-mono space-y-1.5 ${ui.border}`}>
                            <div className="text-[11px] text-indigo-400 font-semibold mb-1">
                              STEP-BY-STEP REASONING TRACE ({row.tokens} • {row.timestamp}):
                            </div>
                            {row.trace.map((line) => (
                              <div key={line} className={ui.muted}>
                                {line}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. INTERACTIVE ROI & TIME-SAVED CALCULATOR
      ==================================================================== */}
      <section id="roi" className={`py-20 sm:py-28 border-t ${ui.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`rounded-3xl border p-6 sm:p-10 lg:p-12 ${ui.card}`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Sliders */}
              <div className="lg:col-span-7 space-y-7">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                    Interactive ROI Estimator
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Calculate your team’s autonomous leverage
                  </h2>
                  <p className={`text-sm mt-2 ${ui.muted}`}>
                    Adjust your team size and weekly repetitive workflows to forecast hours and operational budget reclaimed every month.
                  </p>
                </div>

                {/* Slider 1: Team Size */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-indigo-400" /> Team Size
                    </span>
                    <span className="font-mono text-indigo-400">{teamSize} employees</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <div className={`flex justify-between text-[11px] font-mono ${ui.faint}`}>
                    <span>5 (Seed)</span>
                    <span>50 (Growth)</span>
                    <span>100 (Scale)</span>
                  </div>
                </div>

                {/* Slider 2: Weekly Manual Tasks */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-emerald-400" /> Weekly Manual Tasks / Employee
                    </span>
                    <span className="font-mono text-emerald-400">{tasksPerWeek} tasks / week</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    value={tasksPerWeek}
                    onChange={(e) => setTasksPerWeek(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                  <div className={`flex justify-between text-[11px] font-mono ${ui.faint}`}>
                    <span>5 tasks</span>
                    <span>30 tasks</span>
                    <span>60 tasks</span>
                  </div>
                </div>

                {/* Hourly Loaded Rate Selector */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Avg. Loaded Hourly Cost:
                  </span>
                  <div className="flex gap-2">
                    {[45, 65, 90].map((rate) => (
                      <button
                        key={rate}
                        onClick={() => setHourlyRate(rate)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold border cursor-pointer ${
                          hourlyRate === rate
                            ? 'bg-indigo-500 text-white border-indigo-400'
                            : `${ui.subtleBg} ${ui.muted}`
                        }`}
                      >
                        ${rate}/hr
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Live Savings Card */}
              <div className={`lg:col-span-5 p-6 sm:p-8 rounded-2xl border space-y-6 ${ui.subtleBg}`}>
                <div>
                  <div className={`text-xs font-mono uppercase ${ui.faint}`}>
                    Estimated Monthly Hours Reclaimed
                  </div>
                  <div className="text-4xl sm:text-5xl font-extrabold text-indigo-400 mt-1">
                    {monthlyHoursSaved.toLocaleString()} <span className="text-lg font-semibold">hrs/mo</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <div className={`text-xs font-mono uppercase ${ui.faint}`}>
                    Estimated Monthly Cost Savings
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 mt-1">
                    ${monthlyDollarSavings.toLocaleString()}
                    <span className="text-sm font-medium text-zinc-400"> / month</span>
                  </div>
                  <div className={`text-xs font-mono mt-1.5 ${ui.muted}`}>
                    Annualized Net Impact: <strong className="text-emerald-400">${annualNetImpact.toLocaleString()}/yr</strong>
                  </div>
                </div>

                {/* Visual Comparison Bar */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span>Manual Ops Overhead</span>
                    <span className="text-rose-400">100%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-rose-500/30" />

                  <div className="flex justify-between text-[11px] font-mono pt-1">
                    <span>With SynthFlow Autonomous Agents</span>
                    <span className="text-emerald-400">14% (86% Automated)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="w-[14%] h-full bg-emerald-400 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SAAS PRICING TIERS (MONTHLY VS YEARLY SAVE 20% TOGGLE)
      ==================================================================== */}
      <section id="pricing" className={`py-20 sm:py-28 border-t ${ui.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
              Predictable Usage Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Start free, scale to millions of agent runs
            </h2>

            {/* Monthly vs Yearly Save 20% Toggle */}
            <div className="pt-2 flex items-center justify-center gap-3">
              <span className={`text-sm font-medium ${!yearlyBilling ? '' : ui.muted}`}>Monthly</span>
              <button
                onClick={() => setYearlyBilling((prev) => !prev)}
                aria-label="Toggle Monthly or Yearly Billing"
                className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                  yearlyBilling ? 'bg-indigo-500' : 'bg-zinc-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    yearlyBilling ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${yearlyBilling ? '' : ui.muted}`}>Yearly</span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Save 20%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {/* Tier 1: Starter */}
            <div className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between ${ui.card}`}>
              <div>
                <h3 className="text-xl font-bold">Starter</h3>
                <p className={`text-xs mt-1 ${ui.muted}`}>For solo builders &amp; early prototypes.</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold">$0</span>
                  <span className={`text-xs ml-1.5 ${ui.faint}`}>/ month forever</span>
                </div>
                <ul className="space-y-3 text-sm mb-8">
                  {[
                    '2,500 autonomous agent runs / mo',
                    'Access to GPT-4o & Gemini Flash',
                    'Visual Workflow Builder + 15 integrations',
                    '7-day execution log retention'
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={ui.muted}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => openOnboarding('Starter ($0/mo)')}
                className={`w-full py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${ui.subtleBg} hover:border-indigo-500/50`}
              >
                Start Building Free
              </button>
            </div>

            {/* Tier 2: Pro (Most Popular) */}
            <div
              className={`rounded-2xl border-2 border-indigo-500 p-7 sm:p-8 flex flex-col justify-between relative shadow-2xl shadow-indigo-500/15 ${ui.card}`}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-indigo-500 text-white shadow-lg">
                Most Popular
              </div>
              <div>
                <h3 className="text-xl font-bold">Pro</h3>
                <p className={`text-xs mt-1 ${ui.muted}`}>For high-velocity product &amp; ops teams.</p>
                <div className="my-6 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold">
                    ${yearlyBilling ? '39' : '49'}
                  </span>
                  <span className={`text-xs ${ui.faint}`}>
                    / mo {yearlyBilling ? '(billed yearly)' : '(billed monthly)'}
                  </span>
                </div>
                <ul className="space-y-3 text-sm mb-8">
                  {[
                    '50,000 autonomous agent runs / mo',
                    'Full Multi-Model Router (Claude 3.5, GPT-4o, Gemini Pro)',
                    'Human-in-the-Loop Slack approval gates',
                    'All 50+ integrations & custom webhooks',
                    '90-day full payload trace retention'
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={ui.muted}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => openOnboarding(`Pro ($${yearlyBilling ? '39' : '49'}/mo)`)}
                className="w-full py-3 rounded-xl text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
              >
                Launch 14-Day Pro Trial
              </button>
            </div>

            {/* Tier 3: Enterprise */}
            <div className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between ${ui.card}`}>
              <div>
                <h3 className="text-xl font-bold">Enterprise</h3>
                <p className={`text-xs mt-1 ${ui.muted}`}>For regulated orgs &amp; custom scale.</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold">Custom</span>
                  <span className={`text-xs ml-1.5 ${ui.faint}`}>volume SLA</span>
                </div>
                <ul className="space-y-3 text-sm mb-8">
                  {[
                    'Unlimited agent runs & dedicated throughput',
                    'SOC2 Type II, HIPAA BAA & Zero Data Retention',
                    'Single-tenant VPC or BYO-LLM endpoints',
                    'Dedicated AI Solutions Architect & 99.99% SLA'
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={ui.muted}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => openOnboarding('Enterprise Custom')}
                className={`w-full py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${ui.subtleBg} hover:border-indigo-500/50`}
              >
                Talk to Engineering
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. SOCIAL PROOF & FOUNDER TESTIMONIALS
      ==================================================================== */}
      <section className={`py-20 sm:py-28 border-t ${ui.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
              Trusted by Modern Engineering Teams
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Built for teams shipping real AI products
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between ${ui.card}`}
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 mb-5">
                    <Sparkles className="w-3 h-3" />
                    <span>{item.metric}</span>
                  </div>
                  <p className={`text-sm leading-relaxed mb-6 ${ui.muted}`}>“{item.quote}”</p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.accent} flex items-center justify-center text-white font-bold text-xs shrink-0`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{item.author}</div>
                    <div className={`text-xs ${ui.faint}`}>{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. HIGH-CONVERTING CTA BANNER + CLEAN MULTI-COLUMN FOOTER
      ==================================================================== */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-indigo-500/35 bg-gradient-to-br from-indigo-600/20 via-[#111115] to-emerald-500/15 p-8 sm:p-14 text-center relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-5 relative z-10">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Ship autonomous AI agents to production in minutes.
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Join 4,200+ engineering and operations teams automating complex workflows with deterministic guardrails.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  onClick={() => openOnboarding('Starter ($0/mo)')}
                  className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-xl shadow-indigo-500/30 transition-all cursor-pointer"
                >
                  Start Building Free
                </button>
                <button
                  onClick={() => openOnboarding('Enterprise Custom')}
                  className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-all cursor-pointer"
                >
                  Talk to Engineering
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={`border-t pt-14 pb-12 ${ui.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-white/[0.07]">
            {/* Brand Column */}
            <div className="col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <SynthFlowLogo />
                <span className="font-bold text-lg">SynthFlow AI</span>
              </div>
              <p className={`text-xs max-w-xs leading-relaxed ${ui.muted}`}>
                Autonomous AI workflow orchestration, multi-model routing, and real-time observability for modern teams.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>All Systems Operational (99.99% Uptime)</span>
              </div>
            </div>

            {/* Product */}
            <div className="space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider">Product</div>
              <ul className={`space-y-2 ${ui.muted}`}>
                <li><button onClick={() => scrollToSection('features')} className="hover:text-indigo-400 cursor-pointer">Multi-Model Router</button></li>
                <li><button onClick={() => scrollToSection('sandbox')} className="hover:text-indigo-400 cursor-pointer">Workflow Builder</button></li>
                <li><button onClick={() => scrollToSection('roi')} className="hover:text-indigo-400 cursor-pointer">ROI Calculator</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="hover:text-indigo-400 cursor-pointer">Pricing</button></li>
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider">Resources</div>
              <ul className={`space-y-2 ${ui.muted}`}>
                <li><button onClick={() => scrollToSection('sandbox')} className="hover:text-indigo-400 cursor-pointer">API Documentation</button></li>
                <li><button onClick={() => scrollToSection('features')} className="hover:text-indigo-400 cursor-pointer">Agent Templates</button></li>
                <li><button onClick={() => scrollToSection('features')} className="hover:text-indigo-400 cursor-pointer">Security Trust Center</button></li>
                <li><button onClick={() => openOnboarding('Enterprise Custom')} className="hover:text-indigo-400 cursor-pointer">Changelog v2.4</button></li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider">Legal</div>
              <ul className={`space-y-2 ${ui.muted}`}>
                <li><span>Privacy Policy</span></li>
                <li><span>Terms of Service</span></li>
                <li><span>DPA &amp; GDPR</span></li>
                <li><span>SOC2 Type II Report</span></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar + Designer/Engineer Credit */}
          <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${ui.faint}`}>
            <div>© {new Date().getFullYear()} SynthFlow AI Inc. All rights reserved.</div>
            <div className="font-medium">
              Designed &amp; Engineered by{' '}
              <span className="text-indigo-400 font-semibold">Vikash Kumar</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          WORKSPACE QUICK-LAUNCH MODAL
      ==================================================================== */}
      {launchModal.open && (
        <div
          onClick={() => setLaunchModal({ ...launchModal, open: false })}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border p-6 sm:p-7 shadow-2xl ${ui.card}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <SynthFlowLogo />
                <span className="font-bold">Deploy SynthFlow Workspace</span>
              </div>
              <button
                onClick={() => setLaunchModal({ ...launchModal, open: false })}
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold">Workspace Provisioned!</h4>
                <p className={`text-xs leading-relaxed ${ui.muted}`}>
                  Your <strong className="text-indigo-400">{launchModal.plan}</strong> environment{' '}
                  <strong>{modalWorkspace || 'acme-agents'}.synthflow.ai</strong> is ready. Check{' '}
                  <strong>{modalEmail}</strong> for your instant magic login link.
                </p>
                <button
                  onClick={() => setLaunchModal({ ...launchModal, open: false })}
                  className="mt-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-indigo-500 text-white cursor-pointer"
                >
                  Return to Sandbox
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setModalSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className={`px-3 py-2 rounded-xl border text-xs font-mono flex items-center justify-between ${ui.subtleBg}`}>
                  <span className={ui.muted}>Selected Tier:</span>
                  <span className="text-indigo-400 font-bold">{launchModal.plan}</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={modalEmail}
                    onChange={(e) => setModalEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${ui.input}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Workspace Slug *</label>
                  <input
                    type="text"
                    required
                    value={modalWorkspace}
                    onChange={(e) => setModalWorkspace(e.target.value)}
                    placeholder="acme-corp"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${ui.input}`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                >
                  Create Instant Workspace →
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}