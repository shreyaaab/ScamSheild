const scenarios = [
  // Realistic training examples for banking SMS, email, UPI, and OTP messages.
  {
    type: "Banking SMS",
    text:
      "SBI Alert: Your account will be blocked today. Verify PAN immediately at https://sbi-kyc-verify.co.in to continue UPI services.",
    answer: "fake",
    explanation:
      "This is fake. It creates urgency and uses a lookalike domain instead of an official banking channel.",
    indicators: [
      "Threatens instant account blocking",
      "Uses a suspicious non-bank domain",
      "Pushes you to verify sensitive KYC details through a link",
    ],
    tip: "Open the official banking app or manually type the official website address instead of tapping SMS links.",
  },
  {
    type: "Email",
    text:
      "Dear customer, your monthly bank statement is available in your registered net banking inbox. Log in only through the official app or website.",
    answer: "real",
    explanation:
      "This is likely real because it avoids links, does not ask for secrets, and directs the user to official channels.",
    indicators: [
      "No request for OTP, CVV, PIN, or password",
      "No urgent threat or prize claim",
      "Encourages official app or website usage",
    ],
    tip: "Even when a message looks safe, avoid attachments and independently open your banking app.",
  },
  {
    type: "UPI Request",
    text:
      "Collect request received: Pay Rs 9,999 to FAST-REFUND@upi to receive your pending refund. Enter UPI PIN to accept.",
    answer: "fake",
    explanation:
      "This is fake. You never need to enter a UPI PIN to receive money. PIN entry authorizes a debit.",
    indicators: [
      "Claims payment is needed to receive a refund",
      "Asks for UPI PIN on a collect request",
      "Receiver name looks unrelated to the claimed source",
    ],
    tip: "Decline unknown collect requests and confirm refunds through official merchant or bank channels.",
  },
  {
    type: "OTP Message",
    text:
      "Your OTP for net banking login is 482913. Do not share it with anyone, including bank employees. Valid for 5 minutes.",
    answer: "real",
    explanation:
      "This message follows safe OTP wording. The key action is still to never share the OTP with anyone.",
    indicators: [
      "Warns not to share the OTP",
      "Does not include a clickable link",
      "Specifies the purpose of the OTP",
    ],
    tip: "If you did not initiate the login, change your password and contact official support immediately.",
  },
];

const scenarioType = document.querySelector("#scenarioType");
const scenarioCount = document.querySelector("#scenarioCount");
const scenarioText = document.querySelector("#scenarioText");
const resultTitle = document.querySelector("#resultTitle");
const resultExplanation = document.querySelector("#resultExplanation");
const indicatorList = document.querySelector("#indicatorList");
const nextScenario = document.querySelector("#nextScenario");
const choiceButtons = document.querySelectorAll(".choice-btn");

let currentScenario = 0;

function renderScenario() {
  const scenario = scenarios[currentScenario];
  scenarioType.textContent = scenario.type;
  scenarioCount.textContent = `${currentScenario + 1} / ${scenarios.length}`;
  scenarioText.textContent = scenario.text;
  resultTitle.textContent = "Make a choice";
  resultExplanation.textContent =
    "Select Real or Fake to reveal the safety explanation, scam indicators, and recommended action.";
  indicatorList.innerHTML = "";
}

function handleChoice(choice) {
  // Show immediate feedback so users learn which signals matter.
  const scenario = scenarios[currentScenario];
  const isCorrect = choice === scenario.answer;

  resultTitle.textContent = isCorrect ? "Correct assessment" : "Review this carefully";
  resultExplanation.textContent = `${scenario.explanation} Safety tip: ${scenario.tip}`;
  indicatorList.innerHTML = scenario.indicators
    .map((indicator) => `<span>${indicator}</span>`)
    .join("");
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => handleChoice(button.dataset.choice));
});

nextScenario.addEventListener("click", () => {
  currentScenario = (currentScenario + 1) % scenarios.length;
  renderScenario();
});

const passwordInput = document.querySelector("#passwordInput");
const togglePassword = document.querySelector("#togglePassword");
const scoreFill = document.querySelector("#scoreFill");
const scoreLabel = document.querySelector("#scoreLabel");
const strengthLabel = document.querySelector("#strengthLabel");
const passwordTips = document.querySelector("#passwordTips");

function scorePassword(password) {
  // Lightweight client-side scoring for portfolio/demo use.
  const checks = [
    { passed: password.length >= 12, tip: "Use at least 12 characters." },
    { passed: /[A-Z]/.test(password), tip: "Add uppercase letters." },
    { passed: /[a-z]/.test(password), tip: "Add lowercase letters." },
    { passed: /\d/.test(password), tip: "Add numbers." },
    { passed: /[^A-Za-z0-9]/.test(password), tip: "Add symbols." },
    {
      passed: !/(password|admin|qwerty|1234|bank|upi)/i.test(password),
      tip: "Avoid predictable words like bank, UPI, admin, or 1234.",
    },
  ];

  let score = Math.min(password.length * 4, 36);
  checks.forEach((check) => {
    if (check.passed) score += 10;
  });

  return {
    score: Math.min(score, 100),
    missingTips: checks.filter((check) => !check.passed).map((check) => check.tip),
  };
}

function updatePasswordUI() {
  const password = passwordInput.value;

  if (!password) {
    scoreFill.style.width = "0%";
    scoreFill.style.background = "var(--red)";
    scoreLabel.textContent = "Score: 0 / 100";
    strengthLabel.textContent = "Waiting for input";
    passwordTips.innerHTML = "";
    return;
  }

  const result = scorePassword(password);
  const label = result.score >= 80 ? "Strong" : result.score >= 55 ? "Moderate" : "Weak";
  const color =
    result.score >= 80 ? "var(--green)" : result.score >= 55 ? "var(--amber)" : "var(--red)";

  scoreFill.style.width = `${result.score}%`;
  scoreFill.style.background = color;
  scoreLabel.textContent = `Score: ${result.score} / 100`;
  strengthLabel.textContent = label;
  passwordTips.innerHTML = result.missingTips.length
    ? result.missingTips.map((tip) => `<li>${tip}</li>`).join("")
    : "<li>Looks solid. Use a unique password and keep MFA enabled.</li>";
}

passwordInput.addEventListener("input", updatePasswordUI);

togglePassword.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const chatbotToggle = document.querySelector("#chatbotToggle");
const chatbotClose = document.querySelector("#chatbotClose");
const chatbotPanel = document.querySelector("#chatbotPanel");
const chatbotMessages = document.querySelector("#chatbotMessages");
const chatbotMenu = document.querySelector("#chatbotMenu");
const scamAnalyzerForm = document.querySelector("#scamAnalyzerForm");
const scamMessageInput = document.querySelector("#scamMessageInput");
const cancelAnalyzer = document.querySelector("#cancelAnalyzer");

const scamKeywords = [
  { word: "urgent", weight: 12, reason: "uses urgency to pressure quick action" },
  { word: "click now", weight: 16, reason: "pushes a risky immediate link click" },
  { word: "verify immediately", weight: 16, reason: "demands instant verification" },
  { word: "otp", weight: 15, reason: "mentions OTP, which must never be shared" },
  { word: "reward", weight: 10, reason: "uses reward bait" },
  { word: "kyc expired", weight: 18, reason: "claims KYC expiry to create fear" },
  { word: "account blocked", weight: 18, reason: "threatens account blocking" },
  { word: "win money", weight: 14, reason: "promises unexpected money" },
  { word: "pin", weight: 16, reason: "mentions a sensitive banking PIN" },
  { word: "update account", weight: 14, reason: "asks for account updates through a message" },
  { word: "cvv", weight: 18, reason: "asks for card security information" },
  { word: "password", weight: 12, reason: "mentions password handling" },
  { word: "upi pin", weight: 20, reason: "mentions UPI PIN authorization" },
];

let hasShownGreeting = false;

function addChatMessage(message, sender = "bot") {
  const messageBubble = document.createElement("div");
  messageBubble.className = `chat-message ${sender}`;
  messageBubble.textContent = message;
  chatbotMessages.appendChild(messageBubble);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  return messageBubble;
}

function addTypingReply(message) {
  const typingBubble = addChatMessage("ScamShield AI is analyzing", "bot typing");

  window.setTimeout(() => {
    typingBubble.classList.remove("typing");
    typingBubble.textContent = message;
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }, 620);
}

function showChatMenu() {
  chatbotMenu.classList.remove("hidden");
  scamAnalyzerForm.classList.add("hidden");
}

function showGreeting() {
  if (hasShownGreeting) return;

  addTypingReply(
    "Hi! I'm ScamShield AI 👋\nI can help you detect scams, learn about banking frauds, and guide you with cyber safety."
  );
  hasShownGreeting = true;
}

function openChatbot() {
  chatbotPanel.classList.add("open");
  chatbotToggle.setAttribute("aria-label", "Close ScamShield AI assistant");
  showGreeting();
}

function closeChatbot() {
  chatbotPanel.classList.remove("open");
  chatbotToggle.setAttribute("aria-label", "Open ScamShield AI assistant");
}

function analyzeSuspiciousMessage(message) {
  const normalizedMessage = message.toLowerCase();
  const foundIndicators = scamKeywords.filter((item) => normalizedMessage.includes(item.word));
  const hasLink = /(https?:\/\/|www\.|\.com|\.in|bit\.ly|tinyurl)/i.test(message);
  const asksSensitiveInfo = /(otp|pin|cvv|password|upi pin|card number)/i.test(message);
  const hasUrgency = /(urgent|immediately|today|blocked|expired|limited time)/i.test(message);

  let score = foundIndicators.reduce((total, item) => total + item.weight, 8);
  if (hasLink) score += 14;
  if (asksSensitiveInfo) score += 18;
  if (hasUrgency) score += 12;

  const probability = Math.min(score, 96);
  const level = probability >= 70 ? "High Risk" : probability >= 40 ? "Medium Risk" : "Low Risk";

  return {
    probability,
    level,
    foundIndicators,
    hasLink,
    asksSensitiveInfo,
    hasUrgency,
  };
}

function buildAnalysisReply(message) {
  const result = analyzeSuspiciousMessage(message);
  const indicatorWords = result.foundIndicators.map((item) => item.word.toUpperCase());
  const reasons = result.foundIndicators.map((item) => `- ${item.reason}`);

  if (result.hasLink) reasons.push("- includes a link that should be verified outside the message");
  if (result.asksSensitiveInfo) reasons.push("- involves sensitive banking information");
  if (result.hasUrgency) reasons.push("- uses pressure or fear-based wording");

  const indicators = indicatorWords.length ? indicatorWords.join(", ") : "No major risky keywords found";
  const explanation =
    result.level === "High Risk"
      ? "This message contains strong scam patterns. Do not click links, share OTP/PIN, or approve UPI requests."
      : result.level === "Medium Risk"
        ? "This message has suspicious signals. Verify it through the official bank app or official support number."
        : "This message has fewer obvious scam signals, but still verify through official banking channels.";

  return `${result.level === "High Risk" ? "⚠️ " : ""}${result.level} Scam Probability Detected (${result.probability}%)\n\nScam indicators found: ${indicators}\n\nWhy it may be suspicious:\n${reasons.length ? reasons.join("\n") : "- no high-risk keyword was detected by this simple scanner"}\n\nRecommended actions:\n- Do not share OTP, UPI PIN, CVV, or passwords.\n- Do not tap links from unknown banking messages.\n- Open your official banking app manually.\n- If money was lost, call 1930 and contact your bank immediately.\n\n${explanation}`;
}

function handleMenuAction(action) {
  const replies = {
    emergency:
      "Emergency Help\n\n- Call 1930 Cyber Helpline.\n- Contact your bank immediately through official numbers.\n- Freeze or block the account/card if available.\n- Change banking, email, and UPI app passwords.\n- Save screenshots, UPI IDs, phone numbers, and transaction IDs as evidence.",
    tips:
      "Banking Safety Tips\n\n- Never share OTP, CVV, UPI PIN, or passwords.\n- Check links carefully before opening them.\n- Use official bank apps and typed URLs.\n- Enable app lock, biometrics, and transaction alerts.\n- Read UPI collect requests before entering your PIN.",
    learn:
      "Learn About Scams\n\nOTP scams: callers ask for OTPs to approve transactions.\nPhishing links: fake bank pages steal login details.\nQR code scams: scanning to receive money can trigger payment.\nFake support scams: attackers pose as bank agents.\nUPI frauds: collect requests and PIN prompts move money instantly.",
  };

  if (action === "detect") {
    addChatMessage("Scam Detection", "user");
    addTypingReply("Paste a suspicious SMS, email, OTP, UPI request, or banking message below. I will scan it for risky words and fraud patterns.");
    chatbotMenu.classList.add("hidden");
    scamAnalyzerForm.classList.remove("hidden");
    scamMessageInput.focus();
    return;
  }

  const label = {
    emergency: "Emergency Help",
    tips: "Banking Safety Tips",
    learn: "Learn About Scams",
  }[action];

  addChatMessage(label, "user");
  addTypingReply(replies[action]);
}

chatbotToggle.addEventListener("click", () => {
  if (chatbotPanel.classList.contains("open")) {
    closeChatbot();
  } else {
    openChatbot();
  }
});

chatbotClose.addEventListener("click", closeChatbot);

chatbotMenu.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-bot-action]");
  if (!button) return;
  handleMenuAction(button.dataset.botAction);
});

scamAnalyzerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = scamMessageInput.value.trim();

  if (!message) {
    addTypingReply("Please paste a banking SMS, email, UPI request, or OTP message first.");
    return;
  }

  addChatMessage(message, "user");
  addTypingReply(buildAnalysisReply(message));
  scamMessageInput.value = "";
});

cancelAnalyzer.addEventListener("click", () => {
  showChatMenu();
  addTypingReply("Back to the main menu. Choose what you want to explore next.");
});

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  window.addEventListener("pointerleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const suffix = counter.dataset.suffix || "";
  const duration = 1100;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.round(target * easedProgress)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.counted === "true") return;
      entry.target.dataset.counted = "true";
      animateCounter(entry.target);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-number").forEach((counter) => {
  counterObserver.observe(counter);
});

document
  .querySelectorAll("button, .primary-btn, .secondary-btn")
  .forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      button.style.setProperty("--ripple-x", `${event.clientX - rect.left}px`);
      button.style.setProperty("--ripple-y", `${event.clientY - rect.top}px`);
    });
  });

renderScenario();
