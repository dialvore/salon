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

  // --- Video de presentación (con música al dar play) ---
  const film = $("#film");
  if (film) {
    const play = $("#filmPlay"), audio = $("#filmAudio");
    let autoPaused = false, inView = false, fade;
    const startMusic = () => {
      if (!audio) return;
      clearInterval(fade);
      audio.volume = 0;
      audio.play().then(() => {
        fade = setInterval(() => {            // entrada suave del volumen
          audio.volume = Math.min(1, audio.volume + 0.04);   // el nivel real va en el propio mp3
          if (audio.volume >= 1) clearInterval(fade);
        }, 100);
      }).catch(() => {});
    };
    film.addEventListener("play", () => { play.classList.add("is-hidden"); startMusic(); });
    film.addEventListener("pause", () => { play.classList.remove("is-hidden"); if (audio) { clearInterval(fade); audio.pause(); } });
    const toggle = () => { autoPaused = false; film.paused ? film.play().catch(() => {}) : film.pause(); };
    play.addEventListener("click", toggle);
    film.addEventListener("click", toggle);
    // Pausa al salir de pantalla o de la pestaña, y reanuda si no fue el usuario quien pausó
    const away = () => { if (!film.paused) { autoPaused = true; film.pause(); } };
    const back = () => { if (autoPaused && inView && document.visibilityState === "visible") { autoPaused = false; film.play().catch(() => {}); } };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? back() : away(); }, { threshold: 0.4 }).observe(film);
    }
    document.addEventListener("visibilitychange", () => (document.visibilityState === "hidden" ? away() : back()));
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
