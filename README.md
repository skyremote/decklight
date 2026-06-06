# DeckLight — AI Deck Builder for Claude Code

Build polished, premium presentations from any topic or content. One spec, two outputs: an animated **reveal.js HTML deck** (for presenting in a browser) and a matching **PowerPoint (.pptx)** — both from the same source.

Designed for Claude Code. Configures itself on first use. No design skills required.

---

## What you get

- Warm off-white paper aesthetic, one brand accent colour, dark contrast cards, generous white space
- 13 slide layouts: cover, stats, timeline, pricing calculator, comparison, dark grid, and more
- Animated HTML deck with on-screen talk tracks (press `T`) and speaker view (press `S`)
- Optional AI-generated cinematic imagery (requires a free Gemini API key)
- Optional Codex integration for writing complex decks

---

## Requirements

- [Claude Code](https://claude.ai/code) installed
- [Node.js](https://nodejs.org) v18+
- `npm`

Optional (for visual QA of the PPTX):
- LibreOffice (`brew install --cask libreoffice`)
- poppler (`brew install poppler`)

Optional (for AI imagery):
- A Gemini API key (free at [aistudio.google.com](https://aistudio.google.com))

---

## Install

```bash
# Clone directly into your Claude Code skills folder
git clone https://github.com/skyremote/decklight ~/.claude/skills/decklight

# Install the one dependency (pptxgenjs)
cd ~/.claude/skills/decklight && npm install
```

That's it. Claude Code will discover the skill automatically.

---

## First use

Open a Claude Code session and ask for a deck:

> "Make me a pitch deck for my SaaS product"
> "Build a 10-slide strategy presentation for [topic]"
> "decklight: create a proposal for [client]"

On first use, DeckLight runs a **30-second setup wizard** and asks you:

1. Your brand/company name (or leave blank)
2. Your accent colour (choose from presets or enter a hex code)
3. Where to save finished decks (default: `~/Decks/`)
4. Whether you want AI imagery (needs `GEMINI_API_KEY`)
5. Whether you want Codex for complex spec writing (needs `OPENAI_API_KEY`)

Your preferences are saved to `~/.claude/skills/decklight/.config.json`. Delete that file to re-run setup.

---

## How it works

1. Claude understands your content and maps each idea to the right slide layout
2. (Optional) Generates cinematic full-bleed images via Gemini
3. Writes a `deck.js` spec and runs the engine: one spec → HTML + PPTX
4. Opens the HTML deck for visual review — you iterate until every slide looks right
5. Delivers final files to your output folder

The HTML deck is the primary artefact — present it directly in any browser. The PPTX is for sharing or editing in PowerPoint / Keynote.

---

## Presenting the HTML deck

Open `YourDeck.html` in Chrome or Firefox:

| Key | Action |
|-----|--------|
| `→` / `←` | Next / previous slide |
| `T` | Toggle on-screen talk track |
| `S` | Speaker view (notes + timer) |
| `F` | Fullscreen |

---

## Adding AI imagery

Get a free Gemini API key at [aistudio.google.com](https://aistudio.google.com), then add it to your shell:

```bash
# Add to ~/.zshrc or ~/.bashrc
export GEMINI_API_KEY=your_key_here
```

Restart your terminal, then when building a deck Claude will generate images via `scripts/gen_images.py`.

---

## Resetting your preferences

```bash
rm ~/.claude/skills/decklight/.config.json
```

The next deck you build will re-run the setup wizard.

---

## Running the example deck

```bash
cd ~/.claude/skills/decklight
npm run example
open deck.example.html   # or on Linux: xdg-open deck.example.html
```

---

## Updating

```bash
cd ~/.claude/skills/decklight
git pull
npm install
```

---

## File structure

```
~/.claude/skills/decklight/
├── SKILL.md              ← Claude Code skill (do not edit)
├── engine/
│   ├── render.js         ← One spec → HTML + PPTX
│   ├── profiles.js       ← Colour profiles
│   ├── builders-pptx.js  ← 13 PPTX slide builders
│   └── builders-html.js  ← 13 reveal.js slide builders
├── reveal-runtime/       ← Vendored reveal.js (offline-safe)
├── scripts/
│   ├── gen_images.py     ← Gemini image generation
│   └── render_check.sh   ← Visual QA via LibreOffice + poppler
├── deck.example.js       ← Example deck spec
└── .config.json          ← Your preferences (auto-generated, gitignored)
```

---

## Licence

MIT. Built by [NavAIgate](https://navaigate.dev).
