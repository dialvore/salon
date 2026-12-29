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
  $$("[data-map]").forEach(a => (a.href = S.mapa || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${S.direccion}, ${S.ciudad}`)));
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

  // --- Video de presentación ---
  const film = $("#film");
  if (film) {
    const play = $("#filmPlay"), snd = $("#filmSound");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = () => {
      play.classList.toggle("is-hidden", !film.paused);
      snd.hidden = film.paused;
    };
    film.addEventListener("play", sync); film.addEventListener("pause", sync);
    const toggle = () => (film.paused ? film.play().catch(() => {}) : film.pause());
    play.addEventListener("click", () => { film.muted = false; snd.setAttribute("aria-pressed", "true"); toggle(); });
    film.addEventListener("click", toggle);
    snd.addEventListener("click", () => {
      film.muted = !film.muted;
      snd.setAttribute("aria-pressed", String(!film.muted));
      snd.setAttribute("aria-label", film.muted ? "Activar sonido" : "Silenciar");
    });
    // Reproduce en silencio al entrar en pantalla y pausa al salir
    if (!calm && "IntersectionObserver" in window) {
      let manual = false;
      film.addEventListener("pause", () => { if (document.visibilityState === "visible" && film.dataset.auto !== "1") manual = true; });
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !manual) { film.dataset.auto = "0"; film.play().catch(() => {}); }
        else if (!e.isIntersecting && !film.paused) { film.dataset.auto = "1"; film.pause(); }
      }, { threshold: 0.5 }).observe(film);
    }
  }

  // --- Lightbox ---
  const lb = $("#lightbox"), lbImg = $("img", lb);
  $$(".grid__item, .facility").forEach(b => b.addEventListener("click", () => {
    lbImg.src = b.dataset.full; lb.hidden = false; document.body.style.overflow = "hidden";
  }));
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", e => { if (e.key === "Escape") { closeLb(); setMenu(false); } });
})();
