#!/usr/bin/env python3
"""
Generate cinematic 16:9 slide imagery with Nano Banana 2 (gemini-3.1-flash-image-preview).

Usage:
    GEMINI_API_KEY=... python3 gen_images.py <out_dir> <prompts.json>

prompts.json:
{
  "shared_style": "Cinematic painterly editorial illustration ... no text, no logos ...",
  "aspect_ratio": "16:9",                # optional, default 16:9
  "images": {
    "cover":     "A bright modern atelier interior at golden hour ...",
    "shift":     "A single shaft of light across an empty studio ...",
    "programme": "Warm overhead detail of a clean workbench ...",
    "offer":     "An inviting open doorway in a sunlit atelier ..."
  }
}

`shared_style` is prepended to every prompt so the set stays visually consistent.
Saves <out_dir>/<name>.png. Re-run only regenerates; existing files are skipped
unless --force is passed.

Image-prompt rules that make these read as premium and overlay-friendly:
  - One coherent metaphor across the whole set (e.g. atelier / greenhouse / dawn).
  - Warm neutrals + ONE subtle accent that harmonises with the deck accent.
  - Generous EMPTY negative space where slide text will sit.
  - "no text, no words, no logos, no signage" — generated text looks fake.
  - People (if any) distant, small, anonymous, faces not in focus.
"""
import os, io, sys, json
from google import genai
from google.genai import types
from PIL import Image

def main():
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(1)
    out_dir, spec_path = sys.argv[1], sys.argv[2]
    force = "--force" in sys.argv
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("ERROR: GEMINI_API_KEY not set"); sys.exit(1)

    os.makedirs(out_dir, exist_ok=True)
    spec = json.load(open(spec_path))
    style = spec.get("shared_style", "").strip()
    aspect = spec.get("aspect_ratio", "16:9")
    client = genai.Client(api_key=api_key)

    ok = 0
    for name, prompt in spec["images"].items():
        path = os.path.join(out_dir, f"{name}.png")
        if os.path.exists(path) and not force:
            print(f"[{name}] exists, skipping (use --force to regenerate)"); ok += 1; continue
        full = (style + " " + prompt).strip() if style else prompt
        try:
            resp = client.models.generate_content(
                model="gemini-3.1-flash-image-preview",
                contents=[full],
                config=types.GenerateContentConfig(
                    response_modalities=["IMAGE"],
                    image_config=types.ImageConfig(aspect_ratio=aspect),
                ),
            )
        except Exception as e:
            print(f"[{name}] image_config failed ({e}); retrying without aspect_ratio")
            resp = client.models.generate_content(
                model="gemini-3.1-flash-image-preview",
                contents=[full],
                config=types.GenerateContentConfig(response_modalities=["IMAGE"]),
            )
        saved = False
        for part in resp.parts:
            if part.inline_data is not None:
                Image.open(io.BytesIO(part.inline_data.data)).convert("RGB").save(path)
                print(f"[{name}] saved {path}"); ok += 1; saved = True; break
        if not saved:
            print(f"[{name}] NO IMAGE RETURNED")
    print(f"\nDONE: {ok}/{len(spec['images'])} images in {out_dir}")

if __name__ == "__main__":
    main()
