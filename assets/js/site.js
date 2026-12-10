var T = document.documentElement.lang === "en" ? { menu: "Menu", close: "Close" } : { menu: "Menü", close: "Schließen" };
// Kleine Helfer: mobiles Menü, Rand der Navigation beim Scrollen, Einblenden, Bild-Vergrößerung.
(function () {
  var nav = document.querySelector(".nav");
  var btn = document.querySelector(".menu-btn");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? T.close : T.menu;
    });
    nav.querySelectorAll("ul a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = T.menu; });
    });
  }
  window.addEventListener("scroll", function () { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  // Galerie: Klick öffnet das Bild groß (Esc oder Klick schließt)
  var links = document.querySelectorAll(".gallery a");
  if (links.length && window.HTMLDialogElement) {
    var dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.innerHTML = '<button type="button">' + T.close + ' ✕</button><img alt=""><p></p>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector("img"), cap = dlg.querySelector("p");
    links.forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var inner = a.querySelector("img");
        img.src = a.getAttribute("href");
        img.alt = inner ? inner.alt : "";
        cap.textContent = inner ? inner.alt : "";
        dlg.showModal();
      });
    });
    dlg.addEventListener("click", function () { dlg.close(); });
  }
})();

// ------------------------------------------------------------------
// Bewegung mit GSAP (lokal in assets/js/vendor). Läuft nur, wenn keine
// reduzierte Bewegung eingestellt ist. Ein Auftakt beim Laden, dann
// ruhige Tiefe bei den Projekt-Screenshots beim Scrollen.
// ------------------------------------------------------------------
(function () {
  var root = document.documentElement;
  if (!window.gsap || !root.classList.contains("anim")) { root.classList.remove("anim"); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  function intro() {
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    var h1 = document.querySelector(".hero h1, .sample-hero h1");
    if (h1) {
      gsap.set(h1, { opacity: 1 });
      var split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "line" });
      tl.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0);
    }
    var pill = document.querySelector(".hero .pill");
    if (pill) tl.from(pill, { autoAlpha: 0, y: 12, duration: 0.6 }, 0);
    var rest = document.querySelectorAll(".hero .lead, .hero .actions, .hero .quick");
    if (rest.length) tl.from(rest, { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.1 }, 0.45);
    var img = document.querySelector(".portrait img");
    if (img) {
      tl.fromTo(img, { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0% round 28px)", scale: 1.08 },
                     { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, duration: 1.3, ease: "expo.out" }, 0.15);
    }
    var blob = document.querySelector(".portrait .blob");
    if (blob) tl.from(blob, { autoAlpha: 0, scale: 0.92, duration: 1, transformOrigin: "30% 30%" }, 0.5);
    var fl = document.querySelector(".portrait .float");
    if (fl) tl.from(fl, { autoAlpha: 0, x: -24, duration: 0.8 }, 0.95);
    root.classList.remove("anim");
  }

  function projects() {
    // Ganze Screenshots zeigen, nichts hineinzoomen. Effekte starten, sobald die Karte
    // unten ins Bild kommt, und sind fertig, wenn sie die Mitte erreicht.
    gsap.utils.toArray(".case").forEach(function (c, i) {
      var frame = c.querySelector(".browser");
      var phone = c.querySelector(".phone");
      if (frame) gsap.from(frame, {
        y: 48, autoAlpha: 0.35, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: c, start: "top 95%", toggleActions: "play none none none", refreshPriority: -i }
      });
      if (phone) gsap.fromTo(phone, { y: 56 }, {
        y: 0, ease: "none",
        scrollTrigger: { trigger: c, start: "top 95%", end: "center 55%", scrub: 0.6, refreshPriority: -i }
      });
    });
    // Galerie auf Projektseiten: gruppiert und früh eingeblendet
    if (document.querySelector(".gallery a")) {
      gsap.set(".gallery a", { autoAlpha: 0, y: 24 });
      ScrollTrigger.batch(".gallery a", {
        start: "top 96%",
        once: true,
        onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power2.out", overwrite: true }); }
      });
    }
    // Bilder laden später als die Schrift: danach Positionen neu berechnen (GSAP-Empfehlung)
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    document.querySelectorAll("img").forEach(function (im) {
      if (!im.complete) im.addEventListener("load", function () { ScrollTrigger.refresh(); }, { once: true });
    });
  }

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
    intro();
    projects();
  });
})();
