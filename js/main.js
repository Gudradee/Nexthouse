/* =========================================================
   Next House — Interface e animações
   ---------------------------------------------------------
   Aprimoramento progressivo: o site funciona 100% sem JS.
   Quando GSAP/Swiper estão disponíveis, adicionamos as
   animações de scroll e os carrosséis por cima.
   ========================================================= */
(function () {
  "use strict";

  /* ---- Barra de anúncio (fechável) ---- */
  function initBanner() {
    var banner = document.querySelector("[data-banner]");
    var close = document.querySelector("[data-banner-close]");
    if (!banner || !close) return;
    close.addEventListener("click", function () {
      banner.classList.add("is-closed");
    });
  }

  /* ---- Navegação: borda ao rolar + menu mobile ---- */
  function initNav() {
    var nav = document.querySelector("[data-nav]");
    if (nav) {
      var onScroll = function () {
        nav.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-mobile]");
    if (!toggle || !menu) return;

    var setOpen = function (open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("is-open"));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---- Tabs de features (troca o preview) ---- */
  function initFeatureTabs() {
    var root = document.querySelector("[data-features]");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-feature-tab]");
    var panels = root.querySelectorAll("[data-feature-panel]");

    function activate(index) {
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-feature-tab") === String(index);
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      panels.forEach(function (p) {
        p.classList.toggle("is-active", p.getAttribute("data-feature-panel") === String(index));
      });
    }

    tabs.forEach(function (tab) {
      var idx = tab.getAttribute("data-feature-tab");
      // Ativa ao clicar e ao passar o mouse (mais fluido)
      tab.addEventListener("click", function (e) {
        // deixa o link "Saiba mais" funcionar normalmente
        if (e.target.closest(".feature__more")) return;
        activate(idx);
      });
      tab.addEventListener("mouseenter", function () { activate(idx); });
    });
  }

  /* ---- Formulário (validação leve + feedback) ---- */
  function initForm() {
    var form = document.querySelector("[data-form]");
    if (!form) return;
    var feedback = form.querySelector("[data-form-feedback]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        if (feedback) { feedback.textContent = "Preencha todos os campos para continuar."; feedback.style.color = "var(--gray)"; }
        form.reportValidity();
        return;
      }
      var nome = String(new FormData(form).get("nome") || "").trim();
      if (feedback) {
        feedback.textContent = "Obrigado" + (nome ? ", " + nome.split(" ")[0] : "") +
          "! Recebemos sua mensagem e retornaremos em breve.";
        feedback.style.color = "var(--accent)";
      }
      form.reset();
    });
  }

  /* ---- Ano no rodapé ---- */
  function initYear() {
    var slot = document.querySelector("[data-year]");
    if (slot) slot.textContent = String(new Date().getFullYear());
  }

  /* ---- GSAP: revelações no scroll + stagger do hero ---- */
  function initGsap() {
    if (!window.gsap || !window.ScrollTrigger) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    // Só agora escondemos os elementos (garante que sem GSAP nada some)
    document.documentElement.classList.add("has-js");

    // Hero: entrada em cascata
    var heroItems = gsap.utils.toArray(".hero [data-reveal]");
    gsap.fromTo(heroItems,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.12, delay: 0.05 }
    );

    // Demais elementos: fade-up no scroll
    gsap.utils.toArray("[data-reveal]").forEach(function (el) {
      if (el.closest(".hero")) return;
      gsap.fromTo(el,
        { opacity: 0, y: 26 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    });
  }

  /* ---- Swiper: carrossel de etapas ---- */
  function initSwiper() {
    if (!window.Swiper) return;
    var el = document.querySelector('[data-swiper="steps"]');
    if (!el) return;
    new Swiper(el, {
      slidesPerView: 1.15,
      spaceBetween: 16,
      grabCursor: true,
      breakpoints: {
        600: { slidesPerView: 2.2 },
        960: { slidesPerView: 3.2 },
        1200: { slidesPerView: 4, spaceBetween: 20 },
      },
    });
  }

  function init() {
    initBanner();
    initNav();
    initFeatureTabs();
    initForm();
    initYear();
    initGsap();
    initSwiper();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
