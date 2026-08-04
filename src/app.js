import {
  CHAIN_CONTEXT,
  DEFAULT_APPS_SCRIPT_URL,
  DELORA_RESOURCES,
  FEEDBACK_QUESTIONS,
  PUBLIC_SPREADSHEET_URL,
  buildFeedbackSummary,
  buildSubmittedMessage,
  buildSpreadsheetCsv,
  buildSpreadsheetPayload,
  buildSpreadsheetTsv,
  buildShareUrl,
  chainLabelFromHex,
  formatAddress,
} from "./feedback.js";

const state = {
  answers: {},
  identity: {
    discordUsername: "",
    xUsername: "",
  },
  wallet: {
    address: "",
    chainLabel: "",
  },
};

const elements = {
  connectWallet: document.querySelector("#connectWallet"),
  disconnectWallet: document.querySelector("#disconnectWallet"),
  walletAddress: document.querySelector("#walletAddress"),
  walletNetwork: document.querySelector("#walletNetwork"),
  walletHint: document.querySelector("#walletHint"),
  resources: document.querySelector("#resources"),
  questions: document.querySelector("#questions"),
  progress: document.querySelector("#progress"),
  summary: document.querySelector("#summary"),
  copyFeedback: document.querySelector("#copyFeedback"),
  copySheetRow: document.querySelector("#copySheetRow"),
  downloadCsv: document.querySelector("#downloadCsv"),
  appsScriptUrl: document.querySelector("#appsScriptUrl"),
  sendToSheet: document.querySelector("#sendToSheet"),
  sheetStatus: document.querySelector("#sheetStatus"),
  submitSuccess: document.querySelector("#submitSuccess"),
  submittedMessage: document.querySelector("#submittedMessage"),
  submittedShareX: document.querySelector("#submittedShareX"),
  submittedSheet: document.querySelector("#submittedSheet"),
  discordUsername: document.querySelector("#discordUsername"),
  xUsername: document.querySelector("#xUsername"),
  publicSheetLink: document.querySelector("#publicSheetLink"),
  shareX: document.querySelector("#shareX"),
  chainContext: document.querySelector("#chainContext"),
};

function renderResources() {
  elements.resources.innerHTML = DELORA_RESOURCES.map(
    (resource) => `
      <a class="resource" href="${resource.url}" target="_blank" rel="noreferrer">
        <span class="resource__category">${resource.category}</span>
        <strong>${resource.title}</strong>
        <span>${resource.label}</span>
        <p>${resource.description}</p>
      </a>
    `,
  ).join("");
}

function renderChainContext() {
  elements.chainContext.innerHTML = CHAIN_CONTEXT.map(
    (chain) => `
      <div class="chain-pill">
        <strong>${chain.name}</strong>
        <span>${chain.type} ${chain.chainId}</span>
        <small>${chain.note}</small>
      </div>
    `,
  ).join("");
}

function renderQuestions() {
  elements.questions.innerHTML = FEEDBACK_QUESTIONS.map(
    (question, index) => `
      <fieldset class="question">
        <legend><span>${String(index + 1).padStart(2, "0")}</span>${question.text}</legend>
        <div class="options">
          ${question.options
            .map(
              (option) => `
                <label class="option">
                  <input type="radio" name="${question.id}" value="${option.key}" />
                  <span class="option__key">${option.key}</span>
                  <span>${option.text}</span>
                </label>
              `,
            )
            .join("")}
        </div>
      </fieldset>
    `,
  ).join("");

  elements.questions.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    state.answers[input.name] = input.value;
    updateSummary();
  });
}

function updateSummary() {
  const answered = Object.keys(state.answers).length;
  const total = FEEDBACK_QUESTIONS.length;
  elements.progress.textContent = `${answered}/${total} answered`;
  elements.summary.value = buildFeedbackSummary(state.answers, {
    ...state.wallet,
    ...state.identity,
  });
}

function syncIdentity() {
  state.identity.discordUsername = elements.discordUsername.value.trim();
  state.identity.xUsername = normalizeXUsername(elements.xUsername.value);
  if (elements.xUsername.value !== state.identity.xUsername) {
    elements.xUsername.value = state.identity.xUsername;
  }
  localStorage.setItem("deloraDiscordUsername", state.identity.discordUsername);
  localStorage.setItem("deloraXUsername", state.identity.xUsername);
  updateSummary();
}

function normalizeXUsername(value) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

async function connectWallet() {
  if (!window.ethereum?.request) {
    elements.walletHint.textContent = "No EVM wallet detected. Install MetaMask or another browser wallet.";
    return;
  }

  elements.connectWallet.disabled = true;
  elements.connectWallet.textContent = "Connecting...";

  try {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    const chainId = await window.ethereum.request({ method: "eth_chainId" });
    state.wallet.address = accounts[0] || "";
    state.wallet.chainLabel = chainLabelFromHex(chainId);
    elements.walletAddress.textContent = formatAddress(state.wallet.address);
    elements.walletNetwork.textContent = state.wallet.chainLabel;
    elements.walletHint.textContent = "Read-only EVM connection. No signatures, approvals, or transactions.";
    elements.connectWallet.textContent = "Wallet Connected";
    elements.disconnectWallet.hidden = false;
    updateSummary();
  } catch (error) {
    elements.walletHint.textContent = error?.message || "Wallet connection was cancelled.";
    elements.connectWallet.disabled = false;
    elements.connectWallet.textContent = "Connect EVM Wallet";
  }
}

function disconnectWallet() {
  state.wallet.address = "";
  state.wallet.chainLabel = "";
  elements.walletAddress.textContent = "Not connected";
  elements.walletNetwork.textContent = "EVM ready";
  elements.walletHint.textContent = "Wallet disconnected in this page. Your wallet app remains safe and unchanged.";
  elements.connectWallet.disabled = false;
  elements.connectWallet.textContent = "Connect EVM Wallet";
  elements.disconnectWallet.hidden = true;
  updateSummary();
}

async function copyFeedback() {
  await navigator.clipboard.writeText(elements.summary.value);
  elements.copyFeedback.textContent = "Copied";
  setTimeout(() => {
    elements.copyFeedback.textContent = "Copy Feedback";
  }, 1400);
}

function spreadsheetMeta() {
  return {
    ...state.wallet,
    ...state.identity,
    creator: "kamalz",
    creatorX: "https://x.com/direumatteul",
    publicSheetUrl: PUBLIC_SPREADSHEET_URL,
    pageUrl: window.location.href,
  };
}

async function copySpreadsheetRow() {
  await navigator.clipboard.writeText(buildSpreadsheetTsv(state.answers, spreadsheetMeta()));
  elements.copySheetRow.textContent = "Copied Row";
  setTimeout(() => {
    elements.copySheetRow.textContent = "Copy Sheet Row";
  }, 1400);
}

function downloadCsv() {
  const csv = buildSpreadsheetCsv(state.answers, spreadsheetMeta());
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `delora-feedback-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function init() {
  renderResources();
  renderChainContext();
  renderQuestions();
  updateSummary();

  elements.connectWallet.addEventListener("click", connectWallet);
  elements.disconnectWallet.addEventListener("click", disconnectWallet);
  elements.copyFeedback.addEventListener("click", copyFeedback);
  elements.copySheetRow.addEventListener("click", copySpreadsheetRow);
  elements.downloadCsv.addEventListener("click", downloadCsv);
  elements.discordUsername.value = localStorage.getItem("deloraDiscordUsername") || "";
  elements.xUsername.value = localStorage.getItem("deloraXUsername") || "";
  elements.publicSheetLink.href = PUBLIC_SPREADSHEET_URL;
  elements.submittedSheet.href = PUBLIC_SPREADSHEET_URL;
  syncIdentity();
  elements.discordUsername.addEventListener("input", syncIdentity);
  elements.xUsername.addEventListener("blur", syncIdentity);
  elements.xUsername.addEventListener("input", () => {
    state.identity.xUsername = elements.xUsername.value.trim();
    updateSummary();
  });
  elements.appsScriptUrl.value = localStorage.getItem("deloraAppsScriptUrl") || DEFAULT_APPS_SCRIPT_URL;
  elements.appsScriptUrl.addEventListener("input", () => {
    localStorage.setItem("deloraAppsScriptUrl", elements.appsScriptUrl.value.trim());
  });
  elements.sendToSheet.addEventListener("click", sendToGoogleSheet);
  elements.shareX.addEventListener("click", () => {
    window.open(buildShareUrl(window.location.href), "_blank", "noopener,noreferrer");
  });
}

async function sendToGoogleSheet() {
  syncIdentity();
  if (!state.identity.discordUsername || !state.identity.xUsername) {
    elements.sheetStatus.textContent = "Add your Discord username and X username before sending.";
    return;
  }

  const endpoint = elements.appsScriptUrl.value.trim();
  if (!endpoint) {
    elements.sheetStatus.textContent = "Paste your Apps Script Web App URL first.";
    return;
  }

  elements.sendToSheet.disabled = true;
  elements.sendToSheet.textContent = "Sending...";
  elements.sheetStatus.textContent = "Sending feedback to Google Sheets...";

  try {
    await postToAppsScript(endpoint, buildSpreadsheetPayload(state.answers, spreadsheetMeta()));

    showSubmitSuccess();
  } catch (error) {
    elements.sheetStatus.textContent = error?.message || "Could not send to Apps Script.";
  } finally {
    elements.sendToSheet.disabled = false;
    elements.sendToSheet.textContent = "Send to Google Sheet";
  }
}

function postToAppsScript(endpoint, payload) {
  return new Promise((resolve, reject) => {
    const frameName = `delora_sheet_${Date.now()}`;
    const iframe = document.createElement("iframe");
    const form = document.createElement("form");
    const input = document.createElement("input");
    let completed = false;

    iframe.name = frameName;
    iframe.hidden = true;
    form.method = "POST";
    form.action = endpoint;
    form.target = frameName;
    form.hidden = true;
    input.type = "hidden";
    input.name = "payload";
    input.value = JSON.stringify(payload);

    const cleanup = () => {
      form.remove();
      iframe.remove();
    };

    const timeout = window.setTimeout(() => {
      if (completed) return;
      completed = true;
      cleanup();
      reject(new Error("Apps Script submit timed out. Check the Web App URL and access setting."));
    }, 12000);

    iframe.addEventListener("load", () => {
      if (completed) return;
      completed = true;
      window.clearTimeout(timeout);
      cleanup();
      resolve();
    });

    form.append(input);
    document.body.append(iframe, form);
    form.submit();
  });
}

function showSubmitSuccess() {
  elements.sheetStatus.textContent = "Feedback submitted. Thank you.";
  elements.submittedMessage.textContent = buildSubmittedMessage(state.identity);
  elements.submitSuccess.hidden = false;
  elements.submitSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
}

elements.submittedShareX.addEventListener("click", () => {
  window.open(buildShareUrl(window.location.href), "_blank", "noopener,noreferrer");
});

init();
