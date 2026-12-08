(() => {
  "use strict";
  const D = window.PORTFOLIO, P = D.profile, UI = window.I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Langue ---------- */
  const LANGS = [
    { code: "fr", label: "FR", name: "Français",
      flag: '<svg viewBox="0 0 3 2" preserveAspectRatio="none"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce1126"/></svg>' },
    { code: "en", label: "EN", name: "English",
      flag: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="ukT"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#ukT)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>' },
    { code: "mg", label: "MG", name: "Malagasy",
      flag: '<svg viewBox="0 0 3 2" preserveAspectRatio="none"><rect width="1" height="2" fill="#fff"/><rect x="1" width="2" height="1" fill="#fc3d32"/><rect x="1" y="1" width="2" height="1" fill="#007e3a"/></svg>' }
  ];
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* indisponible */ } }
  };
  let lang = (() => {
    const saved = store.get("lang");
    if (UI[saved]) return saved;
    const nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    return UI[nav] ? nav : "fr";
  })();
  // t() : valeur de data.js (texte simple ou { fr, en, mg }) ; u() : texte d'interface
  const t = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.fr ?? "") : (v ?? "");
  const u = (k, vars = {}) => (UI[lang][k] ?? UI.fr[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? "");
  const key = v => (v && typeof v === "object") ? (v.fr ?? "") : (v ?? "");

  const ICONS = {
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
    cloud: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.3 12 3.5 3.5 0 0 0 6 19h11.5z"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5 9 21M12 14.5l3 6.5"/>',
    facebook: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H7v3.5h2V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/>',
    sigma: '<path d="M18 5H6l6 7-6 7h12"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'
  };
  const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.globe}</svg>`;
  const lv = l => l ? `<i class="lv" data-l="${+l}"><b></b><b></b><b></b></i>` : "";
  const tag = v => `<span class="tag">${esc(t(v))}</span>`;
  const fullName = `${P.firstName} ${P.lastName}`;

  /* ---------- Éléments fixes (indépendants de la langue) ---------- */
  $("#year").textContent = new Date().getFullYear();
  const photo = P.photo ? `<img src="${esc(P.photo)}" alt="${esc(fullName)}">` : esc(P.initials);
  $("#idMark").innerHTML = photo;
  $("#portrait").innerHTML = photo;
  if (P.photo) { $("#idMark").classList.add("has-photo"); $("#portrait").classList.add("has-photo"); }
  if (window.KORA_LOGO) $("#koraLogo").innerHTML = window.KORA_LOGO.replace('role="img"', 'role="img" focusable="false"');
  const mail = $("#mailLink");
  mail.href = `mailto:${P.email}`; mail.textContent = P.email;
  const cvBtn = $("#cvBtn");
  if (P.cv) { cvBtn.href = P.cv; cvBtn.setAttribute("download", ""); }
  else cvBtn.addEventListener("click", e => { e.preventDefault(); window.print(); });
  if (!D.skills.some(c => c.items.some(s => s.level))) $(".legend").remove();
  if (!D.stack.length) { $("#stack").remove(); $(".sub").remove(); }
  if (!D.certifications.length) { $(".certs").remove(); $(".edu").classList.add("edu--single"); }

  const langBox = $("#lang");
  langBox.innerHTML = LANGS.map(l =>
    `<button type="button" class="lang__btn" data-lang="${l.code}" lang="${l.code}" title="${l.name}" aria-label="${l.name}"><span class="flag" aria-hidden="true">${l.flag}</span><span class="lang__code">${l.label}</span></button>`).join("");

  /* ---------- Rendu dépendant de la langue ---------- */
  const tabs = $("#skillTabs"), panel = $("#skillPanel");
  const grid = $("#projectGrid"), filters = $("#projectFilters");
  let skillIndex = 0;

  const renderSkills = () => {
    const items = [...D.skills[skillIndex].items].sort((a, b) => (b.level || 0) - (a.level || 0));
    panel.innerHTML = items.map((s, k) =>
      `<div class="skill" style="--i:${k}"><span>${esc(t(s.name))}</span>${s.level ? `<em>${esc(u("lv." + s.level))}${lv(s.level)}</em>` : ""}</div>`).join("");
    panel.setAttribute("aria-labelledby", `tab-${skillIndex}`);
  };
  const renderTabs = () => {
    tabs.innerHTML = D.skills.map((c, i) =>
      `<button class="tab" role="tab" id="tab-${i}" aria-selected="${i === skillIndex}" tabindex="${i === skillIndex ? 0 : -1}" data-i="${i}">${esc(t(c.category))}</button>`).join("");
    renderSkills();
  };

  const render = () => {
    const html = document.documentElement;
    html.lang = lang;
    $$("[data-i18n]").forEach(el => { el.textContent = u(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(el => { el.innerHTML = u(el.dataset.i18nHtml); });
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", u(el.dataset.i18nAria)));
    const binds = { ...P, fullName };
    $$("[data-bind]").forEach(el => { el.textContent = t(binds[el.dataset.bind]); });
    $$(".lang__btn", langBox).forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("#menuBtn").setAttribute("aria-label", u(document.body.classList.contains("menu-open") ? "menu.close" : "menu.open"));

    const socials = P.socials.map(s =>
      `<a href="${esc(s.url)}" aria-label="${esc(t(s.name))}" title="${esc(t(s.name))}" ${s.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${icon(s.icon)}</a>`).join("");
    $("#sideSocials").innerHTML = socials;
    $("#contactSocials").innerHTML = socials;

    // Accueil — carte KORA COMPANY
    const C = D.company, FB = D.facebook || {};
    if (C) {
      $("#koraRole").textContent = t(C.role);
      $("#koraText").textContent = t(C.text);
      $("#koraSince").textContent = u("kora.since", { year: C.since });
    }
    const link = $("#koraLink");
    if (FB.page?.url) link.href = FB.page.url; else link.remove();
    $("#fbLinks").innerHTML = [FB.profile, FB.page].filter(x => x?.url)
      .map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)} ↗</a>`).join("");

    // Accueil
    $("#figures").innerHTML = D.stats.map(s =>
      `<div class="st"><dt>${esc(t(s.label))}</dt><dd><b data-count="${+s.value}">${+s.value}</b><span>${esc(s.suffix)}</span></dd></div>`).join("");
    $("#homeLinks").innerHTML = [["experience", "q1"], ["competences", "q2"], ["projets", "q3"]].map(([h, q]) =>
      `<a class="qlink st" href="#${h}"><span><small>${esc(u(q + ".s"))}</small><strong>${esc(u(q + ".t"))}</strong></span>${icon("arrow")}</a>`).join("");

    // Profil
    $("#aboutText").innerHTML = [P.summary, ...P.about].map(p => `<p class="st">${esc(t(p))}</p>`).join("");
    const facts = [
      ["k.location", esc(t(P.location))],
      ["k.availability", esc(t(P.availability))],
      ["k.languages", D.languages.map(l => `${esc(t(l.name))} <small>${esc(t(l.level))}</small>`).join("")],
      ["k.email", `<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`],
      ["k.phone", `<a href="tel:${esc(P.phone.replace(/\s/g, ""))}">${esc(P.phone)}</a>`]
    ];
    $("#facts").innerHTML = facts.map(([k, v]) => `<div><dt>${esc(u(k))}</dt><dd>${v}</dd></div>`).join("");

    // Expertises
    $("#expertiseGrid").innerHTML = D.expertise.map(e =>
      `<article class="card st"><div class="card__icon">${icon(e.icon)}</div><h3>${esc(t(e.title))}</h3><p>${esc(t(e.text))}</p></article>`).join("");

    // Compétences
    renderTabs();
    if ($("#stack")) $("#stack").innerHTML = D.stack.some(x => x && x.items)
      ? D.stack.map(g => `<div class="stack__group"><h4>${esc(t(g.group))}</h4><div class="stack__tags">${g.items.map(tag).join("")}</div></div>`).join("")
      : D.stack.map(tag).join("");

    // Expérience & formation
    $("#expTimeline").innerHTML = D.experience.map(x => `
      <li class="tl st">
        <p class="tl__period">${esc(t(x.period))}</p>
        <div>
          <h3>${esc(t(x.role))}</h3>
          <p class="tl__meta">${esc(t(x.company))} · ${esc(t(x.location))}</p>
          <ul>${x.bullets.map(b => `<li>${esc(t(b))}</li>`).join("")}</ul>
          <div class="tags">${x.tags.map(tag).join("")}</div>
        </div>
      </li>`).join("");
    $("#eduTimeline").innerHTML = D.education.map(x => `
      <li class="tl st">
        <p class="tl__period">${esc(t(x.period))}</p>
        <div>
          <h3>${esc(t(x.degree))}</h3>
          <p class="tl__meta">${esc(t(x.school))} · ${esc(t(x.location))}</p>
          <p class="det">${esc(t(x.details))}</p>
        </div>
      </li>`).join("");
    if ($("#certList")) $("#certList").innerHTML = D.certifications.map(c =>
      `<li><div><strong>${esc(t(c.name))}</strong><small>${esc(t(c.issuer))}</small></div><span class="y">${esc(c.year)}</span></li>`).join("");

    // Projets
    grid.innerHTML = D.projects.map(p => {
      const link = p.link && p.link !== "#", repo = p.repo && p.repo !== "#";
      return `
      <article class="card st${p.featured ? " featured" : ""}" data-cat="${esc(key(p.category))}">
        <div class="project__top"><span>${esc(t(p.category))}</span><span>${esc(t(p.year))}</span></div>
        <h3>${esc(t(p.title))}</h3><p>${esc(t(p.text))}</p>
        <div class="tags">${p.tags.map(tag).join("")}</div>
        ${link || repo ? `<div class="project__links">
          ${link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(u("proj.view"))}</a>` : ""}
          ${repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(u("proj.code"))}</a>` : ""}
        </div>` : ""}
      </article>`;
    }).join("");
    const cats = [];
    D.projects.forEach(p => { if (p.category && !cats.some(c => key(c) === key(p.category))) cats.push(p.category); });
    filters.innerHTML = [`<button class="filter" type="button" aria-pressed="true" data-cat="*">${esc(u("filter.all"))}</button>`,
      ...cats.map(c => `<button class="filter" type="button" aria-pressed="false" data-cat="${esc(key(c))}">${esc(t(c))}</button>`)].join("");

    // Formulaire : messages d'erreur visibles
    $$(".field.invalid", form).forEach(f => { const el = $("input,textarea,select", f); if (el) check(el); });
    setStatus("");

    // Navigation
    if (current) {
      footNav(current.id);
      document.title = `${u("nav." + current.id)} — ${fullName}`;
    }
  };

  /* ---------- Compétences : interactions ---------- */
  const selectTab = b => {
    skillIndex = +b.dataset.i;
    $$(".tab", tabs).forEach(x => { const on = x === b; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
    renderSkills();
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: b.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
  };
  tabs.addEventListener("click", e => { const b = e.target.closest(".tab"); if (b) selectTab(b); });
  tabs.addEventListener("keydown", e => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const all = $$(".tab", tabs), cur = all.indexOf(document.activeElement);
    const nxt = all[(cur + keys[e.key] + all.length) % all.length];
    nxt.focus(); selectTab(nxt);
  });

  /* ---------- Projets : filtres ---------- */
  filters.addEventListener("click", e => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter", filters).forEach(f => f.setAttribute("aria-pressed", f === b));
    let k = 0;
    $$(".card", grid).forEach(c => {
      const show = b.dataset.cat === "*" || c.dataset.cat === b.dataset.cat;
      c.classList.toggle("hide", !show);
      if (show && !reduce) { c.style.setProperty("--i", k++); c.style.animation = "none"; void c.offsetWidth; c.style.animation = "rise .55s var(--ease) both calc(var(--i) * 50ms)"; }
    });
  });

  /* ---------- Formulaire ---------- */
  const form = $("#contactForm"), status = $("#formStatus"), sendBtn = $("#sendBtn"), msg = $("#f-msg");
  function check(el) {
    const f = el.closest(".field"); if (!f) return true;
    const ok = el.checkValidity();
    f.classList.toggle("invalid", !ok);
    $(".err", f).textContent = ok ? "" : u(UI.fr["err." + el.name] ? "err." + el.name : "err.generic");
    return ok;
  }
  function setStatus(text, cls = "") { status.textContent = text; status.className = "form__status " + cls; }
  form.addEventListener("blur", e => { if (e.target.matches("input,textarea,select") && e.target.value) check(e.target); }, true);
  form.addEventListener("input", e => { if (e.target.closest(".field.invalid")) check(e.target); });
  form.addEventListener("change", e => { if (e.target.tagName === "SELECT") check(e.target); });
  msg.addEventListener("input", () => { $("#msgCount").textContent = `${msg.value.length} / 2000`; });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const fields = $$("input[required],textarea[required],select[required]", form);
    const bad = fields.filter(el => !check(el));
    if (bad.length) { bad[0].focus(); setStatus(u("f.fix"), "ko"); return; }
    if (form._gotcha.value) return;
    const data = Object.fromEntries(new FormData(form));
    delete data._gotcha;
    data.type = $("#f-type").selectedOptions[0]?.textContent || data.type;

    const label = $(".btn__label", sendBtn);
    sendBtn.classList.add("loading"); label.textContent = u("f.sending"); setStatus("");
    try {
      if (P.formEndpoint) {
        const r = await fetch(P.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        form.reset(); $("#msgCount").textContent = "0 / 2000";
        setStatus(u("f.ok"), "ok");
      } else {
        const body = `${data.message}\n\n—\n${data.name}${data.company ? " · " + data.company : ""}\n${data.email}`;
        location.href = `mailto:${P.email}?subject=${encodeURIComponent(`[${data.type}] ${u("f.subject")} — ${data.name}`)}&body=${encodeURIComponent(body)}`;
        setStatus(u("f.mailto", { email: P.email }), "ok");
      }
    } catch {
      setStatus(u("f.fail", { email: P.email }), "ko");
    } finally {
      sendBtn.classList.remove("loading"); label.textContent = u("f.send");
    }
  });

  $("#copyMail").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(P.email); b.textContent = u("copied"); }
    catch { b.textContent = u("copyfail"); }
    setTimeout(() => { b.textContent = u("copy"); }, 1800);
  });

  /* ---------- Navigation par vues ---------- */
  const views = $$(".view"), ids = views.map(v => v.id);
  const nav = $("#nav"), navLinks = $$("a", nav), ind = $("#navInd");
  navLinks.forEach((a, i) => a.style.setProperty("--i", i));
  const content = $("#content");
  let current = null;

  const moveIndicator = () => {
    const a = navLinks.find(l => l.classList.contains("active"));
    if (!a || !a.offsetParent) return;
    ind.style.height = a.offsetHeight + "px";
    ind.style.transform = `translateY(${a.offsetTop}px)`;
  };

  const countUp = view => $$("[data-count]", view).forEach(el => {
    const end = +el.dataset.count;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1300;
    const step = now => { const p = Math.min((now - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  let booting = !!$("#boot"), pendingView = null;
  const play = view => {
    if (booting) { pendingView = view; return; }
    $$(".st", view).forEach((el, i) => el.style.setProperty("--i", Math.min(i, 14)));
    view.classList.remove("play"); void view.offsetWidth; view.classList.add("play");
    if (view.id === "accueil") {
      countUp(view);
      const k = $("#koraLogo");
      k.classList.remove("kora-run"); void k.offsetWidth; k.classList.add("kora-run");
    }
  };

  function footNav(id) {
    const i = ids.indexOf(id), prev = views[i - 1], next = views[i + 1];
    const pl = $("#prevLink"), nl = $("#nextLink");
    pl.textContent = prev ? `← ${u("nav." + prev.id)}` : ""; pl.href = prev ? `#${prev.id}` : "#";
    nl.textContent = next ? `${u("nav." + next.id)} →` : ""; nl.href = next ? `#${next.id}` : "#";
  }

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    $("#menuBtn").setAttribute("aria-expanded", false);
    $("#menuBtn").setAttribute("aria-label", u("menu.open"));
  };

  const show = (id, focus) => {
    if (!ids.includes(id)) id = ids[0];
    if (current && current.id === id) return;
    const next = $("#" + id);
    const enter = () => {
      views.forEach(v => v.classList.remove("active", "leaving", "play"));
      next.classList.add("active");
      play(next);
      scrollTo(0, 0);
      if (focus) ($("h2", next) || content).focus({ preventScroll: true });
    };
    if (current && !reduce) { current.classList.add("leaving"); setTimeout(enter, 170); }
    else enter();
    current = next;
    navLinks.forEach(a => { const on = a.dataset.view === id; a.classList.toggle("active", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    moveIndicator();
    footNav(id);
    document.title = `${u("nav." + id)} — ${fullName}`;
    closeMenu();
  };

  const route = focus => show(location.hash.slice(1), focus);
  addEventListener("hashchange", () => route(true));
  addEventListener("resize", moveIndicator);
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === location.hash) closeMenu();
  });

  /* ---------- Changement de langue ---------- */
  const setLang = code => {
    if (code === lang || !UI[code]) return;
    lang = code;
    store.set("lang", code);
    const swap = () => {
      render();
      content.classList.remove("switching");
      if (current) play(current);
      requestAnimationFrame(moveIndicator);
    };
    if (reduce) swap();
    else { content.classList.add("switching"); setTimeout(swap, 180); }
  };
  langBox.addEventListener("click", e => { const b = e.target.closest(".lang__btn"); if (b) setLang(b.dataset.lang); });

  /* ---------- Démarrage ---------- */
  render();

  /* ---------- Écran de démarrage (installation) ---------- */
  const boot = $("#boot");
  if (boot) {
    const bar = $("#bootBar"), pct = $("#bootPct"), step = $("#bootStep");
    $("#bootMeta").textContent = u("boot.meta");
    $("#bootSkip").textContent = u("boot.skip");
    $("#loaderLogo").classList.add("kora-run");
    const total = reduce ? 700 : 3400, t0 = performance.now();
    let loaded = document.readyState === "complete", finished = false;
    addEventListener("load", () => { loaded = true; });
    const set = v => {
      bar.style.width = v + "%"; pct.textContent = v + "%";
      step.textContent = u(v < 30 ? "boot.s1" : v < 65 ? "boot.s2" : v < 100 ? "boot.s3" : "boot.s4") + (v >= 100 ? " ✓" : "");
    };
    const finish = () => {
      if (finished) return; finished = true;
      set(100);
      setTimeout(() => {
        boot.classList.add("done");
        document.body.classList.remove("is-loading");
        setTimeout(() => {
          booting = false;
          if (pendingView) play(pendingView);
          moveIndicator();
        }, reduce ? 0 : 380);
        setTimeout(() => boot.remove(), reduce ? 50 : 1100);
      }, reduce ? 150 : 550);
    };
    // Progression « installateur » : par paliers, avec de courtes pauses
    const curve = p => {
      const steps = [[0, 0], [.18, 22], [.3, 31], [.48, 58], [.6, 66], [.82, 91], [1, 100]];
      for (let i = 1; i < steps.length; i++) {
        const [x1, y1] = steps[i], [x0, y0] = steps[i - 1];
        if (p <= x1) { const k = (p - x0) / (x1 - x0); return y0 + (y1 - y0) * (1 - Math.pow(1 - k, 2)); }
      }
      return 100;
    };
    const tick = now => {
      if (finished) return;
      let v = Math.round(curve(Math.min((now - t0) / total, 1)));
      if (!loaded) v = Math.min(v, 94);
      set(v);
      if (v >= 100) finish(); else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    $("#bootSkip").addEventListener("click", finish);
    addEventListener("keydown", e => { if (e.key === "Escape" && !finished) finish(); });
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  route(false);
  addEventListener("load", () => scrollTo(0, 0));
  document.fonts?.ready.then(moveIndicator);

  /* ---------- Menu mobile ---------- */
  $("#menuBtn").addEventListener("click", e => {
    const open = document.body.classList.toggle("menu-open");
    e.currentTarget.setAttribute("aria-expanded", open);
    e.currentTarget.setAttribute("aria-label", u(open ? "menu.close" : "menu.open"));
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) closeMenu(); });

  /* ---------- Impression ---------- */
  const printSkills = document.createElement("div");
  printSkills.className = "print-only";
  $(".skills").after(printSkills);
  addEventListener("beforeprint", () => {
    printSkills.innerHTML = D.skills.map(c => `<p><strong>${esc(t(c.category))} :</strong> ${c.items.map(s => esc(t(s.name))).join(", ")}</p>`).join("");
    $$(".st,.skill").forEach(el => el.style.animation = "none");
  });
  addEventListener("afterprint", () => $$(".st,.skill").forEach(el => el.style.animation = ""));
})();
