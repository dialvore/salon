(() => {
  const S = window.SITE;
  document.documentElement.classList.add("js");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // --- Datos de contacto desde config.js ---
  const msg = encodeURIComponent(S.mensajeWhatsApp);
  $$("[data-wa]").forEach(a => {
    const t = S.telefonos[+a.dataset.wa];
    if (t) a.href = `https://wa.me/${t.wa}?text=${msg}`;
  });
  $$("[data-wa-label]").forEach(e => {
    const t = S.telefonos[+e.dataset.waLabel];
    if (t) e.textContent = t.etiqueta;
  });
  $$("[data-mail]").forEach(a => (a.href = `mailto:${S.correo}?subject=${encodeURIComponent("Cotización de evento")}`));
  $$("[data-mail-label]").forEach(e => (e.textContent = S.correo));
  $$("[data-addr]").forEach(e => (e.textContent = `${S.direccion}${S.ciudad ? ", " + S.ciudad : ""}`));
  $$("[data-map]").forEach(a => (a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${S.direccion}, ${S.ciudad}`)));
  const social = $("#social");
  Object.entries(S.redes).forEach(([k, url]) => {
    if (!url) return;
    const a = document.createElement("a");
    a.href = url; a.textContent = k; a.target = "_blank"; a.rel = "noopener";
    social.appendChild(a);
  });
  $("#year").textContent = new Date().getFullYear();

  // --- Navegación ---
  const nav = $("#nav"), toggle = $("#navToggle"), menu = $("#navMenu");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setMenu = open => {
    toggle.setAttribute("aria-expanded", open);
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));

  // --- Revelado al hacer scroll ---
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es, o) => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); o.unobserve(e.target); }
      }), { threshold: 0.12 })
    : null;
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
    io ? io.observe(el) : el.classList.add("is-in");
  });

  // --- Lightbox ---
  const lb = $("#lightbox"), lbImg = $("img", lb);
  $$(".grid__item").forEach(b => b.addEventListener("click", () => {
    lbImg.src = b.dataset.full; lb.hidden = false; document.body.style.overflow = "hidden";
  }));
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", e => { if (e.key === "Escape") { closeLb(); setMenu(false); } });
})();
