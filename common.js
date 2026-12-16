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

// ---- Tab icon: the logo, cycling through the same colours as the header logo ----
(function () {
  const cols = ["#270961","#170f9e","#091bdf","#0e52cc","#1791a8","#15af6b","#0cbc2d","#37b90b","#7fab08","#b88c07","#d35e06","#e7331d","#dc1a6d","#c30aa3","#720982"];
  let link = document.querySelector('link[rel="icon"]');
  if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
    const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; };
    const draw = () => {
      const s = (Date.now() / 1000 % 15) / 15 * cols.length, i = Math.floor(s);
      x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, 64, 64); x.drawImage(img, 0, 0, 64, 64);
      x.globalCompositeOperation = "source-in"; x.fillStyle = mix(cols[i], cols[(i + 1) % cols.length], s - i); x.fillRect(0, 0, 64, 64);
      link.type = "image/png"; link.href = c.toDataURL("image/png");
    };
    draw(); setInterval(draw, 250);
  };
  img.src = "media/logo-lines.png";
})();
