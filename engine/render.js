#!/usr/bin/env node
/* Deck engine — render one deck spec into BOTH an animated reveal.js HTML
   (primary, for review) and a PPTX (export). HTML-first by default.

   Usage:
     node render.js <deck.js> [--html-only] [--pptx-only]

   Deck spec (module.exports):
     { profile:"navaigate-blue", name:"My_Deck", outDir:".", imagesDir:"images",
       title:"My Deck", slides:[ {type, ...opts, talk}, ... ] }
*/

const fs = require("fs");
const path = require("path");
const PptxGenJS = require("pptxgenjs");
const { profiles } = require("./profiles.js");
const makePptx = require("./builders-pptx.js");
const makeHtml = require("./builders-html.js");

const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function main() {
  const args = process.argv.slice(2);
  const deckPath = path.resolve(args.find(a => !a.startsWith("--")));
  const htmlOnly = args.includes("--html-only");
  const pptxOnly = args.includes("--pptx-only");

  const spec = require(deckPath);
  const base = profiles[spec.profile];
  if (!base) throw new Error(`Unknown profile "${spec.profile}". Options: ${Object.keys(profiles).join(", ")}`);
  // Per-deck palette/label overrides merge on top of the base profile — lets generic
  // skills (powerpointlight, presentations) pick an accent without a new profile.
  const P = Object.assign({}, base, spec.profileOverrides || {});

  const outDir = path.resolve(path.dirname(deckPath), spec.outDir || ".");
  const name = spec.name || path.basename(deckPath, ".js");
  const imgDir = path.resolve(outDir, spec.imagesDir || "images");
  fs.mkdirSync(outDir, { recursive: true });

  const slides = spec.slides;

  // ---------- PPTX ----------
  if (!htmlOnly) {
    const pptx = new PptxGenJS();
    const { builders } = makePptx(pptx, P, { imgDir, cropDir: outDir });
    slides.forEach((sl) => {
      const fn = builders[sl.type];
      if (!fn) throw new Error(`No PPTX builder for slide type "${sl.type}"`);
      const s = fn(sl);
      if (sl.talk && s && s.addNotes) s.addNotes(sl.talk);
    });
    const outPptx = path.join(outDir, `${name}.pptx`);
    pptx.writeFile({ fileName: outPptx }).then(() => console.log("WROTE " + outPptx));
  }

  // ---------- HTML (reveal.js) ----------
  if (!pptxOnly) {
    const { builders, css, fontsHref } = makeHtml(P);
    const TALKS = [];
    const sections = slides.map((sl) => {
      const fn = builders[sl.type];
      if (!fn) throw new Error(`No HTML builder for slide type "${sl.type}"`);
      const r = fn(sl);
      TALKS.push(sl.talk || "");
      return `<section class="${r.cls}">${r.html}<aside class="notes">${esc(sl.talk)}</aside></section>`;
    });

    // copy runtime
    const rtSrc = path.resolve(__dirname, "..", "reveal-runtime");
    const rtDst = path.join(outDir, "revealjs");
    fs.mkdirSync(rtDst, { recursive: true });
    for (const f of fs.readdirSync(rtSrc)) fs.copyFileSync(path.join(rtSrc, f), path.join(rtDst, f));

    const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(spec.title || name)}</title>
${fontsHref ? `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${fontsHref}" rel="stylesheet">` : ""}
<link rel="stylesheet" href="revealjs/reset.css">
<link rel="stylesheet" href="revealjs/reveal.css">
<style>${css}</style>
</head>
<body>
<div class="reveal"><div class="slides">
${sections.join("\n")}
</div></div>

<div id="talk">
  <div class="tx">PRESS T TO HIDE</div>
  <div class="th"><span class="tt">TALK TRACK</span><span class="tdir" id="tdir"></span></div>
  <div class="tbody" id="tbody"></div>
</div>
<div id="hint">Press <b>T</b> talk track &middot; <b>S</b> speaker view &middot; <b>&rarr;</b> next</div>

<script src="revealjs/reveal.js"></script>
<script src="revealjs/notes.js"></script>
<script>
const TALKS = ${JSON.stringify(TALKS)};
const deck = new Reveal({
  width:1280, height:720, margin:0, minScale:0.2, maxScale:4,
  transition:'fade', transitionSpeed:'slow', backgroundTransition:'fade',
  controls:true, progress:true, slideNumber:'c/t', hash:true, center:false,
  plugins:[ RevealNotes ],
});
deck.initialize();
function splitTalk(s){ const i=s.indexOf('\\n\\n'); return i===-1?{dir:'',body:s.trim()}:{dir:s.slice(0,i).trim(),body:s.slice(i+2).trim()}; }
function updateTalk(){ const t=splitTalk(TALKS[deck.getIndices().h]||''); document.getElementById('tdir').textContent=t.dir; document.getElementById('tbody').textContent=t.body; }
deck.on('ready',updateTalk); deck.on('slidechanged',updateTalk);
const talkEl=document.getElementById('talk');
deck.addKeyBinding({keyCode:84,key:'T',description:'Toggle talk track'},()=>talkEl.classList.toggle('open'));
const hint=document.getElementById('hint'); setTimeout(()=>hint.classList.add('fade'),6000);
deck.on('slidechanged',()=>hint.classList.add('fade'));
</script>
</body>
</html>`;

    const outHtml = path.join(outDir, `${name}.html`);
    fs.writeFileSync(outHtml, html);
    console.log("WROTE " + outHtml + `  (${slides.length} slides)`);
  }
}

main();
