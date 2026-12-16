// Shared behaviour for round 2 (D, E, F). Needs projects.js + common.js first.

// ---- Theme (white on every new visit; a switch to dark lasts until the tab is closed) ----
function getTheme() { try { return sessionStorage.getItem("jp-theme") || "light"; } catch { return "light"; } }
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { sessionStorage.setItem("jp-theme", t); } catch {}
  const b = document.getElementById("theme-btn");
  if (b) { b.textContent = t === "dark" ? "☀" : "☾"; b.title = t === "dark" ? "Switch to light" : "Switch to dark"; }
}
setTheme(getTheme());

function buildHeader2(el) {
  buildHeader(el);
  el.querySelector(".site-nav").insertAdjacentHTML("beforeend",
    `<button class="theme-btn" id="theme-btn" aria-label="Toggle dark / light"></button>`);
  document.getElementById("theme-btn").onclick = () => setTheme(getTheme() === "dark" ? "light" : "dark");
  setTheme(getTheme());
}

// ---- Role tags ----
function rolesTag(p) { return p.roles ? `<div class="roles">${p.roles.map(r => `<span>${r}</span>`).join("")}</div>` : ""; }

// ---- Tile builder ----
function tileEl(p, cls = "") {
  const a = document.createElement("a");
  a.className = `tile ${cls}`;
  a.href = linkFor(p);
  const m = p.media ? mediaTag(p.media) : `<div class="ph">${p.client || ""} photo<br>goes here</div>`;
  a.innerHTML = m + rolesTag(p) + `<span class="name">${p.title}</span>`;
  return a;
}

// ---- Smooth hover: hovered tile scales up, the rest fade back ----
function hoverDim(group, onEnter) {
  group.classList.add("dim-group");
  group.querySelectorAll(".tile").forEach(t => {
    t.addEventListener("mouseenter", () => {
      // grow inward at the edges so tiles don't slide under the header or off-screen
      const r = t.getBoundingClientRect(), g = group.getBoundingClientRect();
      const ox = r.left - g.left < 20 ? "0%" : g.right - r.right < 20 ? "100%" : "50%";
      const oy = r.top - g.top < 20 ? "0%" : "50%";
      t.style.transformOrigin = `${ox} ${oy}`;
      group.querySelectorAll(".tile.hot").forEach(x => x.classList.remove("hot"));
      t.classList.add("hot"); group.classList.add("hovering");
      onEnter && onEnter(t);
    });
    t.addEventListener("mouseleave", () => { t.classList.remove("hot"); group.classList.remove("hovering"); });
  });
}

// ---- Stage: showreel by default, hovered featured project swaps in smoothly ----
const REEL_ITEM = { ...SHOWREEL, title: "Jamal Peace", client: "Showreel", desc: "2D + 3D motion design, editing and illustration." };

function setupStage(stage, hoverArea, onClick) {
  stage.innerHTML = `
    <div class="layer on">${mediaTag(SHOWREEL.media)}</div><div class="layer"></div>
    <span class="play">▶ Play reel</span>
    <div class="info"><div class="kicker"></div><h2></h2><p></p><div class="roles"></div></div>`;
  const layers = stage.querySelectorAll(".layer");
  const [kick, h2, p, rl] = [stage.querySelector(".kicker"), stage.querySelector("h2"), stage.querySelector("p"), stage.querySelector(".roles")];
  let front = 0, current = SHOWREEL.media, backTimer, textTimer;

  function text(item) {
    stage.classList.add("swapping");
    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      kick.textContent = item.client; h2.textContent = item.title; p.textContent = item.desc || ""; rl.innerHTML = rolesTag(item).replace(/^<div class="roles">|<\/div>$/g, "");
      stage.classList.remove("swapping");
    }, 220);
  }
  function show(item) {
    clearTimeout(backTimer);
    stage.current = item;
    if (item.media === current) return;
    current = item.media;
    const back = layers[1 - front];
    back.innerHTML = mediaTag(item.media);
    back.classList.add("on"); layers[front].classList.remove("on");
    front = 1 - front;
    stage.querySelector(".play").textContent = item === REEL_ITEM ? "▶ Play reel" : "Open project →";
    text(item);
  }
  kick.textContent = REEL_ITEM.client; h2.textContent = REEL_ITEM.title; p.textContent = REEL_ITEM.desc;
  stage.current = REEL_ITEM;
  stage.addEventListener("click", () => onClick && onClick(stage.current));
  hoverArea.addEventListener("mouseleave", () => { backTimer = setTimeout(() => show(REEL_ITEM), 600); });
  return show;
}

// ---- "All work" grid under the landing screen ----
function buildAllWork(el) {
  el.innerHTML = `<div class="section-head"><h3>All work</h3><span>${PROJECTS.length} projects</span></div><div class="work-grid"></div>`;
  const grid = el.querySelector(".work-grid");
  PROJECTS.forEach(p => grid.appendChild(tileEl(p, p.shape)));
  hoverDim(grid);
}

const FEATURED = PROJECTS.filter(p => p.featured);


// ---- Leaving for a project page: everything shuffles away, the clicked tile grows, then the page changes ----
function leaveTo(url, fromEl) {
  const rnd = (a) => (Math.random() * 2 - 1) * a;
  document.querySelectorAll(".tile, .stage, #mobile a, .section-head").forEach(t => {
    if (t === fromEl) return;
    t.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${rnd(90)}px, ${rnd(90)}px) rotate(${rnd(10)}deg) scale(.8)`, opacity: 0 }],
      { duration: 420, delay: Math.random() * 160, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" });
  });
  if (fromEl) fromEl.animate([{ transform: "none", opacity: 1 }, { transform: "scale(1.15)", opacity: 0 }], { duration: 480, delay: 120, easing: "ease-in", fill: "forwards" });
  setTimeout(() => location.href = url, 560);
}
// Coming back with the browser's Back button: undo the shuffle
addEventListener("pageshow", e => { if (e.persisted) document.querySelectorAll(".tile, .stage, #mobile a, .section-head").forEach(t => t.getAnimations().forEach(a => a.cancel())); });

// ---- Project view: click a tile -> the collage shuffles away and the project reveals.
// Prev / Next flip through projects; Close shuffles the collage back into a new order.
function setupDetail(grid, items, sel = ".tile") {
  const d = document.createElement("div");
  d.className = "detail";
  d.innerHTML = `<div class="d-media"></div>
    <div class="d-text"><div class="kicker"></div><h2></h2><div class="roles"></div><p></p>
      <div><div class="d-nav"><button data-a="prev">← Prev</button><button data-a="next">Next →</button><button data-a="close">✕ Close</button></div><div class="d-count"></div></div></div>`;
  document.body.appendChild(d);
  const media = d.querySelector(".d-media");
  let idx = -1, busy = false;
  const tiles = () => [...grid.querySelectorAll(sel)].filter(t => t.offsetParent);
  const rnd = (a) => (Math.random() * 2 - 1) * a;
  // The real film: Vimeo player if there is one, else the local file with sound + controls, else the loop/photo.
  const vimeoId = (it) => ((it.vimeo || "").match(/vimeo\.com\/(\d+)/) || [])[1];
  const fill = (it) => vimeoId(it)
    ? `<iframe src="https://player.vimeo.com/video/${vimeoId(it)}?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="border:0;width:100%;height:100%;background:#000"></iframe>`
    : it.full ? `<video src="${it.full}" controls autoplay playsinline style="background:#000"></video>`
    : it.media ? mediaTag(it.media) : `<div class="tile" style="position:absolute;inset:0"><div class="ph">${it.client} photo<br>goes here</div></div>`;

  function setText(it) {
    d.querySelector(".kicker").textContent = it.client || "";
    d.querySelector("h2").textContent = it.title;
    d.querySelector(".roles").innerHTML = (it.roles || []).map(r => `<span>${r}</span>`).join("");
    d.querySelector("p").textContent = it.desc || "";
    d.querySelector(".d-count").textContent = `${idx + 1} / ${items.length}`;
  }

  function open(i, fromTile) {
    if (busy) return; busy = true; idx = i;
    grid.classList.remove("hovering"); fromTile.classList.remove("hot");
    // 1. everything else shuffles away
    tiles().forEach(t => {
      if (t === fromTile) return;
      t.animate([{ transform: "none", opacity: 1 },
        { transform: `translate(${rnd(90)}px, ${rnd(90)}px) rotate(${rnd(10)}deg) scale(.8)`, opacity: 0 }],
        { duration: 450, delay: Math.random() * 180, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" });
    });
    // 2. the clicked tile flies into the big frame
    d.classList.add("on"); document.body.classList.add("detail-open"); setText(items[i]);
    const from = fromTile.getBoundingClientRect(), to = media.getBoundingClientRect();
    media.innerHTML = fill(items[i]);
    media.animate([
      { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, transformOrigin: "0 0", borderRadius: "8px" },
      { transform: "none", transformOrigin: "0 0" }], { duration: 650, delay: 150, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    fromTile.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, delay: 150, fill: "forwards" });
    // 3. text reveals
    setTimeout(() => { d.classList.add("reveal"); busy = false; }, 650);
  }

  function go(step) {
    if (busy) return; busy = true;
    idx = (idx + step + items.length) % items.length;
    d.classList.remove("reveal");
    const dir = step > 0 ? 1 : -1;
    // current card slides off with a tilt, next one deals in from the other side
    media.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-dir * 60}px) rotate(${-dir * 4}deg) scale(.92)`, opacity: 0 }],
      { duration: 280, easing: "ease-in" }).onfinish = () => {
      media.innerHTML = fill(items[idx]); setText(items[idx]);
      media.animate([{ transform: `translateX(${dir * 60}px) rotate(${dir * 4}deg) scale(.92)`, opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
      setTimeout(() => { d.classList.add("reveal"); busy = false; }, 120);
    };
  }

  function close() {
    if (busy) return; busy = true;
    d.classList.remove("reveal");
    media.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: 300, fill: "forwards" }).onfinish = () => {
      d.classList.remove("on"); document.body.classList.remove("detail-open"); media.getAnimations().forEach(a => a.cancel()); media.innerHTML = "";
      // collage comes back in a new, shuffled order
      const ts = tiles();
      ts.forEach(t => t.getAnimations().forEach(a => a.cancel()));
      ts.filter(t => t.parentNode.classList.contains("work-grid")).sort(() => Math.random() - .5).forEach(t => t.parentNode.appendChild(t));
      ts.forEach(t => t.animate([
        { transform: `translate(${rnd(90)}px, ${rnd(90)}px) rotate(${rnd(10)}deg) scale(.8)`, opacity: 0 },
        { transform: "none", opacity: 1 }], { duration: 600, delay: Math.random() * 250, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
      setTimeout(() => busy = false, 700);
    };
  }

  d.addEventListener("click", e => { const a = e.target.closest("button")?.dataset.a; if (a === "prev") go(-1); if (a === "next") go(1); if (a === "close") close(); });
  addEventListener("keydown", e => { if (!d.classList.contains("on")) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  return { open };
}
