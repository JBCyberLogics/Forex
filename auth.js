const authPagesConfig = {
  theme: {
    background: "matrix",
    backgroundColor: "#0a0a0a",
    accentColor: "#0efc94",
    textColor: "#ffffff",
    fontHeadline: "Rajdhani, sans-serif",
    fontBody: "Inter, sans-serif",
    matrixAnimation: {
      type: "falling-digits",
      speed: "medium",
      density: "high",
      colorScheme: ["#0efc94", "#00ffff", "#ff00ff"]
    }
  },
  pages: [
    {
      id: "login",
      title: "Login",
      route: "/login",
      form: {
        type: "card",
        style: {
          background: "#111111",
          shadow: "2xl",
          borderRadius: "2xl",
          padding: "6",
          width: "full md:w-96"
        },
        fields: [
          { name: "email", type: "email", placeholder: "Enter your email", required: true },
          { name: "password", type: "password", placeholder: "Enter your password", required: true },
          { name: "rememberMe", type: "checkbox", label: "Remember Me" }
        ],
        buttons: [
          { label: "Login", action: "submit", style: "accent-filled" },
          { label: "Sign Up", action: "link", link: "/signup", style: "outlined" }
        ],
        backend: {
          method: "POST",
          endpoint: "http://localhost/api/login.php",
          successRedirect: "/dashboard",
          errorMessage: "Invalid email or password"
        }
      },
      footerAnimatedText: {
        type: "typing",
        phrases: [
          "The future of trading is here.",
          "AI-driven insights for smarter decisions.",
          "Automate your strategy, dominate the market.",
          "Trading + AI = Infinite possibilities."
        ],
        typingSpeed: 80,
        deletingSpeed: 50,
        loop: true,
        colors: ["#0efc94", "#00ffff", "#ff00ff"]
      }
    },
    {
      id: "signup",
      title: "Sign Up",
      route: "/signup",
      form: {
        type: "card",
        style: {
          background: "#111111",
          shadow: "2xl",
          borderRadius: "2xl",
          padding: "6",
          width: "full md:w-96"
        },
        fields: [
          { name: "name", type: "text", placeholder: "Full Name", required: true },
          { name: "email", type: "email", placeholder: "Email Address", required: true },
          { name: "password", type: "password", placeholder: "Password", required: true },
          { name: "confirmPassword", type: "password", placeholder: "Confirm Password", required: true }
        ],
        buttons: [
          { label: "Sign Up", action: "submit", style: "accent-filled" },
          { label: "Login", action: "link", link: "/login", style: "outlined" }
        ],
        backend: {
          method: "POST",
          endpoint: "http://localhost/api/signup.php",
          successRedirect: "/dashboard",
          errorMessage: "Failed to create account"
        }
      },
      footerAnimatedText: {
        type: "typing",
        phrases: [
          "Join the future of AI-powered trading.",
          "Your strategy, enhanced by intelligent automation.",
          "Trade smarter, faster, and with confidence."
        ],
        typingSpeed: 80,
        deletingSpeed: 50,
        loop: true,
        colors: ["#0efc94", "#00ffff", "#ff00ff"]
      }
    }
  ]
};

const authPageId = document.body.dataset.authPage;
const authPage = authPagesConfig.pages.find((page) => page.id === authPageId);
const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authSubtitle = document.getElementById("auth-subtitle");
const authStatus = document.getElementById("auth-status");
const typingTarget = document.getElementById("typing-text");

function routeToLocalPath(route) {
  if (route === "/dashboard") {
    return "dashboard.html";
  }
  if (route === "/login") {
    return "login.html";
  }
  if (route === "/signup") {
    return "signup.html";
  }
  return route;
}

function setStatus(message, type) {
  if (!authStatus) {
    return;
  }
  authStatus.textContent = message;
  authStatus.className = `auth-status ${type ? `is-${type}` : ""}`;
}

function renderField(field) {
  if (field.type === "checkbox") {
    const row = document.createElement("label");
    row.className = "auth-checkbox-row";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = field.name;
    input.id = `field-${field.name}`;

    const text = document.createElement("span");
    text.textContent = field.label || field.name;

    row.append(input, text);
    return row;
  }

  const wrapper = document.createElement("label");
  wrapper.className = "auth-field";

  const input = document.createElement("input");
  input.type = field.type;
  input.name = field.name;
  input.id = `field-${field.name}`;
  input.placeholder = field.placeholder || "";
  input.required = Boolean(field.required);
  input.autocomplete = field.name === "password" ? "current-password" : field.name;

  wrapper.appendChild(input);
  return wrapper;
}

function renderButtons(buttons) {
  const row = document.createElement("div");
  row.className = "auth-actions";

  buttons.forEach((buttonDef) => {
    if (buttonDef.action === "submit") {
      const button = document.createElement("button");
      button.type = "submit";
      button.textContent = buttonDef.label;
      button.className = "auth-btn auth-btn-primary";
      row.appendChild(button);
      return;
    }

    if (buttonDef.action === "link") {
      const link = document.createElement("a");
      link.href = routeToLocalPath(buttonDef.link);
      link.textContent = buttonDef.label;
      link.className = "auth-btn auth-btn-outline";
      row.appendChild(link);
    }
  });

  return row;
}

function buildPayload(formElement, fields) {
  const formData = new FormData(formElement);
  const payload = {};

  fields.forEach((field) => {
    if (field.type === "checkbox") {
      payload[field.name] = formData.has(field.name);
      return;
    }
    payload[field.name] = (formData.get(field.name) || "").toString().trim();
  });

  return payload;
}

function applyPageCopy(page) {
  if (authTitle) {
    authTitle.textContent = page.title;
  }

  if (authSubtitle) {
    authSubtitle.textContent =
      page.id === "login"
        ? "Access your AI-powered trading dashboard."
        : "Create your account and start trading smarter.";
  }
}

function initForm(page) {
  if (!authForm) {
    return;
  }

  page.form.fields.forEach((field) => {
    authForm.appendChild(renderField(field));
  });
  authForm.appendChild(renderButtons(page.form.buttons));

  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("", "");

    const payload = buildPayload(authForm, page.form.fields);
    if (page.id === "signup" && payload.password !== payload.confirmPassword) {
      setStatus("Passwords do not match.", "error");
      return;
    }

    const submitButton = authForm.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Processing...";
    }

    try {
      const response = await fetch(page.form.backend.endpoint, {
        method: page.form.backend.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("Success. Redirecting...", "success");
      window.setTimeout(() => {
        window.location.href = routeToLocalPath(page.form.backend.successRedirect);
      }, 700);
    } catch (_error) {
      setStatus(page.form.backend.errorMessage, "error");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent =
          page.form.buttons.find((buttonDef) => buttonDef.action === "submit")?.label || "Submit";
      }
    }
  });
}

function matrixSpeedDelay(speed) {
  if (speed === "slow") return 70;
  if (speed === "fast") return 35;
  return 50;
}

function initMatrixAnimation(theme) {
  const canvas = document.getElementById("matrix-layer");
  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const colors = theme.matrixAnimation.colorScheme;
  const densityRate =
    theme.matrixAnimation.density === "high"
      ? 1
      : theme.matrixAnimation.density === "medium"
        ? 0.75
        : 0.55;
  const chars = "0123456789$#@%&*ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const fontSize = 14;
  let columns = 0;
  let drops = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.floor(Math.random() * (canvas.height / fontSize)));
  };

  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    ctx.fillStyle = "rgba(10, 10, 10, 0.14)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i += 1) {
      if (Math.random() > densityRate) {
        drops[i] += 0.35;
        continue;
      }

      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.fillText(char, x, y);

      if (y > canvas.height && Math.random() > 0.972) {
        drops[i] = 0;
      }
      drops[i] += 1;
    }
  };

  window.setInterval(draw, matrixSpeedDelay(theme.matrixAnimation.speed));
}

function initTypingAnimation(typingConfig) {
  if (!typingTarget) {
    return;
  }

  const phrases = typingConfig.phrases;
  const colors = typingConfig.colors;
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = phrases[phraseIndex];
    typingTarget.style.color = colors[phraseIndex % colors.length];

    if (!deleting) {
      charIndex += 1;
      typingTarget.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        deleting = true;
        window.setTimeout(tick, 1200);
        return;
      }
      window.setTimeout(tick, typingConfig.typingSpeed);
      return;
    }

    charIndex -= 1;
    typingTarget.textContent = phrase.slice(0, charIndex);

    if (charIndex <= 0) {
      deleting = false;
      phraseIndex += 1;
      if (phraseIndex >= phrases.length) {
        if (!typingConfig.loop) {
          typingTarget.textContent = phrases[phrases.length - 1];
          return;
        }
        phraseIndex = 0;
      }
    }

    window.setTimeout(tick, typingConfig.deletingSpeed);
  };

  tick();
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty("--bg", theme.backgroundColor);
  root.style.setProperty("--accent", theme.accentColor);
  root.style.setProperty("--text", theme.textColor);
  root.style.setProperty("--font-headline", theme.fontHeadline);
  root.style.setProperty("--font-body", theme.fontBody);
}

function initAuthPage() {
  if (!authPage) {
    return;
  }

  applyTheme(authPagesConfig.theme);
  applyPageCopy(authPage);
  initForm(authPage);
  initMatrixAnimation(authPagesConfig.theme);
  initTypingAnimation(authPage.footerAnimatedText);
}

initAuthPage();
