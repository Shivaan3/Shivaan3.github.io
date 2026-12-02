(function () {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STATUS = {
    "in-progress": { label: "IN PROGRESS", cls: "st-progress" },
    shipped: { label: "SHIPPED", cls: "st-shipped" },
    prototype: { label: "R&D", cls: "st-proto" },
  };

  /* ---------- simple bindings ---------- */
  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = D[el.dataset.bind] || "";
  });
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = Pixel.icon(el.dataset.icon);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- resume button ---------- */
  const resumeBtn = $("#resumeBtn");
  resumeBtn.href = D.links.resume;
  // Hide the button if the PDF hasn't been added yet.
  fetch(D.links.resume, { method: "HEAD" })
    .then((r) => { if (!r.ok) resumeBtn.hidden = true; })
    .catch(() => { resumeBtn.hidden = true; });

  /* ---------- view mode ---------- */
  const root = document.documentElement;
  const toggle = $("#modeToggle");
  const syncToggle = () => toggle.setAttribute("aria-pressed", String(root.dataset.mode === "plain"));
  syncToggle();
  toggle.addEventListener("click", () => {
    const plain = root.dataset.mode !== "plain";
    if (plain) root.dataset.mode = "plain";
    else delete root.dataset.mode;
    try { localStorage.setItem("lab-mode", plain ? "plain" : "lab"); } catch (e) {}
    syncToggle();
  });

  /* ---------- boot line ---------- */
  const bootMsg = `> LAB ONLINE · ${D.location.toUpperCase()}`;
  const bootEl = $("#bootText");
  if (reduceMotion) bootEl.textContent = bootMsg;
  else {
    let i = 0;
    const tick = () => {
      bootEl.textContent = bootMsg.slice(0, ++i);
      if (i < bootMsg.length) setTimeout(tick, 28);
    };
    setTimeout(tick, 250);
  }

  /* ---------- robot ---------- */
  $("#robotMount").innerHTML = Pixel.robot();
  const robotBtn = $("#robotBtn");
  const bubble = $("#bubble");
  const lines = [
    "Hi! I'm the lab assistant. Shivaan's somewhere around here building something.",
    "Current task: teaching a card-game AI to guess what's in your hand.",
    "This whole site is plain HTML, CSS and JS. No frameworks. I'm very proud.",
    "Fun fact: the projects marked IN PROGRESS are actually in progress.",
    "Former FIRST Robotics head captain built this lab. I'm the lab's robot. Coincidence? No.",
    "Shivaan wrote his college essay about being like Yoda. Teach and mentor, he loves to.",
    "Click me again. I have more of these.",
    "Looking for an engineer? The Contact bay is at the bottom.",
  ];
  let li = 0;
  const say = (t) => { bubble.textContent = t; bubble.classList.remove("pop"); void bubble.offsetWidth; bubble.classList.add("pop"); };
  say(lines[0]);
  robotBtn.addEventListener("click", () => {
    li = (li + 1) % lines.length;
    say(lines[li]);
    robotBtn.classList.remove("wave");
    void robotBtn.offsetWidth;
    robotBtn.classList.add("wave");
  });

  /* ---------- now building ---------- */
  // "ongoing" first, then highest percentage down; anything without progress goes last.
  const rank = (p) => (p === "ongoing" ? Infinity : typeof p === "number" ? p : -1);
  $("#nowList").innerHTML = [...D.nowBuilding]
    .sort((a, b) => rank(b.progress) - rank(a.progress))
    .map((n) => `
      <li class="now-item">
        <span class="led led-amber" aria-hidden="true"></span>
        <div class="now-text">
          <strong>${esc(n.label)}</strong>
          <span>${esc(n.detail)}</span>
        </div>
        ${bar(n.progress, n.label)}
      </li>`)
    .join("");

  function bar(progress, label) {
    if (typeof progress === "number") {
      return `<div class="meter"><div class="bar" role="progressbar" aria-label="${esc(label)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}">
        <span style="width:${progress}%"></span></div><em aria-hidden="true">${progress}%</em></div>`;
    }
    if (progress === "ongoing") {
      return `<div class="meter"><div class="bar bar-indet" role="img" aria-label="${esc(label)}: ongoing"><span></span></div><em aria-hidden="true">ongoing</em></div>`;
    }
    return `<div class="meter"><div class="bar bar-indet" aria-hidden="true"><span></span></div><em aria-hidden="true"></em></div>`;
  }

  /* ---------- stats ---------- */
  $("#stats").innerHTML = D.stats
    .map((s) => `<li class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`)
    .join("");

  /* ---------- projects ---------- */
  const areas = ["All", "In progress", ...new Set(D.projects.flatMap((p) => p.area))];
  const filtersEl = $("#filters");
  filtersEl.innerHTML = areas
    .map((a, i) => `<button type="button" class="chip-btn" aria-pressed="${i === 0}" data-filter="${esc(a)}">${esc(a)}</button>`)
    .join("");

  const projectsEl = $("#projects");
  const order = { "in-progress": 0, shipped: 1, prototype: 2 };
  const sorted = [...D.projects].sort((a, b) => order[a.status] - order[b.status]);

  function renderProjects(filter) {
    const list = sorted.filter((p) =>
      filter === "All" ? true : filter === "In progress" ? p.status === "in-progress" : p.area.includes(filter)
    );
    projectsEl.innerHTML = list
      .map((p) => {
        const st = STATUS[p.status] || STATUS.shipped;
        return `
        <li class="card ${st.cls}">
          <div class="card-top">
            <span class="tag ${st.cls}">${p.status === "in-progress" ? '<span class="led led-amber" aria-hidden="true"></span>' : ""}${st.label}</span>
            ${p.updated ? `<span class="updated">updated ${esc(p.updated)}</span>` : ""}
          </div>
          <h3 class="card-title">${esc(p.name)}</h3>
          <p class="card-sum">${esc(p.summary)}</p>
          <ul class="stack" aria-label="Tech used">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          ${p.status === "in-progress" ? bar(p.progress, p.name) : ""}
          <button type="button" class="card-open" data-id="${esc(p.id)}">Open spec sheet <span aria-hidden="true">→</span><span class="sr-only">: ${esc(p.name)}</span></button>
        </li>`;
      })
      .join("");
    $("#filterStatus").textContent = `Showing ${list.length} project${list.length === 1 ? "" : "s"}.`;
  }
  renderProjects("All");

  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-filter]");
    if (!b) return;
    filtersEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderProjects(b.dataset.filter);
  });

  /* ---------- spec sheet dialog ---------- */
  const dlg = $("#spec");
  let lastFocus = null;
  // The whole card opens the spec sheet. The button inside stays for keyboard users.
  projectsEl.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    if (!e.target.closest(".card-open") && String(window.getSelection())) return; // let people select text
    openSpec(card.querySelector(".card-open"));
  });

  function openSpec(b) {
    const p = D.projects.find((x) => x.id === b.dataset.id);
    const st = STATUS[p.status] || STATUS.shipped;
    $("#specBody").innerHTML = `
      <span class="tag ${st.cls}">${p.status === "in-progress" ? '<span class="led led-amber" aria-hidden="true"></span>' : ""}${st.label}</span>
      <h2 id="spec-title" class="spec-title">${esc(p.name)}</h2>
      <p class="spec-sum">${esc(p.summary)}</p>
      <ul class="spec-list">${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      ${p.next ? `<p class="spec-next"><strong>Up next:</strong> ${esc(p.next)}</p>` : ""}
      <ul class="stack" aria-label="Tech used">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      ${p.link ? `<a class="btn btn-primary" href="${esc(p.link)}" target="_blank" rel="noopener">View code</a>` : ""}`;
    lastFocus = b;
    dlg.showModal();
    $("#specClose").focus();
  }
  $("#specClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { if (lastFocus) lastFocus.focus(); });

  /* ---------- experience ---------- */
  $("#log").innerHTML = D.experience
    .map((x) => `
      <li class="log-entry${x.current ? " is-current" : ""}">
        <div class="log-meta">
          <span class="log-dates">${esc(x.dates)}</span>
          ${x.current ? '<span class="live"><span class="led led-green" aria-hidden="true"></span>Current</span>' : ""}
        </div>
        <div class="log-card panel">
          <h3 class="log-role">${esc(x.role)}</h3>
          <p class="log-org">${esc(x.org)} <span class="muted">· ${esc(x.location)}</span></p>
          <ul class="log-points lab-only">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          <ul class="log-points plain-only">${(x.brief || x.points).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          <ul class="stack lab-only" aria-label="Tech used">${x.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <p class="log-tech plain-only">${x.stack.map(esc).join(" · ")}</p>
        </div>
      </li>`)
    .join("");

  const e = D.education;
  $("#edu").innerHTML = `
    <h3 id="edu-title" class="side-title">Education</h3>
    <p class="side-strong">${esc(e.school)}</p>
    <p>${esc(e.degree)} · ${esc(e.dates)}</p>
    <p class="muted">${esc(e.gpa)}</p>
    <ul class="stack small" aria-label="Coursework">${e.coursework.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;

  $("#lead").innerHTML = `
    <h3 id="lead-title" class="side-title">Leadership</h3>
    ${D.leadership
      .map((l) => `
      <div class="lead-item">
        <div><p class="side-strong">${esc(l.title)}</p><p class="muted">${esc(l.dates)}</p><p>${esc(l.note)}</p></div>
      </div>`)
      .join("")}`;

  $("#skills").innerHTML = Object.entries(D.skills)
    .map(([k, v]) => `
      <div class="drawer panel">
        <h4 class="drawer-title"><span class="drawer-handle deco" aria-hidden="true"></span>${esc(k)}</h4>
        <ul class="stack">${v.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>`)
    .join("");

  /* ---------- about ---------- */
  const bd = D.badge;
  $("#badge").innerHTML = `
    <div class="badge-pic">
      <div class="badge-frame" id="badgeFrame">
        <span class="badge-px">${Pixel.avatar("Pixel-art portrait of Shivaan")}</span>
        <img class="badge-photo" src="${esc(bd.photo)}" alt="Photo of Shivaan Sharma" width="640" height="640" loading="lazy" />
      </div>
      <button type="button" class="badge-flip deco" id="badgeFlip" aria-pressed="false">Show real photo</button>
    </div>
    <div class="badge-info">
      <p class="badge-strip deco" aria-hidden="true">SHIVAAN.LAB · ACCESS ID</p>
      <h3 class="badge-title">${esc(bd.title)}</h3>
      <dl class="badge-lines">
        ${bd.lines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
      </dl>
      <div class="barcode deco" aria-hidden="true"></div>
    </div>`;
  const flip = $("#badgeFlip");
  flip.addEventListener("click", () => {
    const on = $("#badgeFrame").classList.toggle("show-photo");
    flip.setAttribute("aria-pressed", String(on));
    flip.textContent = on ? "Back to pixels" : "Show real photo";
  });

  const mt = D.mentor;
  $("#mentor").innerHTML = `
    <div class="mentor-head">
      <span class="slot-icon">${Pixel.icon("cap")}</span>
      <div>
        <h3 id="mentor-title" class="slot-title">${esc(mt.title)}</h3>
        <p class="mentor-fact">${esc(mt.fact)}</p>
      </div>
    </div>
    <ul class="mentor-log">
      ${mt.log.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join("")}
    </ul>`;

  $("#interests").innerHTML = D.interests
    .map((i) => `
      <li class="slot panel">
        <span class="slot-icon">${Pixel.icon(i.icon)}</span>
        <h3 class="slot-title">${esc(i.title)}</h3>
        <p>${esc(i.text)}</p>
        ${i.stat && i.stat.icon ? `<p class="slot-stat has-icon">${Pixel.icon(i.stat.icon, "stat-icon")}<span>${esc(i.stat.value)}</span></p>` : ""}
        ${i.stat && !i.stat.icon ? `<p class="slot-stat"><strong>${esc(i.stat.value)}</strong> ${esc(i.stat.label)}</p>` : ""}
        ${i.specs ? `<dl class="specs">${i.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      </li>`)
    .join("");

  const w = D.watchlist;
  $("#watchlist").innerHTML = `
    <div class="watch-head">
      <span class="slot-icon">${Pixel.icon("tv")}</span>
      <h3 id="watch-title" class="slot-title">${esc(w.title)}</h3>
    </div>
    <div class="watch-groups">
      <div>
        <p class="watch-label">Top anime</p>
        <ol class="watch-list">
          ${w.anime.map((p, i) => `<li><span class="rank">#${i + 1}</span>${esc(p)}</li>`).join("")}
          ${w.openSlotText ? `<li class="open-slot"><span class="rank">#${w.anime.length + 1}</span>${esc(w.openSlotText)}<span class="cursor" aria-hidden="true">_</span></li>` : ""}
        </ol>
      </div>
      <div>
        <p class="watch-label">Most rewatched</p>
        <div class="rewatch">
          <span class="rewatch-icon">${Pixel.icon("crown")}</span>
          <div><strong>${esc(w.rewatch.name)}</strong><span>${esc(w.rewatch.count)} ${esc(w.rewatch.note)}</span></div>
          <span class="rewatch-count" aria-hidden="true">${esc(w.rewatch.count)}</span>
        </div>
      </div>
    </div>`;

  // Resume view: interests as a plain list, no commentary.
  const plainList = [
    ...D.interests.map((i) => i.title),
    `Anime (${w.anime.join(", ")})`,
    w.rewatch.name,
  ];
  $("#plainInterests").innerHTML = plainList.map((t) => `<li>${esc(t)}</li>`).join("");

  /* ---------- contact terminal ---------- */
  const L = D.links;
  $("#heroLinks").innerHTML = [
    esc(D.location),
    `<a href="mailto:${esc(L.email)}">${esc(L.email)}</a>`,
    `<a href="${esc(L.github)}" target="_blank" rel="noopener">GitHub</a>`,
    `<a href="${esc(L.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
  ].join('<span aria-hidden="true"> · </span>');
  $("#terminal").innerHTML = `
    <p><span class="prompt">$</span> ping shivaan</p>
    <p class="ok">Connection established. Replies usually within a day.</p>
    <ul class="term-links">
      <li><span class="key">email</span><a href="mailto:${esc(L.email)}">${esc(L.email)}</a>
        <button type="button" class="copy" id="copyEmail">copy</button></li>
      <li><span class="key">github</span><a href="${esc(L.github)}" target="_blank" rel="noopener">${esc(L.github.replace("https://", ""))}</a></li>
      <li><span class="key">linkedin</span><a href="${esc(L.linkedin)}" target="_blank" rel="noopener">${esc(L.linkedin.replace("https://", ""))}</a></li>
    </ul>
    <p><span class="prompt">$</span> <span class="cursor">_</span></p>`;
  $("#copyEmail").addEventListener("click", async (ev) => {
    const btn = ev.currentTarget;
    try {
      await navigator.clipboard.writeText(L.email);
      btn.textContent = "copied!";
    } catch {
      btn.textContent = "select & copy";
    }
    setTimeout(() => (btn.textContent = "copy"), 1800);
  });

  /* ---------- konami easter egg ---------- */
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  window.addEventListener("keydown", (ev) => {
    pos = ev.key === code[pos] ? pos + 1 : ev.key === code[0] ? 1 : 0;
    if (pos === code.length) {
      pos = 0;
      party();
    }
  });
  function party() {
    say("CHEAT CODE ACCEPTED. Initiating victory dance.");
    robotBtn.classList.add("dance");
    setTimeout(() => robotBtn.classList.remove("dance"), 2400);
    if (reduceMotion) return;
    const colors = ["#ffd23f", "#3ee8ff", "#ff5d8f", "#4ade80"];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement("span");
      p.className = "confetti";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.6 + "s";
      p.style.animationDuration = 1.6 + Math.random() * 1.4 + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 3800);
    }
  }
})();
