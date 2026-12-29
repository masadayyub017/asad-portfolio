// Everything the site says about you lives in this file.
// Sources: your resume, the 360 HR & Payroll user guide and what you told Claude.

export const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const profile = {
  name: "Muhammad Asad Ayyub",
  role: "Dynamics 365 Business Central techno-functional consultant and AL developer",
  email: "Ayyub2019@namal.edu.pk",
  phone: "+92-345-9727388", // set to "" to hide it
  linkedin: "https://www.linkedin.com/in/asdim388/",
  resume: "/MAsadAyyub_BusinessCentral_Resume.pdf",
  appSourceUrl: "", // paste the MT940 connector's AppSource link to show a button
  fiverrUrl: "", // paste your Fiverr profile link to show it in Contact
};

// The 3D map at the top: Business Central as a whole, not single projects.
// Each topic reads differently in the functional and technical view.
export const topics = [
  {
    id: "extensions",
    title: { functional: "Custom extensions", technical: "AL extensions" },
    text: {
      functional: "When standard Business Central stops short, I design and build the missing piece.",
      technical: "Event-driven AL that leaves the base app untouched and survives updates.",
    },
    flow: {
      functional: ["Business case", "Solution design", "User testing", "Release"],
      technical: ["Tables, pages, codeunits", "Event subscribers", "Permission sets", "AppSource or per-tenant app"],
    },
    link: ["See how a requirement becomes AL", "/#translate"],
  },
  {
    id: "finance",
    title: { functional: "Finance", technical: "Posting and ledgers" },
    text: {
      functional: "Ledgers, bank and dimensions set up the way finance closes its month.",
      technical: "How a journal line becomes ledger entries, and where to extend it safely.",
    },
    flow: {
      functional: ["General ledger", "Payables and receivables", "Bank reconciliation", "Dimensions"],
      technical: ["Journal lines", "Posting codeunits", "Ledger entries", "Dimension sets"],
    },
    link: ["See finance skills", "/#skills"],
  },
  {
    id: "trade",
    title: { functional: "Sales and purchasing", technical: "Sales and purchase docs" },
    text: {
      functional: "Supply chain from the first quote to the last receipt.",
      technical: "Documents, approvals and warehouse activity, down to the item ledger.",
    },
    flow: {
      functional: ["Sales", "Purchasing", "Inventory", "Warehousing"],
      technical: ["Sales and purchase documents", "Approval workflows", "Warehouse documents", "Item ledger entries"],
    },
    link: ["See supply chain skills", "/#skills"],
  },
  {
    id: "implementation",
    title: { functional: "Implementation", technical: "Configuration" },
    text: {
      functional: "From the first workshop to go-live, with standard processes first.",
      technical: "Setup, permissions and personalization, moved from sandbox to production.",
    },
    flow: {
      functional: ["Requirements", "Fit-gap", "UAT and training", "Go-live"],
      technical: ["Module setup", "Permission sets", "Role Centers", "Sandbox to production"],
    },
    link: ["See how a project runs", "/#delivery"],
  },
  {
    id: "integrations",
    title: { functional: "Integrations", technical: "APIs and EDI" },
    text: {
      functional: "Banks, payments and trading partners connected to the ERP.",
      technical: "Authenticated REST and JSON integrations, tested before users see them.",
    },
    flow: {
      functional: ["Banks", "Payments", "EDI partners", "Power Platform"],
      technical: ["OAuth 2.0", "REST and OData v4", "JSON and HttpClient", "Custom API pages"],
    },
    link: ["See integration projects", "/#transus-edi"],
  },
  {
    id: "migration",
    title: { functional: "Data migration", technical: "Migration tooling" },
    text: {
      functional: "Off the legacy system, with balances finance can sign off.",
      technical: "Extract, transform and load with packages, then prove the totals.",
    },
    flow: {
      functional: ["Map", "Cleanse", "Validate", "Reconcile at cutover"],
      technical: ["Extract with SQL and Excel", "Configuration packages", "Opening journals", "Reconciliation checks"],
    },
    link: ["Read the Sage 300 migration", "/projects/sage-300-migration"],
  },
  {
    id: "support",
    title: { functional: "Client support", technical: "Technical support" },
    text: {
      functional: "Help for the people who use Business Central every day.",
      technical: "Root cause first, then a tested fix.",
    },
    flow: {
      functional: ["Understand the question", "Reproduce it", "Correct setup or process", "Guide the user"],
      technical: ["Telemetry and debugger", "Find the cause", "Fix in sandbox", "Release and watch"],
    },
    link: ["See how I support clients", "/#support"],
  },
  {
    id: "ai",
    title: { functional: "AI and agents", technical: "Agentic development" },
    text: {
      functional: "Copilot and agents, judged by whether they fit the client’s work.",
      technical: "Agents that reach Business Central through governed tools.",
    },
    flow: {
      functional: ["Copilot", "Payables Agent", "Sales Order Agent", "Client fit and impact"],
      technical: ["Agent Designer", "MCP server", "Business Central APIs", "Power Automate"],
    },
    link: ["See AI in Business Central", "/#ai"],
  },
];

// Shown under the map. "file" is the logo's file name in public/logos.
export const stack = [
  { file: "business-central", name: "Dynamics 365 Business Central", use: "Finance and supply chain" },
  { file: "appsource", name: "Microsoft AppSource", use: "Published connector" },
  { file: "copilot", name: "Copilot and agents", use: "AI inside the ERP" },
  { file: "power-automate", name: "Power Automate", use: "Approvals and flows" },
  { file: "power-bi", name: "Power BI", use: "Reporting" },
  { file: "azure-devops", name: "Azure DevOps", use: "Repos, boards, pipelines" },
  { file: "entra-id", name: "Microsoft Entra ID", use: "Secure API access" },
  { file: "vs-code", name: "Visual Studio Code", use: "AL development" },
];

// The three highlighted projects. Each has a working model and a case study.
export const highlights = [
  {
    id: "mt940",
    tab: "MT940 connector",
    title: "Every bank is configured, not coded",
    text: "My MT940 Bank Statement Connector is published on Microsoft AppSource. Change a setup value below and watch the lines reconcile, or stop reconciling. The statements are made up.",
    href: "/projects/mt940-connector",
  },
  {
    id: "sage",
    tab: "Sage 300 migration",
    title: "15 entities, one way of moving them",
    text: "I migrated 15 entities from Sage 300 to Business Central, end to end. Pick a step to see what it means for the business and for the data.",
    href: "/projects/sage-300-migration",
  },
  {
    id: "hr",
    tab: "HR & Payroll",
    title: "From attendance to ledger entries",
    text: "360 HR & Payroll runs the whole pay cycle inside Business Central. This small model follows its rules with a made-up employee. Change the days worked and watch the entries move.",
    href: "/projects/hr-payroll",
  },
];

// Every other project, told once for the business and once for the developer.
export const work = [
  {
    id: "implementations",
    title: "End-to-end SaaS implementations",
    functional:
      "Business Central rollouts across finance, sales, purchasing, inventory and warehousing, for clients in Europe, the Gulf and other international markets. I run the workshops, the fit-gap, UAT, training and go-live.",
    technical:
      "Environment and module setup, approval workflows, permission sets and Role Centers, with sandbox testing before anything reaches production. AL only where configuration can’t cover the need.",
    scope: ["Fit-gap", "Configuration", "UAT", "Training", "Hypercare"],
  },
  {
    id: "transus-edi",
    title: "Transus EDI connector",
    functional:
      "Business documents move between the company and its trading partners through the Transus EDI platform. Users keep working in Business Central, with less retyping and fewer keying errors.",
    technical:
      "A Business Central connector for Transus, built with REST and JSON in AL, that maps electronic messages to Business Central documents.",
    scope: ["AL", "EDI", "REST", "JSON"],
  },
  {
    id: "document-connectors",
    title: "Document connectors",
    functional:
      "Electronic business documents are exchanged automatically, so nobody has to download, rename and re-enter them.",
    technical:
      "Reusable AL connectors that handle the exchange, the file parsing and the mapping into Business Central.",
    scope: ["AL", "File parsing", "Automation"],
  },
  {
    id: "payments-and-banks",
    title: "Stripe and bank API integrations",
    functional:
      "Online payments and bank data reach the ERP directly, so finance can follow the money from one system.",
    technical:
      "REST and JSON integrations with custom API pages and OAuth 2.0 authentication, validated in Postman before release.",
    scope: ["Stripe", "Bank APIs", "OAuth 2.0", "Postman"],
  },
  {
    id: "extensions-and-reports",
    title: "Upgrade-safe extensions and reports",
    functional:
      "Extra fields, checks, automations and printed documents that fit how the business works, and keep working after Microsoft’s monthly and major updates.",
    technical:
      "Event-driven AL with no base-app modification. Custom reports with RDLC and Word layouts. Performance tuned with filtering, keys and targeted field loading.",
    scope: ["AL", "Events", "RDLC", "Word layouts"],
  },
  {
    id: "ai-purchase-assistant",
    title: "AI Purchase Assistant",
    status: "Experimental",
    functional:
      "An experiment in helping buyers: ask a purchasing question in plain language and get an answer grounded in the company’s own information.",
    technical:
      "Explores retrieval-augmented generation (RAG) and Copilot alongside Business Central data.",
    scope: ["RAG", "Copilot", "Business Central"],
  },
];

// lane: functional | technical | both
export const delivery = [
  { title: "Requirements", text: "Workshops with business stakeholders", lane: "functional" },
  { title: "Fit-gap", text: "Current and future-state processes mapped", lane: "functional" },
  { title: "Configure", text: "Standard Business Central comes first", lane: "functional" },
  { title: "Extend", text: "AL only where the business case needs it", lane: "technical" },
  { title: "Integrate", text: "APIs, banks, payments and EDI", lane: "technical" },
  { title: "Migrate", text: "Data mapped, validated and reconciled", tech: "RapidStart Services and configuration packages", lane: "both" },
  { title: "UAT and training", text: "Test scenarios, user guides, trained users", lane: "functional" },
  { title: "Go-live and hypercare", text: "Support after launch", tech: "Troubleshooting and performance", lane: "both" },
];

export const skills = [
  {
    group: "Business Central functional",
    lane: "functional",
    items: [
      "General Ledger", "Payables", "Receivables", "Bank & Payment Reconciliation", "Dimensions",
      "Sales", "Purchasing", "Inventory", "Warehousing", "Approval Workflows",
      "Setup & Role Center Personalization",
    ],
  },
  {
    group: "AL development",
    lane: "technical",
    items: [
      "Table, Page, Report, Query, XMLport & Codeunit extensions", "Event publishers & subscribers",
      "Enums & interfaces", "Permission sets", "Install & upgrade codeunits",
      "RDLC & Word report layouts", "Per-tenant extensions (PTE)", "AppSource apps",
      "File & text parsing", "Temp-table processing", "AL debugger",
    ],
  },
  {
    group: "Integrations and APIs",
    lane: "technical",
    items: [
      "REST", "OData v4", "API v2.0", "Custom API pages", "JSON & HttpClient", "OAuth 2.0",
      "Microsoft Entra ID app registration", "Stripe payment gateway", "Bank APIs",
      "MT940 statement formats", "Transus EDI", "Power Automate",
    ],
  },
  {
    group: "AI and modern platform",
    lane: "technical",
    items: [
      "Copilot in Business Central", "Payables Agent", "Sales Order Agent", "Agent Designer",
      "MCP server", "Power BI", "Dataverse integration", "E-documents",
      "SaaS release-wave & update management",
    ],
  },
  {
    group: "Data migration",
    lane: "both",
    items: [
      "RapidStart Services", "Configuration Packages", "Excel import & export", "Data mapping",
      "Cleansing", "Validation", "Cutover reconciliation", "End-to-end BC implementation",
    ],
  },
  {
    group: "Delivery and consulting",
    lane: "functional",
    items: [
      "Requirement gathering", "Fit-gap analysis", "Business process mapping", "Solution design",
      "UAT management", "End-user training", "Documentation", "Go-live & hypercare", "Agile/Scrum",
    ],
  },
  {
    group: "Tools and environments",
    lane: "technical",
    items: [
      "Visual Studio Code (AL Language)", "Azure DevOps Repos, Boards & Pipelines", "Git & GitHub",
      "Business Central Admin Center", "Postman", "Application Insights telemetry",
    ],
  },
  {
    group: "Languages",
    lane: "technical",
    items: ["AL", "C/AL (legacy NAV)", "Python", "JavaScript", "SQL basics"],
  },
];

export const experience = [
  {
    id: "dynamics-360",
    company: "Dynamics 360",
    note: "Microsoft Solutions Partner for Business Applications and AI Business Solutions",
    title: "Business Central Techno-Functional Consultant & AL Developer",
    period: "Dec 2023 to present",
    points: [
      ["End-to-end delivery", "Business Central SaaS implementations and support for clients in Europe, the Gulf and other international markets, across finance and supply chain, from requirements to post-go-live support."],
      ["AL extensions and reports", "Upgrade-safe extensions and custom reports using event-driven design, so solutions survive Microsoft’s monthly and major updates."],
      ["Integrations", "Built and maintained integrations with Stripe payments, bank APIs and Transus EDI."],
      ["Data migration", "Planned and executed legacy-to-Business Central migrations, through to reconciliation at cutover, including 15 entities from Sage 300."],
      ["Functional analysis", "Ran requirement workshops, mapped processes, and translated them into standard configuration first."],
      ["UAT, training and support", "Prepared test scenarios, managed UAT cycles, trained end users, wrote user documentation and provided hypercare."],
      ["Performance and troubleshooting", "Diagnosed functional and technical issues and tuned performance through efficient filtering, keys and targeted field loading."],
      ["Platform currency", "Follow release waves (v27 to v29) and assess Copilot, AI agents and e-documents for client fit and upgrade impact."],
    ],
  },
  {
    id: "freelance",
    company: "Fiverr",
    title: "Freelance Software Developer & Business Central Consultant",
    period: "Jan 2020 to present",
    points: [
      ["Business Central", "Customizations, reports, functional configurations and integrations for freelance clients."],
      ["Python", "Desktop (GUI) and Flask web applications, plus software enhancements for international clients."],
    ],
  },
];
