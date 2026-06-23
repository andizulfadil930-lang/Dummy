// =========================================================
// PawPaw Pet Shop — Shared interactions
// =========================================================

// ---- Config: ganti dengan nomor WhatsApp & data bisnis asli ----
const PAWPAW_CONFIG = {
  whatsappNumber: "6281234567890", // ganti dengan nomor WA bisnis (format 62xxxxxxxxxx)
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initAccordions();
  initProductTabs();
  initContactForm();
  initQuickOrderButtons();
  setActiveNavLink();
});

/* ---------- Mobile nav toggle ---------- */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
    const expanded = document.body.classList.contains("nav-open");
    toggle.setAttribute("aria-expanded", String(expanded));
  });

  document.querySelectorAll(".nav-mobile a").forEach((link) => {
    link.addEventListener("click", () => document.body.classList.remove("nav-open"));
  });
}

/* ---------- Highlight current page in nav ---------- */
function setActiveNavLink() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-desktop a, .nav-mobile a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) link.classList.add("active");
  });
}

/* ---------- FAQ accordion ---------- */
function initAccordions() {
  document.querySelectorAll(".accordion-item").forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // close siblings within the same accordion group
      const group = item.closest(".accordion");
      if (group) {
        group.querySelectorAll(".accordion-item.open").forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove("open");
            openItem.querySelector(".accordion-panel").style.maxHeight = null;
          }
        });
      }

      if (isOpen) {
        item.classList.remove("open");
        panel.style.maxHeight = null;
      } else {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
}

/* ---------- Product category tabs ---------- */
function initProductTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  if (!tabButtons.length) return;

  function activateTab(target, scroll) {
    const btn = document.querySelector(`.tab-btn[data-tab="${target}"]`);
    if (!btn) return;

    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
    });

    if (scroll) {
      const tabsEl = document.querySelector(".tabs");
      if (tabsEl) tabsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.getAttribute("data-tab"), false));
  });

  // Activate tab from URL hash (e.g. produk.html#aksesoris)
  const hash = window.location.hash.replace("#", "");
  if (hash) activateTab(hash, true);
}

/* ---------- Quick order buttons -> WhatsApp ---------- */
function initQuickOrderButtons() {
  document.querySelectorAll("[data-wa-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.getAttribute("data-wa-product");
      const message = `Halo PawPaw! Saya tertarik dengan produk: ${product}. Apakah masih tersedia?`;
      openWhatsApp(message);
    });
  });
}

/* ---------- Contact form -> WhatsApp prefill ---------- */
function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name")?.value.trim() || "-";
    const phone = form.querySelector("#phone")?.value.trim() || "-";
    const topic = form.querySelector("#topic")?.value || "-";
    const messageField = form.querySelector("#message")?.value.trim() || "-";

    const feedback = form.querySelector(".form-feedback");
    if (!name || name === "-" || !phone || phone === "-") {
      if (feedback) {
        feedback.textContent = "Mohon lengkapi nama dan nomor WhatsApp ya.";
        feedback.style.display = "block";
      }
      return;
    }

    const message =
      `Halo PawPaw, saya ingin bertanya.\n` +
      `Nama: ${name}\n` +
      `No. HP/WA: ${phone}\n` +
      `Topik: ${topic}\n` +
      `Pesan: ${messageField}`;

    openWhatsApp(message);

    if (feedback) {
      feedback.textContent = "Terima kasih! Anda akan diarahkan ke WhatsApp untuk melanjutkan percakapan.";
      feedback.style.display = "block";
      feedback.style.color = "var(--color-forest)";
    }
  });
}

function openWhatsApp(message) {
  const url = `https://wa.me/${PAWPAW_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
