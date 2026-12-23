/* GritGrow — progressive enhancement. Content is visible without JS; GSAP adds motion when available. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mobile menu */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  var closeBtn = document.querySelector("[data-menu-close]");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { var first = menu.querySelector("a"); if (first) first.focus(); }
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); toggle.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* Enquiry form: client-side validation, no network call until a backend is connected */
  var form = document.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll("[data-required]").forEach(function (field) {
        var wrap = field.closest(".field");
        var ok = field.value.trim() !== "" && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()));
        if (wrap) wrap.classList.toggle("is-invalid", !ok);
        if (!ok && valid) { field.focus(); }
        if (!ok) valid = false;
      });
      if (!valid) return;
      var success = document.querySelector("[data-form-success]");
      if (success) { success.classList.add("is-visible"); success.setAttribute("tabindex", "-1"); success.focus(); }
      form.reset();
    });
  }

  /* Motion */
  if (typeof window.gsap === "undefined" || reduceMotion) {
    // No animation library (or reduced motion): keep all content visible
    document.documentElement.classList.remove("js");
    return;
  }

  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  // Hero headline: lines rise in
  var heroLines = document.querySelectorAll(".hero__copy h1 .line > span");
  if (heroLines.length) {
    gsap.from(heroLines, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.1 });
  }

  // Generic reveals
  var reveals = document.querySelectorAll(".reveal");
  reveals.forEach(function (el, i) {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
      scrollTrigger: window.ScrollTrigger ? { trigger: el, start: "top 88%", once: true } : undefined,
      delay: window.ScrollTrigger ? 0 : Math.min(i * 0.05, 0.4)
    });
  });

  // Stagger groups
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    var kids = group.children;
    gsap.from(kids, {
      opacity: 0, y: 40, duration: 0.9, ease: "power3.out", stagger: 0.12,
      scrollTrigger: window.ScrollTrigger ? { trigger: group, start: "top 85%", once: true } : undefined
    });
  });

  // Gentle parallax on hero art (desktop only)
  var art = document.querySelector("[data-parallax]");
  if (art && window.ScrollTrigger && window.matchMedia("(min-width: 1000px)").matches) {
    gsap.to(art, { yPercent: -8, ease: "none", scrollTrigger: { trigger: art, start: "top bottom", end: "bottom top", scrub: true } });
  }
})();
