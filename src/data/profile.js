// ============================================================
// EDITABLE PROFILE DATA — Change these values to customize
// ============================================================

export const profile = {
  name: "Abdel Ndam",
  experience: "10+",
  location: "United States",
  email: "email@email.com",
  linkedin: "linkedin.com/in/username",
  github: "github.com/username",
  tagline: "Security Engineer • SIEM Architect • Automation Builder",
  intro:
    "I build modern security operations capabilities through automation, SIEM engineering, process design, and dashboard-driven visibility. My work focuses on reducing analyst overhead, improving detection and operational maturity, and turning security workflows into scalable systems that leadership and engineering teams can trust.",
  resumeUrl: "#", // link to resume PDF
};

export const stats = [
  { label: "Years in Cybersecurity", value: "10+" },
  { label: "Platforms Integrated", value: "15+" },
  { label: "Automation Initiatives", value: "20+" },
  { label: "Core Focus Areas", value: "SIEM • SOAR • SOC" },
];

export const highlights = [
  {
    title: "Security Automation & Orchestration",
    icon: "⚡",
    text: "Built automation workflows that reduce manual analyst effort, accelerate triage, and improve consistency across incident response and operational security processes.",
    bullets: [
      "Automated alert-to-ticket workflows across SIEM and case management platforms",
      "Designed phishing and response playbooks for analyst and user-driven decisioning",
      "Improved escalation, enrichment, and collaboration paths for security operations teams",
    ],
  },
  {
    title: "SIEM & Log Pipeline Engineering",
    icon: "📡",
    text: "Designed and supported log ingestion, routing, normalization, and analytics strategies for enterprise security monitoring across cloud, identity, endpoint, and network telemetry.",
    bullets: [
      "Worked across Sentinel, QRadar, Sumo Logic, Cribl, Okta, CrowdStrike, Zscaler, and Azure ecosystems",
      "Supported ingestion architecture and telemetry visibility improvements",
      "Developed query-driven analytics and operational improvements for monitoring coverage",
    ],
  },
  {
    title: "Privilege Elevation & Governance",
    icon: "🔐",
    text: "Created structured workflows for elevation request handling, security validation, review gates, and policy-aligned approval processes to strengthen operational governance.",
    bullets: [
      "Built repeatable review processes for file validation and approval decisions",
      "Improved request handling through automation and standardized data capture",
      "Enabled security teams to review requests with stronger consistency and traceability",
    ],
  },
];

export const featuredProjects = [
  {
    title: "SOC Automation Framework",
    subtitle: "Workflow Engineering / Incident Operations",
    description:
      "Designed automations that connect monitoring platforms, case management workflows, notifications, and review processes to reduce operational friction for security teams.",
    tags: ["Automation", "SOAR", "Process Improvement"],
    impact: "Reduced mean time to triage by 60%",
    technologies: ["Power Automate", "Azure Logic Apps", "Sentinel", "Jira"],
  },
  {
    title: "Telemetry & Ingestion Visibility Program",
    subtitle: "SIEM / Cribl / Data Routing",
    description:
      "Supported the improvement of enterprise telemetry collection and routing by organizing data flows, normalization strategies, and visibility for downstream analytics platforms.",
    tags: ["Cribl", "Sentinel", "Log Engineering"],
    impact: "Unified 15+ data sources into normalized pipeline",
    technologies: ["Cribl Stream", "Microsoft Sentinel", "KQL", "Syslog"],
  },
  {
    title: "Privilege Elevation Review Solution",
    subtitle: "Security Governance / Endpoint Controls",
    description:
      "Built a process-oriented solution for reviewing application elevation requests using contextual data, file details, approval paths, and security review checkpoints.",
    tags: ["CyberArk", "Governance", "Operational Security"],
    impact: "Standardized review process across 3 business units",
    technologies: ["CyberArk EPM", "Power Automate", "SharePoint", "Teams"],
  },
  {
    title: "SOC Metrics & Dashboard Experience",
    subtitle: "Leadership Visibility / Reporting",
    description:
      "Created dashboard-driven visibility into incident trends, activity health, platform coverage, and operational metrics used to communicate value across teams and stakeholders.",
    tags: ["Dashboards", "Metrics", "Executive Visibility"],
    impact: "Weekly exec reporting with real-time drill-down",
    technologies: ["Power BI", "KQL", "Sentinel Workbooks", "Azure Monitor"],
  },
];

export const architectureFlow = [
  { step: "Security Alert", icon: "🚨", color: "from-red-500 to-orange-500" },
  { step: "SIEM Platform", icon: "📊", color: "from-sky-500 to-blue-500" },
  { step: "Automation Playbook", icon: "⚙️", color: "from-emerald-500 to-green-500" },
  { step: "Ticket Creation", icon: "🎫", color: "from-violet-500 to-purple-500" },
  { step: "SOC Notification", icon: "🔔", color: "from-amber-500 to-yellow-500" },
];

export const skills = {
  "SIEM Platforms": [
    { name: "Microsoft Sentinel", level: 95 },
    { name: "IBM QRadar", level: 85 },
    { name: "Sumo Logic", level: 75 },
    { name: "Cribl Stream / Edge", level: 90 },
  ],
  "Security Tools": [
    { name: "CrowdStrike", level: 90 },
    { name: "CyberArk", level: 85 },
    { name: "Okta", level: 88 },
    { name: "Zscaler", level: 82 },
    { name: "Microsoft Defender", level: 92 },
  ],
  "Automation Platforms": [
    { name: "Power Automate", level: 95 },
    { name: "Azure Logic Apps", level: 90 },
    { name: "API Integrations", level: 88 },
  ],
  "Query Languages": [
    { name: "KQL", level: 95 },
    { name: "AQL", level: 80 },
  ],
  "Collaboration": [
    { name: "Jira / Confluence", level: 88 },
    { name: "Power BI", level: 82 },
  ],
};

export const principles = [
  {
    title: "Automation-First Mindset",
    text: "Translate complex security operations into scalable workflows",
    icon: "🤖",
  },
  {
    title: "Analyst-Centric Design",
    text: "Design with analyst efficiency, visibility, and repeatability in mind",
    icon: "👁️",
  },
  {
    title: "Bridge Builder",
    text: "Bridge engineering, operations, and stakeholder communication effectively",
    icon: "🌉",
  },
  {
    title: "Presentation-Ready Engineering",
    text: "Build solutions that are both technical and presentation-ready",
    icon: "📐",
  },
];

export const idealRoles = [
  "Security Engineer",
  "SIEM Engineer / Architect",
  "Detection & Automation Engineer",
  "SOC Engineer / Operations Engineer",
  "Cybersecurity Platform Engineer",
];
