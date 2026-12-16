// Builds the header, mobile layout and option switcher for every page.
function buildHeader(el) {
  el.innerHTML = `
    <a class="brand" href="index.html">
      <span class="logo-mark" role="img" aria-label="JP logo"></span>
      <div><div class="name">${SITE.name}</div><div class="tag">${SITE.tagline}</div></div>
    </a>
    <nav class="site-nav">
      ${[["Work","index.html"],["Art","art.html"],["Contact","contact.html"]].filter(([n]) => n !== "Art" || SITE.showArt !== false).map(([n,h]) =>
        `<a class="${location.pathname.endsWith(h) || (n==="Work" && /\/$|index\.html$|project\.html$/.test(location.pathname)) ? "on" : ""}" href="${h}">${n}</a>`).join("")}
    </nav>`;
}

function buildMobile(el) {
  el.innerHTML = `
    <a class="m-reel" href="project.html?id=showreel">${mediaTag(SHOWREEL.media)}<span class="label">▶ Showreel</span></a>
    <div class="m-collage">
      ${PROJECTS.map(p => `<a class="${p.shape}" href="${linkFor(p)}">${mediaTag(p.media)}<span>${p.title}</span></a>`).join("")}
    </div>`;
}

function buildSwitcher(current) {
  // The option bar is only for comparing designs: add ?options to a page's address to see it.
  if (!/[?&]options/.test(location.search)) return;
  const round1 = [["v1-mosaic.html", "A"], ["v2-stage.html", "B"], ["v3-wall.html", "C"]];
  const round2 = [["index.html", "D · Frame"], ["art.html", "Art page"], ["JP_Website_Layout_v1/", "Saved v1"]];
  const link = ([href, label]) => `<a href="${href}" class="${href === current ? "on" : ""}">${label}</a>`;
  const s = document.createElement("div");
  s.className = "switcher";
  s.innerHTML = round2.map(link).join("") + `<i style="width:1px;background:rgba(255,255,255,.25);margin:4px 4px"></i>` + round1.map(link).join("");
  document.body.appendChild(s);
}

// Swaps media into the main "stage" with a crossfade. Used by options A and B.
function makeStage(stageEl, titleEl, clientEl) {
  let layers = [...stageEl.querySelectorAll(".layer")];
  let front = 0, currentSrc = SHOWREEL.media;
  return function show(item) {
    if (item.media === currentSrc) return;
    currentSrc = item.media;
    const back = layers[1 - front];
    back.innerHTML = mediaTag(item.media);
    back.classList.add("on");
    layers[front].classList.remove("on");
    front = 1 - front;
    if (titleEl) titleEl.textContent = item.title;
    if (clientEl) clientEl.textContent = item.desc || item.client || "";
    stageEl.dataset.href = linkFor(item);
  };
}
