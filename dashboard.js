const dashboardConfig = {
  configFile: "./config/apis.json",
  instructions:
    "Create a file at ./config/apis.json and insert your API keys manually: { 'openai': '', 'ollama': '', 'yahooFinance': '', 'binance': '' }",
  navbar: {
    logo: "Wanjama",
    links: [
      { name: "Dashboard", href: "/dashboard" },
      { name: "Markets", href: "/markets" },
      {
        name: "Strategies",
        type: "modal",
        content:
          "List all strategies grouped by category with descriptions and AI implementation"
      },
      { name: "Analytics", href: "/analytics" },
      { name: "Settings", href: "/settings" }
    ],
    profile: {
      avatar: "/assets/avatar.png",
      dropdown: ["Profile", "Subscription", "Logout"]
    },
    notifications: { type: "bell", alertsCount: 0, source: "alertsPanel" }
  },
  marketSelector: {
    markets: ["BTC/USD", "ETH/USD", "EUR/USD", "SPY", "AAPL"],
    strategies: [
      {
        category: "Scalping",
        options: ["1-Minute Scalping", "5-Minute Scalping", "VWAP Scalping", "EMA Crossover"]
      },
      {
        category: "Day Trading",
        options: [
          "Momentum",
          "Breakout",
          "Trend Following",
          "Reversal",
          "Opening Range Breakout"
        ]
      },
      {
        category: "Swing Trading",
        options: [
          "MA Crossover",
          "RSI Oversold/Overbought",
          "MACD Divergence",
          "Fibonacci Retracement"
        ]
      },
      {
        category: "ICT",
        options: [
          "Order Blocks",
          "Breaker Blocks",
          "Liquidity Sweeps",
          "Fakey Patterns",
          "Market Structure Shifts"
        ]
      },
      {
        category: "SMC",
        options: ["Supply/Demand Zones", "Liquidity Pools", "Market Structure Analysis", "Killzones"]
      },
      {
        category: "Technical Patterns",
        options: [
          "Head and Shoulders",
          "Double Tops/Bottoms",
          "Triangles/Flags",
          "Cup and Handle"
        ]
      }
    ],
    timeframes: ["1m", "5m", "15m", "1h", "4h", "1D"],
    candleTypes: ["Japanese", "Heikin Ashi", "OHLC Bars", "Line", "Renko"]
  },
  chartPanel: {
    type: "candlestick",
    overlayConfirmation: true,
    overlays: [
      {
        type: "buyArrow",
        time: null,
        price: null,
        strategy: null,
        color: "#0efc94",
        displayAfterConfirmation: true
      },
      {
        type: "sellArrow",
        time: null,
        price: null,
        strategy: null,
        color: "#ff0055",
        displayAfterConfirmation: true
      },
      {
        type: "zone",
        startTime: null,
        endTime: null,
        low: null,
        high: null,
        strategy: null,
        color: "#00ffff",
        opacity: 0.3,
        displayAfterConfirmation: true
      }
    ],
    tradingSessions: [
      { name: "Asian", startHour: 0, endHour: 9, color: "#1a1a2e", opacity: 0.1 },
      { name: "London", startHour: 8, endHour: 17, color: "#162447", opacity: 0.1 },
      { name: "New York", startHour: 13, endHour: 22, color: "#1f4068", opacity: 0.1 }
    ],
    realTimeUpdates: true,
    matrixBackground: true
  },
  alertsPanel: {
    position: "rightSidebar",
    alerts: [],
    behavior: "User confirms each AI signal before display, updates navbar bell",
    fields: [
      "market",
      "strategy",
      "signalType",
      "triggerPrice",
      "reactionPoint",
      "timestamp"
    ]
  },
  portfolioPanel: {
    type: "analytical",
    metrics: ["P/L", "% Gain/Loss", "Virtual Holdings"],
    layout: "cards",
    style: "neon"
  },
  footer: {
    text: "Wanjama - AI-powered trading visualization. All signals are visual only, not financial advice.",
    links: ["Privacy Policy", "Support"]
  },
  animations: {
    matrixParallax: true,
    alertFade: true,
    cardHoverGlow: true,
    typingParagraph: "Optional AI market insight paragraph below chart"
  },
  instructionsForAPI: {
    note: "Create ./config/apis.json and insert your API keys manually. Example structure:",
    example: {
      openai: "YOUR_OPENAI_API_KEY",
      ollama: "YOUR_OLLAMA_API_KEY",
      yahooFinance: "OPTIONAL_KEY_IF_NEEDED",
      binance: "OPTIONAL_KEY_IF_NEEDED"
    }
  }
};

const state = {
  market: dashboardConfig.marketSelector.markets[0],
  strategyCategory: dashboardConfig.marketSelector.strategies[0].category,
  strategy: dashboardConfig.marketSelector.strategies[0].options[0],
  timeframe: dashboardConfig.marketSelector.timeframes[0],
  candleType: dashboardConfig.marketSelector.candleTypes[0],
  candles: [],
  pendingAlerts: [],
  confirmedOverlays: [],
  alertId: 1,
  portfolio: {
    pl: 1240.28,
    pct: 3.86,
    holdings: 5
  }
};

const marketBase = {
  "BTC/USD": 42000,
  "ETH/USD": 2300,
  "EUR/USD": 1.09,
  SPY: 505,
  AAPL: 190
};

const strategyCategoryInfo = {
  Scalping: {
    description: "Fast intraday entries around momentum bursts and short pullbacks.",
    ai: "AI blends micro-volatility, spread, and momentum filters to reduce low-quality scalps."
  },
  "Day Trading": {
    description: "Captures directional moves inside the active trading session.",
    ai: "AI scores trend continuation and reversal probability using session context and price impulse."
  },
  "Swing Trading": {
    description: "Focuses on multi-session trend structures and pullback entries.",
    ai: "AI maps regime shifts and ranking signals with trend persistence indicators."
  },
  ICT: {
    description: "Liquidity and market structure concepts for precision entries.",
    ai: "AI tags liquidity events, displacement moves, and structure transitions for confirmation."
  },
  SMC: {
    description: "Smart money positioning through supply-demand and liquidity footprints.",
    ai: "AI highlights institutional accumulation/distribution zones and invalidation levels."
  },
  "Technical Patterns": {
    description: "Pattern-driven setups based on geometric price formations.",
    ai: "AI pattern detector validates breakout probability and false-break risk before signaling."
  }
};

const navbarRoot = document.getElementById("dashboard-navbar");
const selectorRoot = document.getElementById("market-selector");
const chartRoot = document.getElementById("chart-panel");
const portfolioRoot = document.getElementById("portfolio-panel");
const alertsRoot = document.getElementById("alerts-panel");
const footerRoot = document.getElementById("dashboard-footer");
const modal = document.getElementById("strategies-modal");
const modalContent = document.getElementById("strategies-modal-content");
const closeModalButton = document.getElementById("close-strategies-modal");

let bellCountNode = null;
let profileMenuNode = null;
let chartCanvas = null;
let overlayLayer = null;
let insightNode = null;

function routeToLocal(href) {
  if (href === "/dashboard") return "dashboard.html";
  if (href === "/markets") return "#";
  if (href === "/analytics") return "#";
  if (href === "/settings") return "#";
  return href;
}

function normalizeAssetPath(path) {
  if (!path) return "";
  return path.replace(/^\//, "");
}

function formatValue(v) {
  if (typeof v === "number") {
    if (Math.abs(v) < 10) return v.toFixed(4);
    return v.toFixed(2);
  }
  return v;
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function generateInitialCandles() {
  const base = marketBase[state.market] || 100;
  const candles = [];
  let price = base;

  for (let i = 0; i < 80; i += 1) {
    const drift = randomBetween(-0.012, 0.012) * base;
    const open = price;
    const close = Math.max(0.0001, open + drift);
    const high = Math.max(open, close) + Math.abs(drift) * randomBetween(0.25, 1.1);
    const low = Math.max(0.0001, Math.min(open, close) - Math.abs(drift) * randomBetween(0.25, 1.1));
    candles.push({ open, close, high, low });
    price = close;
  }

  state.candles = candles;
}

function addRealtimeCandle() {
  if (!state.candles.length) {
    generateInitialCandles();
    return;
  }
  const prev = state.candles[state.candles.length - 1];
  const base = marketBase[state.market] || 100;
  const drift = randomBetween(-0.009, 0.009) * base;
  const open = prev.close;
  const close = Math.max(0.0001, open + drift);
  const high = Math.max(open, close) + Math.abs(drift) * randomBetween(0.2, 0.85);
  const low = Math.max(0.0001, Math.min(open, close) - Math.abs(drift) * randomBetween(0.2, 0.85));
  state.candles.push({ open, close, high, low });
  if (state.candles.length > 110) state.candles.shift();
}

function updateBellCount() {
  if (!bellCountNode) return;
  bellCountNode.textContent = `${state.pendingAlerts.length}`;
  bellCountNode.style.display = state.pendingAlerts.length > 0 ? "inline-flex" : "none";
}

function renderNavbar() {
  const navbar = document.createElement("div");
  navbar.className = "dash-navbar";

  const logo = document.createElement("a");
  logo.className = "dash-logo";
  logo.href = "index.html";
  logo.textContent = dashboardConfig.navbar.logo;

  const links = document.createElement("nav");
  links.className = "dash-nav-links";

  dashboardConfig.navbar.links.forEach((link) => {
    if (link.type === "modal") {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dash-nav-link modal-link";
      button.textContent = link.name;
      button.addEventListener("click", openStrategiesModal);
      links.appendChild(button);
      return;
    }

    const anchor = document.createElement("a");
    anchor.className = `dash-nav-link ${link.name === "Dashboard" ? "active" : ""}`;
    anchor.href = routeToLocal(link.href);
    anchor.textContent = link.name;
    if (link.href !== "/dashboard") {
      anchor.addEventListener("click", (event) => event.preventDefault());
    }
    links.appendChild(anchor);
  });

  const extras = document.createElement("div");
  extras.className = "dash-nav-extras";

  const bell = document.createElement("button");
  bell.type = "button";
  bell.className = "bell";
  bell.innerHTML = "<span>AL</span>";
  bellCountNode = document.createElement("span");
  bellCountNode.className = "bell-count";
  bell.appendChild(bellCountNode);
  bell.addEventListener("click", () => alertsRoot.scrollIntoView({ behavior: "smooth", block: "start" }));

  const profileWrap = document.createElement("div");
  profileWrap.className = "profile-wrap";

  const profileButton = document.createElement("button");
  profileButton.type = "button";
  profileButton.className = "profile-toggle";

  const avatar = document.createElement("img");
  avatar.className = "profile-avatar";
  avatar.src = normalizeAssetPath(dashboardConfig.navbar.profile.avatar);
  avatar.alt = "Profile avatar";
  avatar.addEventListener("error", () => {
    avatar.style.display = "none";
  });

  const label = document.createElement("span");
  label.textContent = "Profile";
  profileButton.append(avatar, label);

  profileMenuNode = document.createElement("div");
  profileMenuNode.className = "profile-menu hidden";
  dashboardConfig.navbar.profile.dropdown.forEach((name) => {
    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.textContent = name;
    profileMenuNode.appendChild(menuButton);
  });

  profileButton.addEventListener("click", () => {
    profileMenuNode.classList.toggle("hidden");
  });

  document.addEventListener("click", (event) => {
    if (!profileWrap.contains(event.target)) {
      profileMenuNode.classList.add("hidden");
    }
  });

  profileWrap.append(profileButton, profileMenuNode);
  extras.append(bell, profileWrap);

  navbar.append(logo, links, extras);
  navbarRoot.appendChild(navbar);
  updateBellCount();
}

function currentStrategyCategory() {
  return dashboardConfig.marketSelector.strategies.find(
    (item) => item.category === state.strategyCategory
  );
}

function updateStrategyOptions(strategySelect) {
  strategySelect.innerHTML = "";
  const category = currentStrategyCategory();
  if (!category) return;

  category.options.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    strategySelect.appendChild(option);
  });

  if (!category.options.includes(state.strategy)) {
    state.strategy = category.options[0];
  }
  strategySelect.value = state.strategy;
}

function makeSelectorField(labelText, id, options, onChange) {
  const wrap = document.createElement("div");
  wrap.className = "selector-field";

  const label = document.createElement("label");
  label.textContent = labelText;
  label.htmlFor = id;

  const select = document.createElement("select");
  select.id = id;
  options.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
  select.addEventListener("change", onChange);

  wrap.append(label, select);
  return { wrap, select };
}

function renderMarketSelector() {
  selectorRoot.innerHTML = "";

  const title = document.createElement("h2");
  title.className = "panel-title";
  title.textContent = "Market Selector";

  const note = document.createElement("p");
  note.className = "api-note";
  note.innerHTML = `API config file: <code>${dashboardConfig.configFile}</code>. Insert keys manually.`;

  const exampleBlock = document.createElement("pre");
  exampleBlock.className = "api-example";
  exampleBlock.textContent = JSON.stringify(dashboardConfig.instructionsForAPI.example, null, 2);

  const grid = document.createElement("div");
  grid.className = "selector-grid";

  const marketField = makeSelectorField(
    "Market",
    "market-select",
    dashboardConfig.marketSelector.markets,
    (event) => {
      state.market = event.target.value;
      generateInitialCandles();
      renderChart();
    }
  );
  marketField.select.value = state.market;

  const categoryField = makeSelectorField(
    "Category",
    "strategy-category",
    dashboardConfig.marketSelector.strategies.map((item) => item.category),
    (event) => {
      state.strategyCategory = event.target.value;
      updateStrategyOptions(strategyField.select);
      state.strategy = strategyField.select.value;
    }
  );
  categoryField.select.value = state.strategyCategory;

  const strategyField = makeSelectorField("Strategy", "strategy-option", [], (event) => {
    state.strategy = event.target.value;
  });
  updateStrategyOptions(strategyField.select);

  const timeframeField = makeSelectorField(
    "Timeframe",
    "timeframe-select",
    dashboardConfig.marketSelector.timeframes,
    (event) => {
      state.timeframe = event.target.value;
    }
  );
  timeframeField.select.value = state.timeframe;

  const candleField = makeSelectorField(
    "Candle Type",
    "candle-type-select",
    dashboardConfig.marketSelector.candleTypes,
    (event) => {
      state.candleType = event.target.value;
      renderChart();
    }
  );
  candleField.select.value = state.candleType;

  grid.append(
    marketField.wrap,
    categoryField.wrap,
    strategyField.wrap,
    timeframeField.wrap,
    candleField.wrap
  );

  const actions = document.createElement("div");
  actions.className = "signal-actions";

  const generateButton = document.createElement("button");
  generateButton.type = "button";
  generateButton.className = "btn-dash primary";
  generateButton.textContent = "Generate AI Signal";
  generateButton.addEventListener("click", createAlert);

  const refreshButton = document.createElement("button");
  refreshButton.type = "button";
  refreshButton.className = "btn-dash secondary";
  refreshButton.textContent = "Refresh Chart";
  refreshButton.addEventListener("click", () => {
    generateInitialCandles();
    renderChart();
  });

  actions.append(generateButton, refreshButton);
  selectorRoot.append(title, note, exampleBlock, grid, actions);
}

function renderSessionLayer(container) {
  const sessionLayer = document.createElement("div");
  sessionLayer.className = "session-layer";

  dashboardConfig.chartPanel.tradingSessions.forEach((session) => {
    const width = ((session.endHour - session.startHour + 24) % 24 || 24) / 24;
    const left = (session.startHour / 24) * 100;
    const block = document.createElement("div");
    block.className = "session-block";
    block.style.left = `${left}%`;
    block.style.width = `${width * 100}%`;
    block.style.background = session.color;
    block.style.opacity = `${session.opacity}`;
    block.title = session.name;
    sessionLayer.appendChild(block);
  });

  container.appendChild(sessionLayer);
}

function renderChartPanel() {
  chartRoot.innerHTML = "";

  const title = document.createElement("h2");
  title.className = "panel-title";
  title.textContent = "Live Chart Panel";

  const wrap = document.createElement("div");
  wrap.className = "chart-wrap";

  renderSessionLayer(wrap);

  chartCanvas = document.createElement("canvas");
  chartCanvas.id = "chart-canvas";
  wrap.appendChild(chartCanvas);

  overlayLayer = document.createElement("div");
  overlayLayer.className = "overlay-layer";
  wrap.appendChild(overlayLayer);

  insightNode = document.createElement("p");
  insightNode.className = "insight-typing";

  chartRoot.append(title, wrap, insightNode);
}

function renderChart() {
  if (!chartCanvas) return;
  const ctx = chartCanvas.getContext("2d");
  if (!ctx) return;

  const rect = chartCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  chartCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
  chartCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const width = rect.width;
  const height = rect.height;
  ctx.clearRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(14,252,148,0.09)";
  ctx.lineWidth = 1;
  for (let i = 1; i < 6; i += 1) {
    const y = (height / 6) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  if (!state.candles.length) return;

  const highs = state.candles.map((c) => c.high);
  const lows = state.candles.map((c) => c.low);
  const maxHigh = Math.max(...highs);
  const minLow = Math.min(...lows);
  const range = Math.max(0.000001, maxHigh - minLow);
  const topPad = 10;
  const bottomPad = 12;
  const innerH = height - topPad - bottomPad;

  const yFromPrice = (price) => topPad + ((maxHigh - price) / range) * innerH;
  const step = width / state.candles.length;
  const barW = Math.max(2, step * 0.64);

  state.candles.forEach((candle, index) => {
    const x = index * step + step * 0.5;
    const up = candle.close >= candle.open;
    const color = up ? "#0efc94" : "#ff0055";
    const yOpen = yFromPrice(candle.open);
    const yClose = yFromPrice(candle.close);
    const yHigh = yFromPrice(candle.high);
    const yLow = yFromPrice(candle.low);

    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, yHigh);
    ctx.lineTo(x, yLow);
    ctx.stroke();

    ctx.fillStyle = color;
    const bodyY = Math.min(yOpen, yClose);
    const bodyH = Math.max(1, Math.abs(yClose - yOpen));
    ctx.fillRect(x - barW / 2, bodyY, barW, bodyH);
  });

  renderOverlays();
}

function renderOverlays() {
  if (!overlayLayer) return;
  overlayLayer.innerHTML = "";

  state.confirmedOverlays.forEach((overlay) => {
    if (overlay.type === "buyArrow" || overlay.type === "sellArrow") {
      const marker = document.createElement("span");
      marker.className = overlay.type === "buyArrow" ? "overlay-buy" : "overlay-sell";
      marker.textContent = overlay.type === "buyArrow" ? "B" : "S";
      marker.style.color = overlay.color;
      marker.style.left = `${overlay.xPct}%`;
      marker.style.top = `${overlay.yPct}%`;
      marker.title = `${overlay.strategy} @ ${formatValue(overlay.price)}`;
      overlayLayer.appendChild(marker);
      return;
    }

    if (overlay.type === "zone") {
      const zone = document.createElement("div");
      zone.className = "overlay-zone";
      zone.style.left = `${overlay.xPct}%`;
      zone.style.top = `${overlay.yPct}%`;
      zone.style.width = `${overlay.wPct}%`;
      zone.style.height = `${overlay.hPct}%`;
      zone.style.background = `rgba(0,255,255,${overlay.opacity})`;
      zone.title = `${overlay.strategy} zone`;
      overlayLayer.appendChild(zone);
    }
  });
}

function renderPortfolio() {
  portfolioRoot.innerHTML = "";
  const title = document.createElement("h2");
  title.className = "panel-title";
  title.textContent = "Portfolio Panel";

  const grid = document.createElement("div");
  grid.className = "portfolio-grid";

  const values = {
    "P/L": `$${state.portfolio.pl.toFixed(2)}`,
    "% Gain/Loss": `${state.portfolio.pct.toFixed(2)}%`,
    "Virtual Holdings": `${state.portfolio.holdings} Assets`
  };

  dashboardConfig.portfolioPanel.metrics.forEach((metric) => {
    const card = document.createElement("article");
    card.className = "portfolio-card";
    card.innerHTML = `<h4>${metric}</h4><p>${values[metric] || "-"}</p>`;
    grid.appendChild(card);
  });

  portfolioRoot.append(title, grid);
}

function renderAlerts() {
  alertsRoot.innerHTML = "";

  const title = document.createElement("h2");
  title.className = "panel-title";
  title.textContent = "Alerts Panel";

  const behavior = document.createElement("p");
  behavior.className = "api-note";
  behavior.textContent = dashboardConfig.alertsPanel.behavior;

  alertsRoot.append(title, behavior);

  if (!state.pendingAlerts.length) {
    const empty = document.createElement("p");
    empty.className = "alerts-empty";
    empty.textContent = "No pending alerts. Generate a signal to review confirmation flow.";
    alertsRoot.appendChild(empty);
    updateBellCount();
    return;
  }

  const list = document.createElement("div");
  list.className = "alerts-list";

  state.pendingAlerts.forEach((alert) => {
    const item = document.createElement("article");
    item.className = "alert-item";

    const heading = document.createElement("h4");
    heading.textContent = `${alert.market} | ${alert.signalType}`;

    const meta = document.createElement("ul");
    meta.className = "alert-meta";
    dashboardConfig.alertsPanel.fields.forEach((field) => {
      const li = document.createElement("li");
      li.textContent = `${field}: ${alert[field]}`;
      meta.appendChild(li);
    });

    const actions = document.createElement("div");
    actions.className = "alert-actions";

    const confirmButton = document.createElement("button");
    confirmButton.type = "button";
    confirmButton.className = "confirm-btn";
    confirmButton.textContent = "Confirm";
    confirmButton.addEventListener("click", () => confirmAlert(alert.id));

    const dismissButton = document.createElement("button");
    dismissButton.type = "button";
    dismissButton.className = "dismiss-btn";
    dismissButton.textContent = "Dismiss";
    dismissButton.addEventListener("click", () => dismissAlert(alert.id));

    actions.append(confirmButton, dismissButton);
    item.append(heading, meta, actions);
    list.appendChild(item);
  });

  alertsRoot.appendChild(list);
  updateBellCount();
}

function renderFooter() {
  footerRoot.innerHTML = "";

  const text = document.createElement("span");
  text.textContent = dashboardConfig.footer.text;

  const links = document.createElement("div");
  links.className = "footer-links";
  dashboardConfig.footer.links.forEach((linkName) => {
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = linkName;
    link.addEventListener("click", (event) => event.preventDefault());
    links.appendChild(link);
  });

  footerRoot.append(text, links);
}

function renderStrategiesModalContent() {
  modalContent.innerHTML = "";

  dashboardConfig.marketSelector.strategies.forEach((group) => {
    const card = document.createElement("article");
    card.className = "strategy-group";

    const info = strategyCategoryInfo[group.category] || {
      description: "Category-specific setups for market structure and momentum.",
      ai: "AI evaluates context and confidence scoring before visual signal generation."
    };

    const list = group.options.map((option) => `<li>${option}</li>`).join("");
    card.innerHTML = `
      <h3>${group.category}</h3>
      <p>${info.description}</p>
      <p><strong>AI Implementation:</strong> ${info.ai}</p>
      <ul class="strategy-list">${list}</ul>
    `;

    modalContent.appendChild(card);
  });
}

function openStrategiesModal() {
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeStrategiesModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

function makeOverlayFromSignal(signalType, triggerPrice) {
  const xPct = randomBetween(16, 86);
  const yPct = randomBetween(18, 78);

  if (signalType === "BUY") {
    return {
      type: "buyArrow",
      xPct,
      yPct,
      price: triggerPrice,
      strategy: state.strategy,
      color: dashboardConfig.chartPanel.overlays.find((overlay) => overlay.type === "buyArrow")?.color || "#0efc94"
    };
  }

  if (signalType === "SELL") {
    return {
      type: "sellArrow",
      xPct,
      yPct,
      price: triggerPrice,
      strategy: state.strategy,
      color: dashboardConfig.chartPanel.overlays.find((overlay) => overlay.type === "sellArrow")?.color || "#ff0055"
    };
  }

  const zoneConfig = dashboardConfig.chartPanel.overlays.find((overlay) => overlay.type === "zone");
  return {
    type: "zone",
    xPct: randomBetween(10, 60),
    yPct: randomBetween(24, 70),
    wPct: randomBetween(14, 24),
    hPct: randomBetween(9, 18),
    strategy: state.strategy,
    color: zoneConfig?.color || "#00ffff",
    opacity: zoneConfig?.opacity ?? 0.3
  };
}

function createAlert() {
  const last = state.candles[state.candles.length - 1];
  if (!last) return;

  const signalType = ["BUY", "SELL", "ZONE"][Math.floor(Math.random() * 3)];
  const triggerPrice = last.close + randomBetween(-0.008, 0.008) * (marketBase[state.market] || 100);
  const reactionPoint = triggerPrice + randomBetween(-0.004, 0.004) * (marketBase[state.market] || 100);
  const timestamp = new Date().toLocaleString();

  const alert = {
    id: state.alertId,
    market: state.market,
    strategy: state.strategy,
    signalType,
    triggerPrice: formatValue(triggerPrice),
    reactionPoint: formatValue(reactionPoint),
    timestamp,
    overlay: makeOverlayFromSignal(signalType, triggerPrice)
  };

  state.alertId += 1;
  state.pendingAlerts.unshift(alert);
  renderAlerts();
}

function confirmAlert(id) {
  const idx = state.pendingAlerts.findIndex((alert) => alert.id === id);
  if (idx === -1) return;

  const [alert] = state.pendingAlerts.splice(idx, 1);
  if (dashboardConfig.chartPanel.overlayConfirmation) {
    state.confirmedOverlays.push(alert.overlay);
  }

  state.portfolio.pl += randomBetween(-65, 140);
  state.portfolio.pct += randomBetween(-0.3, 0.55);
  state.portfolio.holdings = Math.max(1, Math.min(12, state.portfolio.holdings + (Math.random() > 0.5 ? 1 : 0)));

  renderAlerts();
  renderPortfolio();
  renderOverlays();
}

function dismissAlert(id) {
  const idx = state.pendingAlerts.findIndex((alert) => alert.id === id);
  if (idx === -1) return;
  state.pendingAlerts.splice(idx, 1);
  renderAlerts();
}

function initMatrixBackground() {
  const canvas = document.getElementById("dashboard-matrix");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@*";
  const colors = ["#0efc94", "#00ffff", "#ff00ff"];
  const fontSize = 13;
  let drops = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.floor(Math.random() * (canvas.height / fontSize)));
    renderChart();
  };

  resize();
  window.addEventListener("resize", resize);

  setInterval(() => {
    ctx.fillStyle = "rgba(10,10,10,0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i += 1) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.973) {
        drops[i] = 0;
      }
      drops[i] += 1;
    }
  }, 52);

  if (dashboardConfig.animations.matrixParallax) {
    const shell = document.querySelector(".dashboard-shell");
    document.addEventListener("mousemove", (event) => {
      if (!shell) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 7;
      const y = (event.clientY / window.innerHeight - 0.5) * 6;
      shell.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }
}

function initInsightTyping() {
  if (!insightNode || !dashboardConfig.animations.typingParagraph) return;
  const phrases = [
    dashboardConfig.animations.typingParagraph,
    "AI Insight: Momentum expansion detected around session overlap.",
    "AI Insight: Confirmation threshold met only after user validation."
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      charIndex += 1;
      insightNode.textContent = phrase.slice(0, charIndex);
      if (charIndex >= phrase.length) {
        deleting = true;
        setTimeout(tick, 1200);
        return;
      }
      setTimeout(tick, 35);
      return;
    }

    charIndex -= 1;
    insightNode.textContent = phrase.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
    setTimeout(tick, 22);
  };

  tick();
}

function initRealtimeUpdates() {
  if (!dashboardConfig.chartPanel.realTimeUpdates) return;
  setInterval(() => {
    addRealtimeCandle();
    renderChart();
    if (Math.random() > 0.75) {
      createAlert();
    }
  }, 3600);
}

function initModalControls() {
  closeModalButton.addEventListener("click", closeStrategiesModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeStrategiesModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeStrategiesModal();
  });
}

function initDashboard() {
  renderNavbar();
  renderMarketSelector();
  renderChartPanel();
  renderPortfolio();
  renderAlerts();
  renderFooter();
  renderStrategiesModalContent();

  generateInitialCandles();
  renderChart();
  initMatrixBackground();
  initInsightTyping();
  initRealtimeUpdates();
  initModalControls();
}

initDashboard();
