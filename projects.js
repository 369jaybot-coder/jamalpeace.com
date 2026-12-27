// ------------------------------------------------------------
// All homepage content lives here. Edit titles, descriptions,
// Vimeo links and media files in this one list.
// shape: "wide" (16:9), "square", "tall" (9:16 / portrait)
// featured: true = shown around the showreel on the landing screen (as a wide tile)
// Descriptions come from your Vimeo text where it had some; the rest are short placeholders.
// Roles come from Vimeo credits where given, otherwise they are guesses: check them.
// Every project now has its own moving loop in media/ (cut from the Vimeo films).
//
// PROJECT PAGES (project.html?id=...): every project gets its own case-study page.
// The main film is embedded from "vimeo". Optional extras:
//   year: "2020",
//   credits: { "Skills used": "...", "Client": "...", "Produced": "..." },
//   blocks: [                                   <- shown under the film, in this order
//     shapes: "wide" (16:9, full width), "half" (3:2, two side by side), "square", "tall" (4:5)
//     { h: "A heading", text: ["Paragraph one", "Paragraph two"] },
//     { src: "media/case/xyz/photo.jpg", shape: "wide" | "square" | "tall", caption: "..." },
//     { src: "media/case/xyz/loop.gif", shape: "square" },      <- GIFs and .mp4 loops work too
//     { vimeo: "https://vimeo.com/123", caption: "Another film" },   (or youtube: "https://www.youtube.com/watch?v=...")
//   youtube: "..." on the project itself makes a YouTube film the main one; caption: "..." goes under it
//   ],
// "square" and "tall" items sit two side by side; "wide", text and videos take the full width.
// roles: what YOU did on the job. Shown as tags when you hover a tile.
// ------------------------------------------------------------

const SITE = {
  name: "Jamal Peace",
  tagline: "2D + 3D Motion Design, Editing, Illustration",
  logo: "media/logo.gif",
  vimeo: "https://vimeo.com/jamalpeace",
  linkedin: "https://www.linkedin.com/in/jamal-peace-7bb63637/",
  instagram: "https://www.instagram.com/jamal_peace/",
  email: "jamalpeaceldn@gmail.com",
  // true = project pages show dashed empty boxes where images could go. false = only real images (live setting).
  showEmptySlots: false,
  // Art page: false = hidden from the menu, and art.html sends visitors to the homepage.
  // You can still preview it at art.html?preview. Set to true once it has images.
  showArt: false,
};

const SHOWREEL = {
  title: "Showreel",
  client: "Client + personal work",
  media: "media/showreel-loop.mp4", // homepage loop (Contact and "full" still use showreel.mp4)
  // Note: this reel is currently set to Private on Vimeo, so it won't embed until it's made public or unlisted.
  vimeo: "https://vimeo.com/827241291",
  youtube: "https://www.youtube.com/watch?v=20CjRLK3CdU", // full HD reel with sound on the showreel page
  full: "media/showreel.mp4", // fallback if there's no YouTube link
};

const PROJECTS = [
  { id: "bt-business", featured: true, roles: ["Illustration", "Animation", "Motion Graphics", "UI Animation", "Figma"], title: "BT Business Figma Animations", client: "BT Business", year: "2025", shape: "wide",
    media: "media/bt-business.mp4", youtube: "https://www.youtube.com/watch?v=pa9T8y0iSEk",
    caption: "Analyse Charges: breaking a bill down into clear charts and reports.",
    desc: "\"How to\" films showing BT Business customers how to manage their billing online. I created the illustrations, then took design and website elements from the Figma files and animated them together into clear, step-by-step videos. Everything was made using Adobe, with no AI involved.",
    credits: {"Client": "BT Business", "Role": "Illustration and animation", "Tools": "Adobe, with design files from Figma"},
    blocks: [
      { h: "More from the series", text: ["Every film shares the same line-drawn world and BT colours, and moves between illustration and the real website so customers can follow each step on screen."] },
      { youtube: "https://www.youtube.com/watch?v=trdOVvXJT-I", caption: "Direct Debit: choosing accounts and setting up a payment." },
      { youtube: "https://www.youtube.com/watch?v=V8c96FofEVI", caption: "Change Address: updating the billing address on an account." },
      { youtube: "https://www.youtube.com/watch?v=Eo2qCqF2bL0", caption: "Go Paper Free: switching from paper bills to online." },
    ] },
  { id: "fred-perry", featured: true, roles: ["Editing", "Motion Graphics"], title: "Fred Perry — End of Year", client: "Fred Perry", shape: "square",
    media: "media/fred-perry.mp4", vimeo: "https://vimeo.com/827133912",
    desc: "Fred Perry's 2022 end-of-year film, rounding up the brand's biggest moments in one music-led edit. Part of a yearly series I've cut since 2020 (2021 and 2020 films on my Vimeo).",
    year: "2020–2022",
    credits: {"Client": "Fred Perry", "Full article": "https://www.fredperry.com/subculture/articles/2019-in-review"},
    blocks: [
      { h: "Every year since 2020", text: ["The 2022 film is above. Here are the two before it."] },
      { vimeo: "https://vimeo.com/827133696", caption: "Fred Perry 2021 — End Of Year" },
      { vimeo: "https://vimeo.com/504309833", caption: "Fred Perry 2020 — End Of Year" },
      { src: "media/case/fred-perry/fred-perry-1.mp4", shape: "tall" },
      { src: "media/case/fred-perry/fred-perry-5.mp4", shape: "tall" },
      { src: "media/case/fred-perry/fred-perry-3.mp4", shape: "half" },
      { src: "media/case/fred-perry/fred-perry-4.mp4", shape: "half" },
      { src: "media/case/fred-perry/fred-perry-2.mp4", shape: "wide" },
    ] },
  { id: "wiley", featured: true, roles: ["Creative Direction", "Editing", "Motion Graphics"], title: "Wiley — Autobiography Series", client: "Penguin Books", shape: "wide",
    media: "media/wiley.mp4", vimeo: "https://vimeo.com/383335551",
    desc: "A four-part series for Wiley's autobiography with Penguin Books — \"Wiley Is Wiley\", \"Grime Is Raw\", \"Bring Ins\" — ending in the THIS IS ESKIBOY short film.",
    year: "2017–2020",
    credits: {"Client": "Penguin Books", "Produced": "Josh Virasami", "Premiere": "GRM Daily"},
    blocks: [
      { src: "media/case/wiley/wiley-1.jpg", shape: "wide" },
      { src: "media/case/wiley/wiley-2.jpg", shape: "square" },
      { src: "media/case/wiley/wiley-3.jpg", shape: "square" },
      { h: "The series", text: ["Three short episodes led up to the THIS IS ESKIBOY short film."] },
      { vimeo: "https://vimeo.com/238301043", caption: "Part 1 — \"Wiley Is Wiley\"" },
      { vimeo: "https://vimeo.com/238306875", caption: "Part 2 — \"Grime Is Raw\"" },
      { vimeo: "https://vimeo.com/383333551", caption: "Part 3 — \"Bring Ins\"" },
      { src: "media/case/wiley/wiley-4.jpg", shape: "wide" },
    ] },
  { id: "ar-print", featured: true, roles: ["Creative Direction", "Illustration", "3D", "AR"], title: "Augmented Reality Print", client: "Personal", shape: "square",
    media: "media/ar-print.mp4", vimeo: "https://vimeo.com/382777098",
    desc: "My first print: a limited run that comes alive through augmented reality when you point your phone at it.",
    year: "2020",
    credits: { "Skills used": "Creative Direction, 3D Design, Animation, Compositing, Augmented Reality Design, Social Media Curation & Execution over 8 weeks", "Client": "Yours Truly", "Produced": "My Wallet", "Breakdown video": "https://www.instagram.com/jamal_peace/" },
    blocks: [
      { src: "media/case/ar-print/ar-1.jpg", shape: "square" },
      { src: "media/case/ar-print/ar-2.jpg", shape: "square" },
      { h: "Free Augmented Reality Print Giveaway", text: [
        "As this was my first ever print I decided to give 12 of the 30 prints away in a social media competition, thinking it would be a fun way to boost my creative output and also a cool way to give something back to my community.",
        "I asked people to share a video on their story, which I designed and provided, for their chance to win 1 of the 12 competition prints. Over 60 people entered.",
        "I then compiled the names into a small shiny box and hit the London streets asking the public to pick something out of a box, which was a little more than I bargained for!" ] },
      { src: "media/ar-print.mp4", shape: "wide", caption: "The print coming alive in AR" },
      { src: "media/case/ar-print/ar-3.jpg", shape: "half" },
      { src: "media/case/ar-print/ar-4.jpg", shape: "half" },
      { src: "media/case/ar-print/ar-5.jpg", shape: "half" },
      { src: "media/case/ar-print/ar-6.jpg", shape: "half" },
    ] },
  { id: "improv", featured: true, roles: ["Co-founder", "Creative Lead", "Management", "Strategy"], title: "Improv Art Party", client: "Improv Art Party", shape: "wide",
    media: "media/improv.mp4", vimeo: "https://vimeo.com/505210656",
    desc: "The launch film for the world's first Improv Art Party: over 25 mini-games, blindfolds, handcuffs, an electric shock buzzer, forfeits, dares, prizes and guest DJs.",
    credits: {"Client": "Us", "Produced": "Us"} },
  { id: "motorola", featured: true, roles: ["Art Direction", "Editing", "Motion Graphics"], title: "Motorola AX Series", client: "Motorola", shape: "square",
    media: "media/motorola.mp4", vimeo: "https://vimeo.com/321476932",
    desc: "A product film for Motorola's AX series, showing off Alexa built into the phones.",
    credits: {"Illustration": "Arthur Rambo", "Client": "Motorola", "Produced": "Glance Productions"} },
  { id: "dreamchasers", featured: true, roles: ["Illustration", "Motion Design"], title: "Dreamchasers — Intro", client: "Dreamchasers", shape: "wide",
    media: "media/dreamchasers.mp4", vimeo: "",
    desc: "A title sequence for an artist-focused series, built around a hand-drawn blackbook look." },
  { id: "graff-mates", featured: true, roles: ["Producing", "Editing", "Filming", "3D Design"], title: "Graff Mates", client: "Personal", shape: "square",
    media: "media/graff-mates.mp4", vimeo: "",
    desc: "A graffiti film with the crew, which I produced, filmed and edited, with 3D design throughout.",
    credits: {"Graffiti writers": "Crept, Tizer, Tek13, Jam, 2rise, Debug, Jets"},
    blocks: [
      { src: "media/case/graff-mates/graff-mates-1.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-2.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-3.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-4.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-5.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-6.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-7.mp4", shape: "tall" },
      { src: "media/case/graff-mates/graff-mates-8.mp4", shape: "tall" },
    ] },
  { id: "bbc-copyright", roles: ["Pre-Production", "Prop Making", "Set Design", "Illustration", "Filming", "Editing", "Compositing"], title: "BBC Copyright Series", client: "BBC", shape: "wide",
    media: "media/bbc-copyright.mp4", vimeo: "https://vimeo.com/128239204",
    desc: "A BBC series explaining copyright. I storyboarded and made the style frames, built the props and set, drew the illustrations, then filmed, edited and composited it.",
    credits: {"Client": "BBC", "Produced": "Light Creative"} },
  { id: "fp-socials", roles: ["Motion Design", "Edit"], title: "Fred Perry — Brand History", client: "Fred Perry", shape: "square",
    media: "media/fp-history.mp4", vimeo: "",
    desc: "A social animation telling the story of the Fred Perry brand." },
  { id: "fp-bjk", roles: ["Motion Design"], title: "Fred Perry x Billie Jean King", client: "Fred Perry", shape: "wide",
    media: "media/fp-bjk.mp4", vimeo: "",
    desc: "Social animation for Fred Perry's Billie Jean King collection." },
  { id: "fp-madrid", roles: ["Motion Design"], title: "Fred Perry — Madrid Projection", client: "Fred Perry", shape: "wide",
    media: "media/fp-madrid.mp4", vimeo: "",
    desc: "Projection content for Fred Perry in Madrid." },
  { id: "depop-1", roles: ["Editing", "Motion Graphics", "Design"], title: "Depop — Autumn Looks", client: "Depop", shape: "tall",
    media: "media/depop-1.mp4", vimeo: "",
    desc: "Vertical social spots for Depop's autumn campaign, mixing live action with playful motion.",
    credits: {"Client": "Depop"},
    blocks: [
      { src: "media/case/depop/depop-1.mp4", shape: "half" },
      { src: "media/case/depop/depop-2.mp4", shape: "half" },
    ] },
  { id: "depop-2", roles: ["Editing", "Motion Graphics", "Design"], title: "Depop — Singles Day", client: "Depop", shape: "tall",
    media: "media/depop-2.mp4", vimeo: "",
    desc: "Singles Day social content for Depop.",
    credits: {"Client": "Depop"},
    blocks: [
      { src: "media/case/depop/depop-3.mp4", shape: "half" },
      { src: "media/case/depop/depop-4.mp4", shape: "half" },
    ] },
  { id: "depop-3", roles: ["Editing", "Motion Graphics", "Design"], title: "Depop — Trippy Motion", client: "Depop", shape: "tall",
    media: "media/depop-3.mp4", vimeo: "",
    desc: "An experimental vertical spot for Depop with warped, looping motion.",
    credits: {"Client": "Depop"},
    blocks: [
      { src: "media/case/depop/depop-5.mp4", shape: "half" },
      { src: "media/case/depop/depop-6.mp4", shape: "half" },
    ] },
  { id: "camden-hells", roles: ["Editing", "Compositing"], title: "Camden Hells", client: "Camden Town Brewery", shape: "tall",
    media: "media/camden-hells.mp4", vimeo: "",
    desc: "Social animations for Camden Hells, built for mobile.",
    credits: {"Client": "Camden Hells", "Produced": "Forever Beta"},
    blocks: [
      { src: "media/case/camden-hells/camden-hells-1.mp4", shape: "half" },
      { src: "media/case/camden-hells/camden-hells-2.mp4", shape: "half" },
      { src: "media/case/camden-hells/camden-hells-3.mp4", shape: "half" },
      { src: "media/case/camden-hells/camden-hells-4.mp4", shape: "half" },
    ] },
  { id: "mckinsey", roles: ["Animation", "Design"], title: "McKinsey Social", client: "McKinsey & Company", shape: "tall",
    media: "media/mckinsey.mp4", vimeo: "",
    desc: "Animated social posts turning research into simple, punchy motion graphics." },
  { id: "peace-signs", roles: ["3D", "Animation"], title: "Floating Peace Signs", client: "Personal", shape: "tall",
    media: "media/peace-signs.mp4", vimeo: "",
    desc: "A personal 3D loop: stacked peace signs that float, overlap and repeat forever." },
  { id: "culture-club", roles: ["Edit"], title: "Culture Club — Launch Edit", client: "Culture Club", shape: "wide",
    media: "media/culture-club.mp4", vimeo: "https://vimeo.com/386319579",
    desc: "Launch edit for Culture Club." },
  { id: "drone-play", roles: ["Filming", "Motion Design"], title: "Drone Play", client: "Personal", shape: "wide",
    media: "media/drone-play.mp4", vimeo: "https://vimeo.com/270749659",
    desc: "A play with my own drone footage in After Effects, filmed on a Mavic Pro. Music by The Chosen Few." },
  { id: "outlook", roles: ["Filming", "Editing", "Motion Graphics"], title: "Outlook Festival 2015 — Line-up", client: "Outlook Festival", shape: "wide",
    media: "media/outlook.mp4", vimeo: "https://vimeo.com/129078319",
    desc: "The first line-up announcement film for Outlook Festival 2015.",
    credits: {"Client": "Outlook Festival"} },
  { id: "your-face", roles: ["Direction", "3D Design", "Animation", "Compositing"], title: "ITV — Your Face Sounds Familiar", client: "ITV", shape: "wide",
    media: "media/your-face.mp4", vimeo: "https://vimeo.com/71766720",
    desc: "Titles for ITV's prime-time show: a 3D stage with a giant spinning \"Randomizer\" cylinder of celebrity faces that grows out to reveal a contestant, then slams shut to transform them into an iconic singer.",
    credits: {"Client": "ITV", "Produced": "Light Creative"} },
  { id: "buzzcocks", roles: ["Pre-Production", "Prop Making", "Set Design", "Filming", "Editing", "Compositing"], title: "What A Load Of Buzzcocks", client: "BBC", shape: "wide",
    media: "media/buzzcocks.mp4", vimeo: "https://vimeo.com/70580281",
    desc: "Titles for the archive show of Never Mind The Buzzcocks, mixing 17 years of title sequences into one. Shot POV on a Fig Rig, with redesigned logos, bespoke props and a hotel room we got paid to trash.",
    credits: {"Client": "BBC", "Produced": "Light Creative"} },
  { id: "newyddion", roles: ["3D Design", "Editing", "Compositing"], title: "BBC Newyddion — Rebrand", client: "BBC Wales / S4C", shape: "wide",
    media: "media/newyddion.mp4", vimeo: "https://vimeo.com/70516873",
    desc: "Title sequence and stings in day and night palettes for the BBC Wales news channel, built in Cinema 4D and After Effects at Light Creative.",
    credits: {"Client": "BBC Wales", "Produced": "Light Creative"} },
  { id: "disney-xd", roles: ["Pre-Production", "Illustration", "Animation"], title: "Disney XD — World Cup Idents", client: "Disney XD", shape: "wide",
    media: "media/disney-xd.mp4", vimeo: "https://vimeo.com/101758456",
    desc: "My part in Disney XD's Brazil 2014 World Cup rebrand: storyboards, style frames, illustration and animation.",
    credits: {"Client": "Disney XD", "Produced": "Light Creative"},
    blocks: [
      { vimeo: "https://vimeo.com/101758960", caption: "Ident #2" },
    ] },
  { id: "disney-dance", roles: ["Filming", "Compositing"], title: "Disney — Get Up and Dance", client: "Disney", shape: "wide",
    media: "media/disney-dance.mp4", vimeo: "https://vimeo.com/102215905",
    desc: "A fitness commercial for Disney with dancing kids and parents, shot in a single day.",
    credits: {"Client": "Disney", "Produced": "Light Creative"} },
  { id: "disney-planes", roles: ["Editing", "Motion Graphics"], title: "Disney Planes TVC", client: "Disney", shape: "wide",
    media: "media/disney-planes.mp4", vimeo: "https://vimeo.com/99834523",
    desc: "A TV commercial for Disney's Planes.",
    credits: {"Client": "Disney", "Produced": "Light Creative"} },
  { id: "bp", roles: ["Motion Graphics", "Editing", "Compositing"], title: "BP — Venture Comms", client: "BP", shape: "wide",
    media: "media/bp.mp4", vimeo: "https://vimeo.com/99834982",
    desc: "Motion graphics for BP's Venture comms, made with Lonely Leap Films.",
    credits: {"Client": "BP", "Produced": "Lonely Leap Films"} },
  { id: "bacardi", roles: ["Filming", "Editing", "Motion Graphics"], title: "Bacardi — Untamable", client: "Bacardi / High Rise Murals", shape: "wide",
    media: "media/bacardi.mp4", vimeo: "https://vimeo.com/100054478",
    desc: "A mural film for Bacardi with High Rise Murals.",
    credits: {"Client": "Bacardi NYC", "Produced": "High Rise Murals"} },
  { id: "nike", roles: ["Filming", "Editing", "Motion Graphics"], title: "Nike — #RiskEverything", client: "Nike / High Rise Murals", shape: "wide",
    media: "media/nike.mp4", vimeo: "https://vimeo.com/95329617",
    desc: "Capturing a hand-painted 50ft wall in the heart of London for Nike's global Risk Everything campaign, with High Rise Murals.",
    credits: {"Client": "Nike", "Produced": "High Rise Murals"} },
  { id: "kraken", roles: ["Filming", "Editing", "Motion Graphics"], title: "Kraken Rum x High Rise Murals", client: "Kraken Rum", shape: "wide",
    media: "media/kraken.mp4", vimeo: "https://vimeo.com/99831064",
    desc: "A mural film for Kraken Rum with High Rise Murals.",
    credits: {"Client": "Kraken Rum", "Produced": "High Rise Murals"} },
  { id: "ciroc", roles: ["Filming", "Editing", "Motion Graphics"], title: "Cîroc @ Avenue", client: "Cîroc", shape: "wide",
    media: "media/ciroc.mp4", vimeo: "https://vimeo.com/115128470",
    desc: "An event film for Cîroc at Avenue.",
    credits: {"Client": "Cîroc", "Produced": "Soup Factory"} },
  { id: "monorex", roles: ["Production", "Direction", "Filming", "Edit"], title: "Monorex 9th Birthday", client: "Monorex", shape: "wide",
    media: "media/monorex.mp4", vimeo: "https://vimeo.com/69198705",
    desc: "I pulled together a small team for a 3-day event of talks, art shows, youth workshops, secret walls and one hell of a party. Produced, directed, filmed and edited by me." },
  { id: "never-second", roles: ["Filming", "Editing"], title: "Never Second — Spring 13", client: "Never Second", shape: "wide",
    media: "media/never-second.mp4", vimeo: "https://vimeo.com/73905927",
    desc: "Spring 2013 promo for the Never Second clothing label, shot in London and edited and produced by me. Music by Mista Spleen.",
    credits: {"Client": "Never Second UK"} },
  { id: "stussy", roles: ["Motion Graphics", "Editing", "Compositing"], title: "Stüssy — Beat Down In London Town", client: "Stüssy UK", shape: "wide",
    media: "media/stussy.mp4", vimeo: "https://vimeo.com/24952772",
    desc: "With OneTrickPony and Stüssy UK I painted a 50m x 4m Stüssy logo wall to launch their Fergadelic tee range.",
    credits: {"Client": "Stüssy UK", "Produced": "Andy Freshney"} },
  { id: "watermelon", roles: ["All of the things"], title: "JP Watermelon", client: "Personal", shape: "wide",
    media: "media/watermelon.mp4", vimeo: "https://vimeo.com/107606931",
    desc: "Had a thought, made it quickly and put it out there.",
    credits: {"Client": "No client, just fun"} },
];

// All the looping clips play 15% slower than they were made (1 = normal speed).
const LOOP_SPEED = 0.85;
document.addEventListener("loadedmetadata", e => {
  const v = e.target;
  if (v.tagName === "VIDEO" && v.loop) { v.defaultPlaybackRate = LOOP_SPEED; v.playbackRate = LOOP_SPEED; }
}, true);

// Helper: returns <video> or <img> markup for a media file
function mediaTag(src, cls = "") {
  if (/\.(gif|jpe?g|png|webp)$/i.test(src) || /vimeocdn\.com/.test(src)) return `<img class="${cls}" src="${src}" alt="" loading="lazy">`;
  return `<video class="${cls}" src="${src}" autoplay muted loop playsinline preload="auto"></video>`;
}
function linkFor(p) { return `project.html?id=${encodeURIComponent(p.id || "showreel")}`; }
