const SHOWCASE_CONFIG = {
  whatsapp: {
    display: "+58 424-6491604",
    raw: "584246491604",
  },
  deliveryText: "التسليم خلال ٢–٣ أيام حسب ضغط العمل.",
  demos: [
    {
      title: "نموذج مطعم",
      description: "تصميم أنيق لعرض القائمة والحجز بشكل واضح.",
      url: "./Demo/مطعم/index.html",
    },
    {
      title: "نموذج حلاق",
      description: "واجهة عملية للخدمات والمواعيد بأسلوب حديث.",
      url: "./Demo/حلاق/index.html",
    },
    {
      title: "نموذج صيدلية",
      description: "تصميم موثوق لعرض الخدمات والطلب بسهولة.",
      url: "./Demo/صيدليه/index.html",
    },
  ],
};

window.SHOWCASE_CONFIG = SHOWCASE_CONFIG;

const PREVIEW_LABEL = "معاينة الديمو";
const root = document.documentElement;

document.addEventListener("DOMContentLoaded", () => {
  applyContactContent();
  renderDemoCards();
  bindThemeToggle();
});

function applyContactContent() {
  const whatsappHref = `https://wa.me/${SHOWCASE_CONFIG.whatsapp.raw}`;

  updateLink("header-wa-btn", whatsappHref);
  updateLink("hero-wa-btn", whatsappHref);
  updateLink("floating-wa-btn", whatsappHref);

  updateText("delivery-badge", SHOWCASE_CONFIG.deliveryText);
  updateText("footer-delivery", SHOWCASE_CONFIG.deliveryText);
  updateText("footer-whatsapp", `واتساب: ${SHOWCASE_CONFIG.whatsapp.display}`);
}

function renderDemoCards() {
  const grid = document.getElementById("cards-grid");
  if (!grid) {
    return;
  }

  grid.textContent = "";

  SHOWCASE_CONFIG.demos.forEach((demo, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--delay", `${index * 70}ms`);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = demo.title;

    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = demo.description;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const previewLink = document.createElement("a");
    previewLink.className = "btn btn-primary";
    previewLink.href = demo.url;
    previewLink.target = "_blank";
    previewLink.rel = "noopener noreferrer";
    previewLink.textContent = PREVIEW_LABEL;

    actions.append(previewLink);
    card.append(title, description, actions);
    grid.appendChild(card);
  });
}

function bindThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!(toggle instanceof HTMLButtonElement)) {
    return;
  }

  refreshThemeToggleLabel(toggle);

  toggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("showcase-theme", nextTheme);
    refreshThemeToggleLabel(toggle);
  });
}

function refreshThemeToggleLabel(button) {
  const isDark = root.getAttribute("data-theme") === "dark";
  button.textContent = isDark ? "الوضع الفاتح" : "الوضع الداكن";
  button.setAttribute("aria-pressed", isDark ? "true" : "false");
}

function updateLink(id, href) {
  const element = document.getElementById(id);
  if (element instanceof HTMLAnchorElement) {
    element.href = href;
  }
}

function updateText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}
