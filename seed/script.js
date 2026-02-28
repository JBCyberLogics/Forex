const landingConfig = {
  landingPage: {
    theme: {
      background: "#0a0a0a",
      accentColor: "#0efc94",
      textColor: "#ffffff",
      fontHeadline: "Rajdhani, sans-serif",
      fontBody: "Inter, sans-serif",
      parallax: true,
      particleEffect: true,
      gridBackground: true
    },
    sections: [
      {
        id: "hero",
        type: "hero",
        parallaxSpeed: 0.3,
        backgroundLayer: "animated-grid",
        midgroundLayer: "floating-AI-panels",
        foregroundLayer: {
          headline: "AI-Powered Trading Intelligence",
          subtext: "Analyze markets, visualize strategies, and get AI-driven buy/sell insights in seconds.",
          ctas: [
            { label: "Get Started Free", link: "/signup" },
            { label: "View Live Demo", link: "/demo" }
          ]
        }
      },
      {
        id: "marketTicker",
        type: "ticker",
        parallaxSpeed: 0.2,
        markets: [
          { symbol: "BTC/USD" },
          { symbol: "ETH/USD" },
          { symbol: "EUR/USD" },
          { symbol: "NASDAQ" },
          { symbol: "XAU/USD" }
        ],
        scrollEffect: "horizontal"
      },
      {
        id: "howItWorks",
        type: "steps",
        parallaxSpeed: 0.25,
        steps: [
          {
            title: "Choose Market",
            icon: "market-icon",
            description: "Forex, Crypto, Stocks"
          },
          {
            title: "Select Strategy",
            icon: "strategy-icon",
            description: "Scalping, ICT, SMC, Trend"
          },
          {
            title: "AI Analyzes & Signals",
            icon: "ai-icon",
            description: "Entry, SL, TP with confidence score"
          }
        ]
      },
      {
        id: "aiFeatures",
        type: "features",
        parallaxSpeed: 0.2,
        cards: [
          { title: "Smart Money Concepts", description: "Detect liquidity zones, FVGs, BOS, CHoCH." },
          { title: "Strategy Visualization", description: "Overlay strategy markers and zones on charts." },
          { title: "Confidence Scoring", description: "AI signals with probability and explanation." },
          { title: "Multi-Market Support", description: "Forex, Crypto, Stocks, Commodities." }
        ]
      },
      {
        id: "demo",
        type: "interactiveDemo",
        parallaxSpeed: 0.1,
        demoChart: {
          symbol: "BTC/USD",
          candlestickAnimation: true,
          floatingSignals: [{ type: "BUY", confidence: "82%", entry: 42500, sl: 42120, tp: 43200 }]
        }
      },
      {
        id: "seoInsights",
        type: "seoContentFeed",
        parallaxSpeed: 0.15,
        posts: [
          { title: "Daily BTC/USD AI Analysis", link: "/blog/btc-analysis" },
          { title: "Top Scalping Strategies Explained", link: "/blog/scalping-strategies" },
          { title: "ICT & SMC Signals Today", link: "/blog/ict-smc-signals" }
        ]
      },
      {
        id: "pricing",
        type: "pricing",
        parallaxSpeed: 0.2,
        plans: [
          {
            name: "Free",
            features: ["Delayed signals", "Limited markets"]
          },
          {
            name: "Pro",
            features: ["Real-time AI signals", "All strategies"]
          },
          {
            name: "Elite",
            features: ["Portfolio AI", "Alerts", "Advanced analytics"]
          }
        ]
      },
      {
        id: "cta",
        type: "cta",
        parallaxSpeed: 0.25,
        headline: "Start Trading with AI Intelligence Today",
        buttons: [
          { label: "Sign Up Free", link: "/signup" },
          { label: "View Demo", link: "/demo" }
        ]
      },
      {
        id: "footer",
        type: "footer",
        parallaxSpeed: 0,
        brand: "Wanjama",
        tagline: "AI-Powered Trading Intelligence",
        navLinks: [
          { label: "About", link: "/about" },
          { label: "Blog", link: "/blog" },
          { label: "Dashboard", link: "/dashboard" },
          { label: "API", link: "/api" },
          { label: "Contact", link: "/contact" },
          { label: "Terms", link: "/terms" },
          { label: "Privacy", link: "/privacy" }
        ],
        social: [
          { platform: "Twitter", link: "https://twitter.com/Wanjama" },
          { platform: "Telegram", link: "https://t.me/Wanjama" },
          { platform: "LinkedIn", link: "https://linkedin.com/company/Wanjama" }
        ],
        legalText: "© 2026 Wanjama. Not financial advice. All rights reserved."
      }
    ]
  }
};

const pricingSectionConfig = {
  headline: "Choose Your Plan",
  subheadline: "Monthly subscription options tailored for every trader",
  backgroundAnimation: {
    type: "market-live",
    description: "Animated candlestick charts and floating market tickers in the background",
    speed: "slow",
    opacity: 0.15,
    layers: [
      {
        layer: "candlestickChart",
        symbol: "BTC/USD",
        colorUp: "#0efc94",
        colorDown: "#ff4c4c",
        lineWidth: 1,
        parallaxSpeed: 0.05
      },
      {
        layer: "floatingTicker",
        symbols: ["BTC/USD", "ETH/USD", "EUR/USD", "XAU/USD"],
        color: "#00ffff",
        scrollDirection: "horizontal",
        parallaxSpeed: 0.08
      }
    ]
  },
  plans: [
    {
      id: "basic",
      title: "Basic",
      price: "0 USD / month",
      highlight: false,
      description:
        "Ideal for beginners or casual traders. Access a limited set of features to get started with AI trading.",
      features: [
        "Access to 3 currencies",
        "1 AI model",
        "Real-time AI signals",
        "Basic analytics dashboard"
      ],
      paymentMethods: [
        {
          type: "PayPal",
          icon: "paypal.svg",
          description: "Pay with your PayPal account. Instant access after payment.",
          integration: {
            checkoutReference: "t0418-basic",
            currency: "USD",
            recurring: true
          }
        },
        {
          type: "Bank Transfer",
          icon: "bank.svg",
          description:
            "Wire transfer directly to our trading platform account. Access granted after verification.",
          integration: {
            accountNumber: "1234567890",
            bankName: "Global Bank",
            routingNumber: "987654321",
            currency: "USD",
            manualConfirmation: true
          }
        },
        {
          type: "Binance Pay",
          icon: "binance.svg",
          description: "Pay via Binance Pay wallet. Instant subscription activation.",
          integration: {
            walletId: "wanjama-bnb-pay",
            currency: "USDT",
            recurring: true
          }
        }
      ],
      cardStyle: {
        background: "#1f1f2e",
        accentColor: "#0efc94",
        textColor: "#ffffff",
        shadow: "xl",
        borderRadius: "2xl"
      }
    },
    {
      id: "premium",
      title: "Premium",
      price: "500 USD / month",
      highlight: true,
      description:
        "Advanced traders can monitor multiple markets and apply more AI models for sophisticated strategies.",
      features: [
        "Access to 20 currencies",
        "Choose 6 AI models",
        "Advanced analytics dashboard",
        "Real-time AI signals with confidence scoring",
        "Strategy visualization overlay"
      ],
      paymentMethods: [
        {
          type: "PayPal",
          icon: "paypal.svg",
          description: "Pay with your PayPal account. Instant access after payment.",
          integration: {
            checkoutReference: "t0418-premium",
            currency: "USD",
            recurring: true
          }
        },
        {
          type: "Bank Transfer",
          icon: "bank.svg",
          description:
            "Wire transfer directly to our trading platform account. Access granted after verification.",
          integration: {
            accountNumber: "2345678901",
            bankName: "Global Bank",
            routingNumber: "876543210",
            currency: "USD",
            manualConfirmation: true
          }
        },
        {
          type: "Binance Pay",
          icon: "binance.svg",
          description: "Pay via Binance Pay wallet. Instant subscription activation.",
          integration: {
            walletId: "wanjama-bnb-pay-premium",
            currency: "USDT",
            recurring: true
          }
        }
      ],
      cardStyle: {
        background: "#111122",
        accentColor: "#00ffff",
        textColor: "#ffffff",
        shadow: "2xl",
        borderRadius: "2xl"
      }
    },
    {
      id: "ultraPremium",
      title: "Ultra Premium",
      price: "10000 USD / month",
      highlight: false,
      description:
        "Professional or institutional traders get full access to all AI models, currencies, and premium analytics.",
      features: [
        "Access to all currencies",
        "All AI models",
        "Full analytics dashboard with alerts",
        "Priority support",
        "Custom strategy configuration",
        "Portfolio AI and multi-market signals"
      ],
      paymentMethods: [
        {
          type: "PayPal",
          icon: "paypal.svg",
          description: "Pay with your PayPal account. Instant access after payment.",
          integration: {
            checkoutReference: "t0418-ultra",
            currency: "USD",
            recurring: true
          }
        },
        {
          type: "Bank Transfer",
          icon: "bank.svg",
          description:
            "Wire transfer directly to our trading platform account. Access granted after verification.",
          integration: {
            accountNumber: "3456789012",
            bankName: "Global Bank",
            routingNumber: "765432109",
            currency: "USD",
            manualConfirmation: true
          }
        },
        {
          type: "Binance Pay",
          icon: "binance.svg",
          description: "Pay via Binance Pay wallet. Instant subscription activation.",
          integration: {
            walletId: "wanjama-bnb-pay-ultra",
            currency: "USDT",
            recurring: true
          }
        }
      ],
      cardStyle: {
        background: "#000000",
        accentColor: "#ff00ff",
        textColor: "#ffffff",
        shadow: "2xl",
        borderRadius: "2xl"
      }
    }
  ]
};

const app = document.getElementById("app");
const sectionParallaxTargets = [];
const layerParallaxTargets = [];

const fmt = new Intl.NumberFormat("en-US");

function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty("--bg", theme.background);
  root.style.setProperty("--accent", theme.accentColor);
  root.style.setProperty("--text", theme.textColor);
  root.style.setProperty("--font-headline", theme.fontHeadline);
  root.style.setProperty("--font-body", theme.fontBody);

  if (!theme.gridBackground) {
    document.body.classList.add("no-grid");
  }

  initParticles(theme.particleEffect);
}

function createSectionShell(section, className) {
  const shell = document.createElement("section");
  shell.id = section.id;
  shell.className = `section ${className} reveal`;
  shell.dataset.parallaxSpeed = `${section.parallaxSpeed || 0}`;

  const inner = document.createElement("div");
  inner.className = "section-inner";
  shell.appendChild(inner);

  if ((section.parallaxSpeed || 0) !== 0) {
    sectionParallaxTargets.push({ shell, inner, speed: section.parallaxSpeed });
  }

  return { shell, inner };
}

function makeCtaRow(ctas) {
  const row = document.createElement("div");
  row.className = "cta-row";

  ctas.forEach((cta, index) => {
    const link = document.createElement("a");
    link.className = `btn ${index === 0 ? "btn-primary" : "btn-secondary"}`;
    if (cta.label === "Get Started Free") {
      link.id = "get-started-btn";
      link.href = "signup.html";
    } else {
      link.href = cta.link;
    }
    link.textContent = cta.label;
    row.appendChild(link);
  });

  return row;
}

function renderHero(section) {
  const { shell, inner } = createSectionShell(section, "hero");

  const bg = document.createElement("div");
  bg.className = "hero-bg";
  shell.appendChild(bg);

  const mid = document.createElement("div");
  mid.className = "hero-mid";
  mid.innerHTML = `
    <article class="hero-panel"><span class="k">Signal Precision</span><span class="v">82.4%</span></article>
    <article class="hero-panel"><span class="k">Active Markets</span><span class="v">42</span></article>
    <article class="hero-panel"><span class="k">Latency</span><span class="v">0.8s</span></article>
  `;
  shell.appendChild(mid);

  const copy = document.createElement("div");
  copy.innerHTML = `
    <h1 class="headline">${section.foregroundLayer.headline}</h1>
    <p class="subtext">${section.foregroundLayer.subtext}</p>
  `;
  copy.appendChild(makeCtaRow(section.foregroundLayer.ctas));

  const signal = document.createElement("aside");
  signal.className = "hero-signal";
  signal.innerHTML = `
    <span class="tag">Live Signal</span>
    <h3>BTC/USD BUY</h3>
    <div class="signal-grid">
      <div><strong>ENTRY</strong><span>42,500</span></div>
      <div><strong>SL</strong><span>42,120</span></div>
      <div><strong>TP</strong><span>43,200</span></div>
    </div>
  `;

  inner.append(copy, signal);
  return shell;
}

function marketPrice(symbol, idx) {
  const base = 1000 + symbol.length * 117 + idx * 451;
  const wave = (Math.sin((idx + 2) * 1.91) + 1) * 620;
  return base + wave;
}

function renderTicker(section) {
  const { shell, inner } = createSectionShell(section, "market-ticker");
  const ticker = document.createElement("div");
  ticker.className = "ticker";

  const track = document.createElement("div");
  track.className = "ticker-track";

  const items = section.markets.concat(section.markets);
  items.forEach((market, idx) => {
    const item = document.createElement("div");
    item.className = "ticker-item";

    const symbol = document.createElement("span");
    symbol.className = "ticker-symbol";
    symbol.textContent = market.symbol;

    const price = document.createElement("span");
    price.className = "ticker-price";
    price.textContent = fmt.format(marketPrice(market.symbol, idx));

    item.append(symbol, price);
    track.appendChild(item);
  });

  ticker.appendChild(track);
  inner.appendChild(ticker);
  return shell;
}

function renderSteps(section) {
  const { shell, inner } = createSectionShell(section, "steps");
  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = "How It Works";

  const lead = document.createElement("p");
  lead.className = "section-lead";
  lead.textContent = "Deploy a strategy in seconds with AI-native execution flow.";

  const grid = document.createElement("div");
  grid.className = "card-grid";

  section.steps.forEach((step) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="step-icon" aria-hidden="true"></span>
      <h3>${step.title}</h3>
      <p>${step.description}</p>
    `;
    grid.appendChild(card);
  });

  inner.append(title, lead, grid);
  return shell;
}

function renderFeatures(section) {
  const { shell, inner } = createSectionShell(section, "features");
  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = "AI Trading Engine";

  const grid = document.createElement("div");
  grid.className = "card-grid";

  section.cards.forEach((feature) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${feature.title}</h3><p>${feature.description}</p>`;
    grid.appendChild(card);
  });

  inner.append(title, grid);
  return shell;
}

function buildCandles(chart, animated) {
  for (let i = 0; i < 42; i += 1) {
    const candle = document.createElement("div");
    const up = i % 3 !== 0;
    const h = 20 + ((i * 19) % 160);
    candle.className = `candle ${up ? "up" : "down"}`;
    candle.style.height = `${h}px`;
    if (animated) {
      candle.style.animationDelay = `${i * 0.024}s`;
    } else {
      candle.style.animation = "none";
    }
    chart.appendChild(candle);
  }
}

function renderDemo(section) {
  const { shell, inner } = createSectionShell(section, "demo");

  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = "Interactive Signal Demo";

  const wrap = document.createElement("div");
  wrap.className = "demo-wrap";
  wrap.innerHTML = `
    <div class="demo-head">
      <strong>${section.demoChart.symbol}</strong>
      <span class="pill">Realtime AI Overlay</span>
    </div>
  `;

  const chart = document.createElement("div");
  chart.className = "chart";
  buildCandles(chart, section.demoChart.candlestickAnimation);

  const signal = section.demoChart.floatingSignals[0];
  const card = document.createElement("aside");
  card.className = "floating-signal";
  card.innerHTML = `
    <strong>${signal.type} | ${signal.confidence} confidence</strong>
    <p>Entry ${fmt.format(signal.entry)} | SL ${fmt.format(signal.sl)} | TP ${fmt.format(signal.tp)}</p>
  `;
  chart.appendChild(card);

  wrap.appendChild(chart);
  inner.append(title, wrap);
  return shell;
}

function renderSeo(section) {
  const { shell, inner } = createSectionShell(section, "seo");
  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = "Latest Market Insights";

  const list = document.createElement("div");
  list.className = "feed-list";
  section.posts.forEach((post) => {
    const link = document.createElement("a");
    link.href = post.link;
    link.textContent = post.title;
    list.appendChild(link);
  });

  inner.append(title, list);
  return shell;
}

function hexToRgba(hex, alpha) {
  const normalized = hex.replace("#", "").trim();
  if (!(normalized.length === 3 || normalized.length === 6)) {
    return `rgba(14, 252, 148, ${alpha})`;
  }

  const full = normalized.length === 3 ? normalized.split("").map((ch) => ch + ch).join("") : normalized;
  const num = Number.parseInt(full, 16);

  if (Number.isNaN(num)) {
    return `rgba(14, 252, 148, ${alpha})`;
  }

  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function mapRadiusToken(token) {
  return token === "2xl" ? "1.35rem" : "0.95rem";
}

function mapShadowToken(token, accentColor) {
  const glow = `0 0 28px ${hexToRgba(accentColor, 0.18)}`;
  if (token === "2xl") {
    return `0 24px 48px rgba(0, 0, 0, 0.5), ${glow}`;
  }
  return `0 14px 30px rgba(0, 0, 0, 0.35), ${glow}`;
}

function labelFromKey(key) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}

function formatIntegrationValue(value) {
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  return String(value);
}

function registerLayerParallax(element, shell, speed) {
  if (!speed || speed === 0) {
    return;
  }
  layerParallaxTargets.push({ element, shell, speed });
}

function buildPricingBackground(inner, shell, backgroundAnimation) {
  const background = document.createElement("div");
  background.className = "pricing-bg-stage";
  background.style.opacity = `${backgroundAnimation.opacity ?? 0.15}`;

  const candleLayerConfig = backgroundAnimation.layers.find((layer) => layer.layer === "candlestickChart");
  if (candleLayerConfig) {
    const candles = document.createElement("div");
    candles.className = "pricing-candle-layer";
    candles.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 64; i += 1) {
      const up = i % 3 !== 0;
      const candle = document.createElement("span");
      candle.className = `pricing-bg-candle ${up ? "up" : "down"}`;
      candle.style.height = `${16 + ((i * 17) % 90)}px`;
      candle.style.animationDelay = `${i * 0.04}s`;
      candle.style.setProperty("--candle-up", candleLayerConfig.colorUp);
      candle.style.setProperty("--candle-down", candleLayerConfig.colorDown);
      candles.appendChild(candle);
    }

    background.appendChild(candles);
    registerLayerParallax(candles, shell, candleLayerConfig.parallaxSpeed);
  }

  const tickerLayerConfig = backgroundAnimation.layers.find((layer) => layer.layer === "floatingTicker");
  if (tickerLayerConfig) {
    const ticker = document.createElement("div");
    ticker.className = "pricing-floating-ticker";
    ticker.style.color = tickerLayerConfig.color;

    const track = document.createElement("div");
    track.className = "pricing-floating-track";

    const symbols = tickerLayerConfig.symbols.concat(
      tickerLayerConfig.symbols,
      tickerLayerConfig.symbols
    );
    symbols.forEach((symbol) => {
      const item = document.createElement("span");
      item.className = "pricing-floating-item";
      item.textContent = symbol;
      track.appendChild(item);
    });

    ticker.appendChild(track);
    background.appendChild(ticker);
    registerLayerParallax(ticker, shell, tickerLayerConfig.parallaxSpeed);
  }

  inner.appendChild(background);
}

function renderPricing(section) {
  const { shell, inner } = createSectionShell(section, "pricing");
  buildPricingBackground(inner, shell, pricingSectionConfig.backgroundAnimation);

  const content = document.createElement("div");
  content.className = "pricing-content";

  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = pricingSectionConfig.headline;

  const lead = document.createElement("p");
  lead.className = "section-lead";
  lead.textContent = pricingSectionConfig.subheadline;

  const grid = document.createElement("div");
  grid.className = "pricing-grid";
  pricingSectionConfig.plans.forEach((plan) => {
    const card = document.createElement("article");
    card.className = `plan pricing-plan ${plan.highlight ? "highlight" : ""}`;
    card.style.background = plan.cardStyle.background;
    card.style.color = plan.cardStyle.textColor;
    card.style.borderColor = hexToRgba(plan.cardStyle.accentColor, 0.4);
    card.style.borderRadius = mapRadiusToken(plan.cardStyle.borderRadius);
    card.style.boxShadow = mapShadowToken(plan.cardStyle.shadow, plan.cardStyle.accentColor);
    card.style.setProperty("--plan-accent", plan.cardStyle.accentColor);

    const list = plan.features.map((feature) => `<li>${feature}</li>`).join("");
    const payments = plan.paymentMethods
      .map((paymentMethod) => {
        const integrationRows = Object.entries(paymentMethod.integration)
          .filter(([key]) => key !== "checkoutUrl")
          .map(
            ([key, value]) =>
              `<li><span>${labelFromKey(key)}</span><strong>${formatIntegrationValue(value)}</strong></li>`
          )
          .join("");

        return `
          <article class="payment-method-card">
            <div class="payment-method-head">
              <img class="payment-icon" src="${paymentMethod.icon}" alt="${paymentMethod.type} icon" loading="lazy" />
              <h4>${paymentMethod.type}</h4>
            </div>
            <button type="button" class="payment-toggle" aria-expanded="false">How to Pay</button>
            <div class="payment-details" hidden>
              <p>${paymentMethod.description}</p>
              <ul class="payment-meta">${integrationRows}</ul>
            </div>
          </article>
        `;
      })
      .join("");

    card.innerHTML = `
      <h3>${plan.title}</h3>
      <p class="plan-price">${plan.price}</p>
      <p class="plan-description">${plan.description}</p>
      <ul class="plan-list">${list}</ul>
      <div class="payment-methods">${payments}</div>
    `;

    grid.appendChild(card);
  });

  content.append(title, lead, grid);
  inner.appendChild(content);
  return shell;
}

function renderCta(section) {
  const { shell, inner } = createSectionShell(section, "cta");
  const block = document.createElement("div");
  block.className = "cta-block";
  block.innerHTML = `<h2>${section.headline}</h2>`;
  block.appendChild(makeCtaRow(section.buttons));
  inner.appendChild(block);
  return shell;
}

function renderFooter(section) {
  const { shell, inner } = createSectionShell(section, "footer");
  const footer = document.createElement("footer");
  const navLinks = section.navLinks.map((link) => `<a href="${link.link}">${link.label}</a>`).join("");
  const socialLinks = section.social
    .map((link) => `<a href="${link.link}" target="_blank" rel="noreferrer">${link.platform}</a>`)
    .join("");

  footer.innerHTML = `
    <div class="footer-shell">
      <div class="brand">
        <h3>${section.brand}</h3>
        <p>${section.tagline}</p>
      </div>
      <div>
        <h3 class="section-title">Explore</h3>
        <div class="footer-links">${navLinks}</div>
      </div>
      <div>
        <h3 class="section-title">Social</h3>
        <div class="social-links">${socialLinks}</div>
      </div>
    </div>
    <p class="footer-note">${section.legalText}</p>
  `;

  inner.appendChild(footer);
  return shell;
}

const renderers = {
  hero: renderHero,
  ticker: renderTicker,
  steps: renderSteps,
  features: renderFeatures,
  interactiveDemo: renderDemo,
  seoContentFeed: renderSeo,
  pricing: renderPricing,
  cta: renderCta,
  footer: renderFooter
};

function mountLandingPage() {
  if (!app) {
    return;
  }

  const { theme, sections } = landingConfig.landingPage;
  applyTheme(theme);

  const pageMode = app.dataset.page || "home";
  const sectionsToRender =
    pageMode === "pricing"
      ? sections.filter((section) => section.type === "pricing" || section.type === "footer")
      : sections.filter((section) => section.type !== "pricing");

  sectionsToRender.forEach((section) => {
    const renderer = renderers[section.type];
    if (!renderer) {
      return;
    }
    app.appendChild(renderer(section));
  });
}

function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function initParallax(enabled) {
  if (!enabled) {
    return;
  }

  const onScroll = () => {
    const center = window.scrollY + window.innerHeight * 0.55;
    sectionParallaxTargets.forEach(({ shell, inner, speed }) => {
      const delta = (center - shell.offsetTop) * speed * 0.12;
      inner.style.transform = `translate3d(0, ${Math.max(-30, Math.min(delta, 30))}px, 0)`;
    });

    layerParallaxTargets.forEach(({ element, shell, speed }) => {
      const delta = (center - shell.offsetTop) * speed * 0.2;
      element.style.transform = `translate3d(0, ${Math.max(-26, Math.min(delta, 26))}px, 0)`;
    });
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initParticles(enabled) {
  const canvas = document.getElementById("particle-layer");
  if (!enabled || !canvas) {
    if (canvas) {
      canvas.style.display = "none";
    }
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.style.display = "none";
    return;
  }

  const particles = [];
  const count = 48;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: 0.8 + Math.random() * 2
    });
  }

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(14, 252, 148, 0.72)";

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(tick);
  };

  tick();
}

function initPaymentMethodToggles() {
  const toggleButtons = document.querySelectorAll(".payment-toggle");
  toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".payment-method-card");
      if (!card) {
        return;
      }

      const details = card.querySelector(".payment-details");
      if (!details) {
        return;
      }

      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", isOpen ? "false" : "true");
      details.hidden = isOpen;
    });
  });
}

function disableAllClickActions() {
  const interactiveSelectors = "a, button";
  document.querySelectorAll(interactiveSelectors).forEach((node) => {
    if (
      node.id === "price-nav-btn" ||
      node.id === "login-nav-btn" ||
      node.id === "signup-nav-btn" ||
      node.id === "get-started-btn" ||
      node.classList.contains("payment-toggle")
    ) {
      return;
    }

    node.setAttribute("aria-disabled", "true");

    if (node.tagName === "A") {
      node.setAttribute("role", "button");
    }

    node.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });

    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
      }
    });
  });
}

mountLandingPage();
initReveals();
initParallax(landingConfig.landingPage.theme.parallax);
initPaymentMethodToggles();
disableAllClickActions();
