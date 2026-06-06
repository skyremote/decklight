---
name: decklight
description: >-
  Build a polished, light-themed presentation deck from any topic or content.
  Produces BOTH an animated reveal.js HTML deck (for review and presenting) AND
  a matching PowerPoint (.pptx) from one spec. Configured once per machine with
  your brand colour, then just describe your deck. Use for pitch, proposal,
  strategy, offer, or any presentation where "clean and premium" beats
  "corporate slide template". Triggers on: "decklight", "make me a deck",
  "build a presentation", "PowerPoint", "pitch deck", "slide deck", or any
  request for a polished deck that isn't a specific branded corporate template.
---

# DeckLight

Ultra-polished deck builder: one content spec, two outputs (animated HTML +
PPTX), your brand colour, optional AI imagery. Produces decks that look
expensive without a designer.

Engine path: `~/.claude/skills/decklight/engine/render.js`

---

## Step 0 — Config check (always do this first)

Before anything else, check for `~/.claude/skills/decklight/.config.json`.

**If the file exists**: load it and proceed. The config contains `brand`,
`accent`, `accentD`, `outputDir`, `nanoBanana`, and `useCodex`.

**If the file does not exist**: run the setup wizard below.

### Setup wizard (first run only)

Tell the user: "I need to set up DeckLight with your preferences. This takes
about 30 seconds and only happens once."

Ask the following questions one at a time:

**Q1 — Brand name**
"What name or label should appear on your slides? (Company name, project name,
or leave blank for none.)"
Save the answer as `brand` (string, can be empty `""`).

**Q2 — Accent colour**
"Pick your accent colour. This is the single colour that ties the deck together
— headers, highlights, buttons, the left-edge stripe."

Offer these options plus a custom entry:
- Teal — `1B9DC4` (default, recommended)
- Navy — `3A5573`
- Coral — `C2603A`
- Forest — `2E6B4E`
- Slate blue — `5B7FA6`
- Custom — "Type a hex code (without the #)"

Save the bare hex (no `#`) as `accent`. Compute `accentD` by darkening the
accent by roughly 20% (manually or via a quick Node one-liner) and save as
`accentD`. Example: teal `1B9DC4` → accentD `1588A9`.

**Q3 — Output folder**
"Where should finished decks be saved? Press Enter for the default."
Default: `~/Decks/`
Expand `~` to the absolute home path. Save as `outputDir`.

**Q4 — AI imagery**
"Would you like AI-generated slide imagery? This uses Google's Gemini API
(free tier) to create cinematic full-bleed images for your cover and divider
slides. You'll need a GEMINI_API_KEY."

- If yes: check whether `$GEMINI_API_KEY` is set in the current environment.
  If set, confirm it was found. If not set, tell the user:
  "Add `export GEMINI_API_KEY=your_key_here` to your shell profile
  (~/.zshrc or ~/.bashrc) and open a new terminal window."
  Either way, save `nanoBanana: true`.
- If no: save `nanoBanana: false`. They can change this later by editing the
  config or re-running setup (delete `.config.json` to reset).

**Q5 — Codex**
"Would you like to use Codex for writing complex deck specs? Codex handles
very large or detailed decks well — it generates the full deck.js spec from
your content brief. You'll need the `codex` skill installed and
`OPENAI_API_KEY` set."
Save `useCodex: true/false`.

**Save config:**
Write `~/.claude/skills/decklight/.config.json`:
```json
{
  "brand": "...",
  "accent": "RRGGBB",
  "accentD": "RRGGBB",
  "outputDir": "/absolute/path/to/Decks",
  "nanoBanana": false,
  "useCodex": false
}
```

Tell the user: "Setup complete. I'll remember these preferences. Delete
`~/.claude/skills/decklight/.config.json` to reset."

---

## How the engine works

The engine lives at `~/.claude/skills/decklight/engine/render.js`. Run it:

```bash
node ~/.claude/skills/decklight/engine/render.js /path/to/deck.js
```

It reads a `deck.js` spec and writes two files next to it:
- `<Name>.html` — animated reveal.js presentation (open in browser to review)
- `<Name>.pptx` — PowerPoint export

The deck spec format:
```js
module.exports = {
  profile: "editorial-light",
  profileOverrides: { accent: "RRGGBB", accentD: "RRGGBB", label: "BRAND" },
  name: "My_Deck",
  title: "My Deck",
  imagesDir: "images",          // folder next to the spec
  outDir: ".",                   // optional: where to write outputs
  slides: [
    { type: "cover", titleParts: [...], tagline: "...", image: "cover", talk: "..." },
    // ...
  ],
};
```

Always set `profileOverrides` from the user's config:
```js
profileOverrides: {
  accent: config.accent,
  accentD: config.accentD,
  label: config.brand.toUpperCase()
}
```

---

## Workflow

### 1. Understand the deck

Get the topic, audience, and content. Sketch a narrative of **8–14 slides**.
Map each to a builder from the **13-builder catalogue** below. If the user
handed you source material (doc, transcript, notes), mine it for real content.
Honour their corrections.

Obey the **de-samey rules:**
- No more than 2 `cards` slides in a row; aim for ≤3 in the whole deck
- Use at least **6 distinct builders** across a 10–14 slide deck
- Alternate dense slides (cards/calculator/compare) with open ones
  (statement/divider/split) — never three dense slides back to back
- Lead with the payoff (`cover` states the result); close on action (`close`)

### 2. Dial in the look

Two choices, if the user hasn't specified:

**Accent colour** — already in config. For this specific deck the user may
want to override it (e.g. for a client's brand). If they don't mention it,
use the config accent.

**Imagery metaphor** — one coherent visual world for all images (atelier,
greenhouse, dawn horizon, architectural, abstract geometry…), chosen to fit
the topic and harmonise with the accent. Only matters if `nanoBanana: true`.

### 3. Build in /tmp, deliver to outputDir

Always build in `/tmp/decklight-<name>/` to keep intermediate files off the
user's main file system. Copy only the final `.html` and `.pptx` to
`config.outputDir/<DeckName>/`.

```bash
mkdir -p /tmp/decklight-mydeckname
mkdir -p /tmp/decklight-mydeckname/images
# write deck.js here, run engine, then copy outputs
```

### 4. Generate imagery (if nanoBanana: true)

Write a `prompts.json` in the build directory:
```json
{
  "shared_style": "Cinematic editorial illustration, painterly, film-still quality. Warm paper tones and one subtle cool-blue accent. Generous empty negative space on the left for text overlay. No text, no logos, no words, no signage. People if any are distant, anonymous, faces not in focus.",
  "images": {
    "cover": "Scene description for the cover image...",
    "divider1": "Scene description for the first section break..."
  }
}
```

Then generate:
```bash
GEMINI_API_KEY=$GEMINI_API_KEY python3 ~/.claude/skills/decklight/scripts/gen_images.py \
  /tmp/decklight-mydeckname/images \
  /tmp/decklight-mydeckname/prompts.json
```

Read every generated PNG. Regenerate any with fake text, faces in focus, or
no room for the title overlay.

If `nanoBanana: false` (or GEMINI_API_KEY is not set), proceed without images.
The engine uses a dark slate background for cover/divider slides when no image
is provided — still looks clean.

### 5. Build the deck

Write `deck.js` in the build directory. Use `profileOverrides` from config.
Run the engine:

```bash
node ~/.claude/skills/decklight/engine/render.js /tmp/decklight-mydeckname/deck.js
```

**Open the HTML first** — review every slide in a browser. Check:
- Titles not wrapping mid-word
- Cards not overflowing their containers
- Imagery negative space correct (text readable over image)
- Accent colour reading correctly on all slide types

Iterate the spec and re-render until clean.

### 6. If useCodex: true

If `config.useCodex` is true and the Codex skill is installed, use it to
generate the `deck.js` spec content. Provide the full slide plan (type, key
opts, talk track) as a structured brief and ask Codex to write the complete
spec. Review the output before running the engine.

### 7. Verify visually

```bash
bash ~/.claude/skills/decklight/scripts/render_check.sh \
  /tmp/decklight-mydeckname/MyDeck.pptx
```

Read every rendered page image. Fix anything that doesn't look right — most
common issues: long titles wrapping, bullets overflowing a card, an image crop
that lost its focal point. Adjust, rebuild, re-verify.

### 8. Deliver

Copy final outputs to `config.outputDir`:
```bash
mkdir -p "${config.outputDir}/MyDeck"
cp /tmp/decklight-mydeckname/MyDeck.html "${config.outputDir}/MyDeck/"
cp /tmp/decklight-mydeckname/MyDeck.pptx "${config.outputDir}/MyDeck/"
# copy images too so the HTML renders offline
cp -r /tmp/decklight-mydeckname/images "${config.outputDir}/MyDeck/"
cp -r /tmp/decklight-mydeckname/revealjs "${config.outputDir}/MyDeck/"
```

Open the PPTX. Tell the user:
- The HTML version is the primary artifact — open it in any browser for
  animated presenting with talk tracks (press T)
- The PPTX is for sharing and editing in PowerPoint/Keynote
- Fonts (Poppins + Inter) must exist on the machine that opens the PPTX;
  they load from Google Fonts on first use

---

## Builder catalogue

Match the **shape of the idea** to the **shape of the layout**.

| Builder | The idea it carries | Key opts |
|---|---|---|
| `cover` | Open on the result. Title + tagline + promise, image right. | `titleParts, eyebrow, image, tagline, promise` |
| `divider` | Section break / name the enemy. Full-bleed image, big white title. | `kicker, image, title, sub` |
| `statement` | One conviction, said plainly. Two big lines, room to breathe. | `lines[{text,c}], body, bodyBold` |
| `bigStats` | 3–4 hero numbers as proof. | `items[{num,unit,label}]` |
| `timelineAlt` | A journey / arc over time. Alternating nodes, last one highlighted. | `phases[{label,title,desc,mark?}]` |
| `split` | Define a concept. Text left, supporting image right, pill row. | `titleParts, body, pills, image` |
| `outcomeBars` | Before/after, two outcomes with bars. | `outcomes[{title,stat,subLabel,desc,baselineRatio,...}]` |
| `darkGrid` | 4 punchy points / a model. Dark 2×2 cards, counter-positioning. | `titleParts, items[{num,title,desc}]` |
| `cards` | 3–6 parallel items / steps. The workhorse — use sparingly. | `title, dek, items[{num?,title,desc}]` |
| `calculator` | Pricing as foundation + toggleable modules + total. | `foundation, modules[], total` |
| `modules` | An ecosystem on a foundation. Big numeral, cards, foundation bar. | `numeral, title, items[{name}]` |
| `compare` | Two options / two hats side by side. | `left{title,items[]}, right{title,items[]}` |
| `close` | Land on action. Full-bleed, CTA button. | `kicker, title, promise, sub, ctaPrimary, ctaSub` |

### Content → builder map

- A **metric / proof point** → `bigStats` (several) or `outcomeBars` (before/after)
- A **story over time / path** → `timelineAlt`
- A **definition** ("X is actually Y") → `split` or `statement`
- A **price / package** → `calculator`
- An **ecosystem / platform** → `modules`
- A **contrast / two routes** → `compare` (light) or `darkGrid` (punchy)
- A **process** → `cards` (numbered) — once or twice per deck max
- A **hard truth or turn** → `statement` or a `divider`

---

## Taste notes

Hold the line on these — they are why the deck looks premium, not just clean:

- **Let it breathe.** If a slide feels full, cut words or split into two slides.
  White space *is* the design.
- **One accent does the work.** Never add a second colour for decoration; coral
  (`c: "coral"`) is a rare accent for emphasis or data only.
- **Short declarative titles; the dek carries nuance.** Footers are quiet italic
  captions that add a thought — they never repeat the title.
- **Imagery is half the polish.** One metaphor, consistent style, real negative
  space, never any text baked into the image.
- **Verify by eye every time.** The render-check pass is the difference between
  "fine" and "polished".
