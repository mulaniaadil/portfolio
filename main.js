(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTodo = (href) => !href || href === "#";

  /* ---------------- ICONS ---------------- */
  const P = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    chart: '<path d="M3 20h18M6 16l4-5 4 3 5-7"/>',
    brush: '<path d="M14.5 4.5 19.5 9.5 10 19H5v-5z"/><path d="m12 7 5 5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    book: '<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM8 7h8"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'
  };
  const icon = (k, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[k] || ""}</svg>`;
  const platIcon = { Substack: "pen", Medium: "book", LinkedIn: "linkedin" };

  /* ---------------- WELCOME ---------------- */
  function renderHero() {
    $("#eyebrow").textContent = PROFILE.eyebrow;
    const [first, ...rest] = PROFILE.name.split(" ");
    let i = 0;
    const word = (w, cls) => `<span class="${cls}">${[...w].map((c) => `<span class="ch" style="animation-delay:${(i++) * 45}ms">${esc(c)}</span>`).join("")}</span>`;
    $("#name").innerHTML = word(first, "first") + " " + word(rest.join(" "), "last");
    $("#resumeBtn").href = PROFILE.resume;
    $("#stats").innerHTML = STATS.map((s) =>
      `<div class="stat"><b data-n="${s.n}" data-p="${esc(s.prefix || "")}" data-s="${esc(s.suffix || "")}">${esc((s.prefix || "") + "0" + (s.suffix || ""))}</b><span>${esc(s.label)}</span></div>`
    ).join("");
    typer(PROFILE.taglines);
  }

  function typer(lines) {
    const el = $("#tagline");
    if (reduced) { el.textContent = lines[0]; return; }
    let li = 0, ci = 0, del = false;
    (function tick() {
      const full = lines[li];
      if (!del) {
        el.textContent = full.slice(0, ++ci);
        if (ci === full.length) { del = true; return setTimeout(tick, 2600); }
        setTimeout(tick, 34 + Math.random() * 40);
      } else {
        ci -= 2; el.textContent = full.slice(0, Math.max(ci, 0));
        if (ci <= 0) { del = false; ci = 0; li = (li + 1) % lines.length; return setTimeout(tick, 350); }
        setTimeout(tick, 18);
      }
    })();
  }

  function countUp(el) {
    const n = +el.dataset.n, p = el.dataset.p, s = el.dataset.s;
    if (reduced) { el.textContent = p + n + s; return; }
    const t0 = performance.now(), dur = 1300;
    (function f(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = p + Math.round(n * e).toLocaleString("en-IN") + s;
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ---------------- ABOUT ---------------- */
  function renderAbout() {
    $("#aboutHeading").textContent = ABOUT.heading;
    $("#aboutParas").innerHTML = ABOUT.paras.map((p) => `<p>${esc(p)}</p>`).join("");
    $("#aboutQuote").textContent = "“" + ABOUT.quote + "”";
    $("#traits").innerHTML = ABOUT.traits.map((t) => `<div class="trait">${icon(t.icon)}<div><b>${esc(t.t)}</b><span>${esc(t.s)}</span></div></div>`).join("");
    $("#edu").textContent = ABOUT.education;
  }

  /* ---------------- PROJECTS ---------------- */
  function mesh(seed) {
    let x = seed * 9301 + 49297;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    const pts = Array.from({ length: 16 }, () => [rnd() * 500, rnd() * 220]);
    let lines = "";
    pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => {
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d < 120) lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-opacity="${((1 - d / 120) * 0.6).toFixed(2)}"/>`;
    }));
    const dots = pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="1.8"/>`).join("");
    return `<svg class="mesh" viewBox="0 0 500 220" preserveAspectRatio="xMidYMid slice" style="stroke:var(--accent);fill:#fff">${lines}${dots}</svg>`;
  }
  function linksHtml(item, withOpen) {
    const open = withOpen && item.study ? `<button class="open" data-open="${item.id}">Read case study →</button>` : "";
    const ext = (item.links || []).map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
    return open || ext ? `<div class="links">${open}${ext}</div>` : "";
  }
  function renderProjects() {
    const feat = PROJECTS.filter((p) => p.featured);
    const rest = PROJECTS.filter((p) => !p.featured);
    $("#featured").innerHTML = feat.map((p, i) => `
      <article class="feat reveal" ${p.study ? `data-open="${p.id}" tabindex="0"` : ""}>
        <div class="feat-visual">${mesh(i * 13 + 5)}
          <span class="badge-f">Featured</span>
          <div class="big">${esc(p.headline)}</div>
        </div>
        <div class="feat-body">
          <span class="kind">${esc(p.kind)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.blurb)}</p>
          <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          ${linksHtml(p, true)}
        </div>
      </article>`).join("");
    $("#grid").innerHTML = rest.map((p) => `
      <article class="card reveal">
        <div class="top"><span class="metric">${esc(p.headline)}</span><span class="when">${esc(p.when)}</span></div>
        <h3>${esc(p.title)}</h3>
        <span class="k">${esc(p.kind)}</span>
        <p>${esc(p.blurb)}</p>
        <div class="tags">${p.tags.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        ${linksHtml(p, true)}
      </article>`).join("");
    $$(".card").forEach((card) => card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }));
  }

  /* ---------------- TEARDOWNS ---------------- */
  function renderTeardowns() {
    $("#teardownList").innerHTML = TEARDOWNS.map((t) => `
      <article class="td reveal" ${t.study ? `data-open="${t.id}" tabindex="0"` : ""}>
        <div class="td-head"><span class="kind">${esc(t.kind)}</span><span class="when">${esc(t.when)}</span></div>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.blurb)}</p>
        <div class="facts">${t.facts.map((f) => `<div><b>${esc(f.v)}</b><span>${esc(f.l)}</span></div>`).join("")}</div>
        <div class="tags">${t.covers.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
        ${linksHtml(t, true)}
      </article>`).join("") +
      `<div class="td-soon reveal"><span class="kind">Up next</span><b>More teardowns in progress</b><p>I'm writing up the next few. Check back soon.</p></div>`;
  }

  /* ---------------- INTERNSHIPS / EXPERIENCE / COMPETITIONS ---------------- */
  function renderTimeline() {
    $("#timeline").innerHTML = INTERNSHIPS.map((x) => `
      <li class="tl reveal">
        <div class="when">${esc(x.when)}</div>
        <div><h3>${esc(x.org)}<small>${esc(x.role)}</small></h3>
        <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
      </li>`).join("");
  }
  function renderExperiences() {
    $("#lead").innerHTML = EXPERIENCES.map((l) => `
      <article class="lcard reveal">
        <span class="when">${esc(l.when)}</span>
        <div class="big">${esc(l.headline)}</div>
        <h3>${esc(l.org)}</h3><div class="role">${esc(l.role)}</div>
        <p>${esc(l.text)}</p>
      </article>`).join("");
  }
  function renderComps() {
    $("#comps").innerHTML = COMPETITIONS.map((c) => `
      <article class="comp t${c.tier} reveal">
        ${icon("trophy", "trophy")}
        <span class="rank">${c.tier === 1 ? "★ " : ""}${esc(c.rank)}</span>
        <h3>${esc(c.title)}</h3>
        <div class="org">${esc(c.org)}</div>
        <p>${esc(c.text)}</p>
      </article>`).join("");
  }

  /* ---------------- SKILLS ---------------- */
  function renderSkills() {
    $("#skillGrid").innerHTML = SKILLS.map((g) => `
      <div class="sgroup reveal"><h4>${icon(g.icon)}${esc(g.group)}</h4>
      <div>${g.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");
    $("#certs").innerHTML = CERTS.map((c) => `<li>${esc(c)}</li>`).join("");
  }

  /* ---------------- BEYOND ---------------- */
  function renderBeyond() {
    $("#writing").innerHTML = WRITING.map((w) => {
      const todo = isTodo(w.href);
      return `<a class="wcard reveal ${todo ? "todo" : ""}" href="${todo ? "#beyond" : esc(w.href)}" ${todo ? "" : 'target="_blank" rel="noopener"'}>
        <span class="plat">${icon(platIcon[w.platform] || "pen")}${esc(w.platform)}</span>
        <h4>${esc(w.title)}</h4>
        <p>${esc(w.blurb)}</p>
        <span class="go">${todo ? "Coming soon" : "Read →"}</span>
      </a>`;
    }).join("");

    const imgs = ART.images.length
      ? ART.images.map((im) => `<a href="${isTodo(ART.href) ? "#beyond" : esc(ART.href)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.alt || "Painting")}" loading="lazy" /></a>`).join("")
      : Array.from({ length: 6 }, (_, i) => `<div class="ph">artwork ${i + 1}</div>`).join("");
    $("#art").innerHTML = `
      <div class="art-intro reveal">
        <h4>${icon("brush")}On canvas</h4>
        <p>${esc(ART.note)}</p>
        <a class="btn btn-ghost" href="${isTodo(ART.href) ? "#beyond" : esc(ART.href)}" ${isTodo(ART.href) ? "" : 'target="_blank" rel="noopener"'}>${icon("instagram", "ig")} ${esc(ART.handle)} ↗</a>
      </div>
      <div class="gallery reveal">${imgs}</div>`;
  }

  /* ---------------- CONNECT ---------------- */
  function renderConnect() {
    $("#emailText").textContent = PROFILE.email;
    $("#socials").innerHTML =
      `<a href="mailto:${esc(PROFILE.email)}">${icon("mail")}Email</a>` +
      SOCIALS.map((s) => {
        const todo = isTodo(s.href);
        return `<a class="${todo ? "todo" : ""}" href="${todo ? "#connect" : esc(s.href)}" ${todo ? 'title="Link coming soon"' : 'target="_blank" rel="noopener"'}>${icon(s.icon)}${esc(s.label)}</a>`;
      }).join("");

    $("#copyEmail").addEventListener("click", async () => {
      const tag = $("#copyTag");
      try { await navigator.clipboard.writeText(PROFILE.email); tag.textContent = "copied ✓"; }
      catch { location.href = "mailto:" + PROFILE.email; }
      setTimeout(() => (tag.textContent = "copy"), 1800);
    });

    const form = $("#contactForm"), status = $("#formStatus"), btn = $("#sendBtn");
    const setStatus = (msg, cls = "") => { status.textContent = msg; status.className = "form-status " + cls; };
    $$("input, textarea", form).forEach((f) => f.addEventListener("input", () => { f.classList.remove("bad"); if (status.classList.contains("err")) setStatus(""); }));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (data.get("_gotcha")) return;
      const F = form.elements, name = F.name.value.trim(), email = F.email.value.trim(), msg = F.message.value.trim();
      let bad = null;
      if (!name) bad = F.name;
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad = F.email;
      else if (msg.length < 5) bad = F.message;
      if (bad) {
        bad.classList.add("bad"); bad.focus();
        return setStatus(bad === F.email ? "Enter a valid email so I can reply." : bad === F.name ? "Add your name first." : "Write a short message first.", "err");
      }

      // Not connected to Formspree yet → fall back to the visitor's email app
      if (!PROFILE.formspreeId || PROFILE.formspreeId === "YOUR_FORM_ID") {
        const subject = encodeURIComponent(`${data.get("topic")} — from ${name}`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
        location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
        return setStatus("Opening your email app…");
      }

      btn.disabled = true; setStatus("Sending…");
      try {
        const res = await fetch(`https://formspree.io/f/${PROFILE.formspreeId}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
        form.reset();
        setStatus("Thanks! Your message reached me. I'll reply soon.", "ok");
      } catch {
        setStatus(`Couldn't send right now. Email me at ${PROFILE.email}.`, "err");
      } finally { btn.disabled = false; }
    });
  }

  /* ---------------- MODAL ---------------- */
  const all = Object.fromEntries([...PROJECTS, ...TEARDOWNS].map((p) => [p.id, p]));
  const modal = $("#modal");
  function openStudy(id) {
    const p = all[id];
    if (!p || !p.study) return;
    const secs = Object.entries(p.study).map(([h, v]) => `<div class="m-sec"><h4>${esc(h)}</h4><div>${
      Array.isArray(v) ? `<ul>${v.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(v)}</p>`}</div></div>`).join("");
    const hero = p.headline ? `<div class="m-hero"><b>${esc(p.headline)}</b></div>` : "";
    $("#mBody").innerHTML = `<span class="kind">${esc(p.kind)} · ${esc(p.when)}</span>
      <h2 id="mTitle">${esc(p.title)}</h2>${hero}
      <p class="lede">${esc(p.blurb)}</p>
      <div class="tags">${(p.tags || p.covers || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      ${secs}${linksHtml(p, false)}`;
    modal.showModal(); modal.scrollTop = 0;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const t = e.target.closest("[data-open]");
    if (t) openStudy(t.dataset.open);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-open]")) openStudy(e.target.dataset.open); });
  $("#mClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------------- SCROLL: reveal, active section, progress ---------------- */
  function setupScroll() {
    const sections = $$("main > section[id]");
    $("#dots").innerHTML = sections.map((s) => `<a href="#${s.id}" aria-label="${esc(s.dataset.label)}"><span>${esc(s.dataset.label)}</span></a>`).join("");

    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("b[data-n]", en.target).forEach(countUp);
      io.unobserve(en.target);
    }), { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
    const stats = $("#stats"); stats.classList.add("reveal", "in");
    new IntersectionObserver((es, o) => es.forEach((en) => { if (en.isIntersecting) { $$("b[data-n]", stats).forEach(countUp); o.disconnect(); } })).observe(stats);

    const onScroll = () => {
      const y = scrollY + innerHeight * 0.35;
      let cur = sections[0].id;
      sections.forEach((s) => { if (s.offsetTop <= y) cur = s.id; });
      $$("#dots a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
      $$("#navLinks a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
      const max = document.documentElement.scrollHeight - innerHeight;
      $("#progress").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- CONSTELLATION SKY ---------------- */
  (() => {
    const c = $("#sky"), ctx = c.getContext("2d");
    let W, H, pts = [];
    const mouse = { x: -9999, y: -9999 };
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "61,139,255";
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(100, (W * H) / 15000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, r: Math.random() * 1.3 + 0.4 }));
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.strokeStyle = `rgba(140,140,140,${(1 - d / 130) * 0.2})`; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) { ctx.strokeStyle = `rgba(${accent},${(1 - dm / 170) * 0.55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = dm < 170 ? `rgba(${accent},.95)` : "rgba(170,170,170,.7)";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduced) requestAnimationFrame(frame);
    }
    addEventListener("resize", size);
    addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    size(); frame();
  })();

  /* ---------------- INIT ---------------- */
  renderHero(); renderAbout(); renderProjects(); renderTeardowns(); renderTimeline();
  renderExperiences(); renderComps(); renderSkills(); renderBeyond(); renderConnect();
  setupScroll();
})();
