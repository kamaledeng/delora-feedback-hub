export const DEFAULT_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby7Ajxar4_jfLML_JKN1moqJ2H0NxyTEUmJbpkjj6GGDGaiWPn1zojqa_Y1qat-QzfcZw/exec";

export const PUBLIC_SPREADSHEET_URL =
  "https://docs.google.com/spreadsheets/d/1Rzice1lgwvYKDMK0K3vkNh_HXOUytv2A4YfWtHybUwA/edit?usp=sharing";

export const DELORA_RESOURCES = [
  {
    title: "Website",
    label: "delora.build",
    url: "https://delora.build/",
    description: "Main Delora site and product positioning.",
    category: "Official",
  },
  {
    title: "Official Docs",
    label: "docs.delora.build",
    url: "https://docs.delora.build/",
    description: "Developer documentation for Delora integrations.",
    category: "Docs",
  },
  {
    title: "Widget Overview",
    label: "React trading widget",
    url: "https://docs.delora.build/widget/overview",
    description: "Embeddable TradeWidget for apps that need swaps and routing.",
    category: "Widget",
  },
  {
    title: "Widget API Reference",
    label: "@deloraprotocol/widget",
    url: "https://docs.delora.build/widget/advanced-setup/widget-api-reference",
    description: "Props, callbacks, wallet adapters, filters, and theme controls.",
    category: "Widget",
  },
  {
    title: "Get Chains",
    label: "/v1/chains",
    url: "https://docs.delora.build/api-reference/endpoint/get-chains",
    description: "Supported EVM and SVM network metadata.",
    category: "API",
  },
  {
    title: "Get Tokens",
    label: "/v1/tokens",
    url: "https://docs.delora.build/api-reference/endpoint/get-tokens",
    description: "Token metadata grouped by chain ID.",
    category: "API",
  },
  {
    title: "Metadata Examples",
    label: "Chain and token examples",
    url: "https://docs.delora.build/examples/metadata-api",
    description: "Example requests for chains, tokens, token lookup, and tools.",
    category: "Examples",
  },
  {
    title: "MCP Server",
    label: "mcp.delora.build",
    url: "https://docs.delora.build/mcp-server/overview",
    description: "Read-only MCP access for AI tools to explore routes and quotes.",
    category: "AI",
  },
  {
    title: "GitHub",
    label: "DeloraProtocol",
    url: "https://github.com/DeloraProtocol",
    description: "Official GitHub organization and public repositories.",
    category: "Community",
  },
  {
    title: "Link3",
    label: "Verified profile",
    url: "https://link3.to/deloraprotocol",
    description: "Official profile with website, docs, team, support, and BD links.",
    category: "Community",
  },
  {
    title: "X",
    label: "@deloraprotocol",
    url: "https://x.com/deloraprotocol",
    description: "Delora announcements and social updates.",
    category: "Social",
  },
  {
    title: "LinkedIn",
    label: "Delora company page",
    url: "https://www.linkedin.com/company/deloraprotocol",
    description: "Company profile, updates, and team context.",
    category: "Social",
  },
];

export const CHAIN_CONTEXT = [
  { name: "Base", chainId: "8453", type: "EVM", note: "Used in Delora docs examples." },
  { name: "Ethereum", chainId: "1", type: "EVM", note: "Common EVM liquidity network." },
  { name: "BNB Chain", chainId: "56", type: "EVM", note: "Common EVM trading network." },
  { name: "Solana", chainId: "SVM", type: "SVM", note: "Delora docs mention SVM support." },
];

export const FEEDBACK_QUESTIONS = [
  {
    id: "impression",
    text: "What best describes your first impression of Delora?",
    options: [
      { key: "A", text: "Clear, professional, and infrastructure-focused" },
      { key: "B", text: "Promising, but the positioning needs sharper examples" },
      { key: "C", text: "Interesting, but I need more trust signals" },
      { key: "D", text: "Hard to understand without a live demo" },
    ],
  },
  {
    id: "audience",
    text: "Which audience should Delora prioritize first?",
    options: [
      { key: "A", text: "Wallets and consumer crypto apps" },
      { key: "B", text: "DeFi apps and DEX interfaces" },
      { key: "C", text: "Fintech and neobank products" },
      { key: "D", text: "AI agents and automated trading tools" },
    ],
  },
  {
    id: "value",
    text: "Which Delora capability feels most valuable?",
    options: [
      { key: "A", text: "Unified access to liquidity across chains" },
      { key: "B", text: "One API for cross-chain execution" },
      { key: "C", text: "Embeddable trading widget" },
      { key: "D", text: "Routing infrastructure for AI agents" },
    ],
  },
  {
    id: "trust",
    text: "What would make builders trust Delora faster?",
    options: [
      { key: "A", text: "Public audit and security reports" },
      { key: "B", text: "More partner case studies" },
      { key: "C", text: "Live demo or playground" },
      { key: "D", text: "Clear contract and route transparency" },
    ],
  },
  {
    id: "docs",
    text: "What should be improved in the documentation?",
    options: [
      { key: "A", text: "More beginner-friendly explanations" },
      { key: "B", text: "More copy-paste React and wagmi examples" },
      { key: "C", text: "More API response examples and edge cases" },
      { key: "D", text: "More security notes for transaction flows" },
    ],
  },
  {
    id: "widget",
    text: "What would make the Delora widget easier to adopt?",
    options: [
      { key: "A", text: "No-code widget configurator" },
      { key: "B", text: "Starter templates for Next.js and Vite" },
      { key: "C", text: "RainbowKit and WalletConnect examples" },
      { key: "D", text: "Theme presets for common app styles" },
    ],
  },
  {
    id: "homepage",
    text: "What should Delora show more clearly on the homepage?",
    options: [
      { key: "A", text: "Supported chains and protocols" },
      { key: "B", text: "Live product demo" },
      { key: "C", text: "Partner logos and use cases" },
      { key: "D", text: "Security model and audit status" },
    ],
  },
  {
    id: "api",
    text: "Which API feature would help developers most?",
    options: [
      { key: "A", text: "Quote simulation sandbox" },
      { key: "B", text: "Route explainability fields" },
      { key: "C", text: "Error code catalog with fixes" },
      { key: "D", text: "Public status and latency dashboard" },
    ],
  },
  {
    id: "community",
    text: "Which community program would benefit Delora most?",
    options: [
      { key: "A", text: "Testnet feedback campaign" },
      { key: "B", text: "Builder grant program" },
      { key: "C", text: "Ambassador program" },
      { key: "D", text: "Bug bounty program" },
    ],
  },
  {
    id: "network",
    text: "Which network experience should be highlighted first?",
    options: [
      { key: "A", text: "Base-first EVM demo" },
      { key: "B", text: "Ethereum to Base flow" },
      { key: "C", text: "BNB Chain to EVM flow" },
      { key: "D", text: "Solana plus EVM cross-chain flow" },
    ],
  },
  {
    id: "demo",
    text: "Which public demo would create the strongest signal?",
    options: [
      { key: "A", text: "Simple embedded swap demo" },
      { key: "B", text: "Cross-chain payment demo" },
      { key: "C", text: "AI agent route discovery demo" },
      { key: "D", text: "Partner integration walkthrough" },
    ],
  },
  {
    id: "security",
    text: "What security explanation matters most?",
    options: [
      { key: "A", text: "How unsigned transaction data is produced" },
      { key: "B", text: "How approvals are handled safely" },
      { key: "C", text: "How bridge and DEX routes are selected" },
      { key: "D", text: "How integrators should protect API keys" },
    ],
  },
  {
    id: "mcp",
    text: "How can Delora's MCP server be most useful?",
    options: [
      { key: "A", text: "AI agents discovering chains and tokens" },
      { key: "B", text: "AI agents comparing quote routes" },
      { key: "C", text: "Developer assistants generating integration code" },
      { key: "D", text: "Read-only research workflows for users" },
    ],
  },
  {
    id: "partner",
    text: "What partner-facing page would be most useful?",
    options: [
      { key: "A", text: "Revenue and fee configuration guide" },
      { key: "B", text: "Integration checklist" },
      { key: "C", text: "Compliance and risk overview" },
      { key: "D", text: "Case studies by app category" },
    ],
  },
  {
    id: "copy",
    text: "Which one-line explanation is strongest?",
    options: [
      { key: "A", text: "Modern trading infrastructure for modern markets" },
      { key: "B", text: "One API for cross-chain liquidity and execution" },
      { key: "C", text: "Embedded swap and routing infrastructure for apps" },
      { key: "D", text: "A liquidity layer for fintechs, wallets, and AI agents" },
    ],
  },
  {
    id: "builder",
    text: "What would make you build with Delora sooner?",
    options: [
      { key: "A", text: "Hosted example app with source code" },
      { key: "B", text: "Quickstart video" },
      { key: "C", text: "Clear pricing and API key guidance" },
      { key: "D", text: "Public roadmap and integration milestones" },
    ],
  },
  {
    id: "analytics",
    text: "What analytics would integrators want?",
    options: [
      { key: "A", text: "Quote-to-swap conversion" },
      { key: "B", text: "Top routes and chain demand" },
      { key: "C", text: "Failed route reasons" },
      { key: "D", text: "Fees, revenue, and volume by app" },
    ],
  },
  {
    id: "support",
    text: "Which support channel should be easiest to find?",
    options: [
      { key: "A", text: "Telegram or Discord community support" },
      { key: "B", text: "GitHub Issues for developers" },
      { key: "C", text: "Partner support form" },
      { key: "D", text: "Public docs feedback form" },
    ],
  },
];

export function formatAddress(address) {
  if (!address) return "Not connected";
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function findOption(questionId, key) {
  const question = FEEDBACK_QUESTIONS.find((item) => item.id === questionId);
  return question?.options.find((option) => option.key === key) || null;
}

export function buildFeedbackSummary(answers, wallet = {}) {
  const selected = Object.entries(answers)
    .map(([questionId, key]) => {
      const question = FEEDBACK_QUESTIONS.find((item) => item.id === questionId);
      const option = findOption(questionId, key);
      if (!question || !option) return null;
      return `- ${question.text} ${option.key}. ${option.text}`;
    })
    .filter(Boolean);

  const walletLine = wallet.address
    ? `Builder wallet: ${formatAddress(wallet.address)} on ${wallet.chainLabel || "an EVM network"}.`
    : "Builder wallet: not connected yet.";
  const identityLine =
    wallet.discordUsername || wallet.xUsername
      ? `Builder identity: Discord ${wallet.discordUsername || "not provided"} / X ${wallet.xUsername || "not provided"}.`
      : "Builder identity: not provided yet.";

  return [
    "Delora Builder Feedback",
    identityLine,
    walletLine,
    "",
    "Selected insights:",
    selected.length ? selected.join("\n") : "- No answers selected yet.",
    "",
    "Suggested next step for Delora: publish a clear builder demo, make trust and security signals easy to find, and keep the official resource path simple for new integrators.",
  ].join("\n");
}

export function buildShareUrl(siteUrl = window.location.href) {
  const text = [
    "I explored @deloraprotocol and built a community feedback hub for builders.",
    "It covers docs, EVM wallet context, official resources, and structured product feedback.",
    siteUrl,
  ].join("\n\n");

  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
}

export function buildSubmittedMessage(meta = {}) {
  const identity = [
    meta.discordUsername ? `Discord ${meta.discordUsername}` : null,
    meta.xUsername ? `X ${meta.xUsername}` : null,
  ]
    .filter(Boolean)
    .join(" / ");

  return [
    "Thank you. Your Delora feedback has been submitted.",
    identity ? `Submitted as ${identity}.` : "Your builder identity was included if provided.",
    "You can now view the public spreadsheet or share the feedback hub on X.",
  ].join(" ");
}

const spreadsheetBaseHeaders = [
  "creator",
  "discord_username",
  "x_username",
  "wallet_address",
  "wallet_network",
  "public_sheet_url",
  "page_url",
  "creator_x",
  "generated_at",
];

function selectedOptionText(questionId, key) {
  const option = findOption(questionId, key);
  return option ? `${option.key}. ${option.text}` : "";
}

export function buildSpreadsheetRow(answers, meta = {}) {
  const row = {
    creator: meta.creator || "kamalz",
    discord_username: meta.discordUsername || "",
    x_username: meta.xUsername || "",
    wallet_address: meta.address || "Not connected",
    wallet_network: meta.chainLabel || "EVM ready",
    public_sheet_url: meta.publicSheetUrl || PUBLIC_SPREADSHEET_URL,
    page_url: meta.pageUrl || "",
    creator_x: meta.creatorX || "https://x.com/direumatteul",
    generated_at: meta.generatedAt || new Date().toISOString(),
  };

  for (const question of FEEDBACK_QUESTIONS) {
    row[question.id] = selectedOptionText(question.id, answers[question.id]);
  }

  row.feedback_summary = buildFeedbackSummary(answers, {
    address: meta.address,
    chainLabel: meta.chainLabel,
    discordUsername: meta.discordUsername,
    xUsername: meta.xUsername,
  });

  return row;
}

export function spreadsheetHeaders() {
  return [
    ...spreadsheetBaseHeaders,
    ...FEEDBACK_QUESTIONS.map((question) => question.id),
    "feedback_summary",
  ];
}

function csvEscape(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export function buildSpreadsheetCsv(answers, meta = {}) {
  const headers = spreadsheetHeaders();
  const row = buildSpreadsheetRow(answers, meta);
  return [
    headers.join(","),
    headers.map((header) => csvEscape(row[header])).join(","),
  ].join("\n");
}

export function buildSpreadsheetTsv(answers, meta = {}) {
  const headers = spreadsheetHeaders();
  const row = buildSpreadsheetRow(answers, meta);
  return [
    headers.join("\t"),
    headers.map((header) => String(row[header] ?? "").replaceAll("\t", " ")).join("\t"),
  ].join("\n");
}

export function buildSpreadsheetPayload(answers, meta = {}) {
  return {
    sheetName: meta.sheetName || "Feedback",
    headers: spreadsheetHeaders(),
    row: buildSpreadsheetRow(answers, meta),
  };
}

export function chainLabelFromHex(chainIdHex) {
  const decimal = Number.parseInt(chainIdHex || "0x0", 16);
  const known = {
    1: "Ethereum",
    56: "BNB Chain",
    8453: "Base",
    42161: "Arbitrum",
    10: "Optimism",
    137: "Polygon",
  };
  return known[decimal] ? `${known[decimal]} (${decimal})` : `EVM Chain ${decimal}`;
}
