/* DeckLight — brand profiles.
   One profile drives BOTH renderers (PPTX + reveal.js HTML).
   Colours are bare hex (no '#') so pptxgenjs is happy; the HTML renderer adds '#'.
   Title-part / line colours are referenced semantically in deck specs
   ("accent", "ink", "coral", "white", "accentD") and resolved per profile.

   Community edition ships one base profile: editorial-light.
   Per-deck overrides (accent, accentD, label) are set from your .config.json. */

const FONTS_GOOGLE =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&family=Inter:wght@400;500;600;700&display=swap";

const profiles = {
  // Neutral light editorial — warm off-white paper, generous space, one cool accent.
  // Accent is overridden per-deck via profileOverrides from your .config.json.
  "editorial-light": {
    label: "",
    bg:"F4F3EF", ink:"17181B", body:"44464B", body2:"5A5C63",
    slate:"202329", slate2:"343842", accent:"1B9DC4", accentD:"1588A9", accentL:"4BBBD9",
    coral:"C07A55", muted:"7E8088", mutedL:"A2A6AE", line:"DFDDD6", paper:"FCFBF8", card:"E9E7E0",
    display:"Poppins Black", displayXB:"Poppins SemiBold", font:"Inter",
    htmlDisplay:"Poppins", htmlFont:"Inter", htmlFontsHref:FONTS_GOOGLE,
    htmlDisplayWeight:900, htmlDisplaySemi:600,
  },
};

// Resolve a semantic colour token to a profile hex (no '#').
function colorOf(P, token) {
  if (!token) return P.ink;
  if (token === "white") return "FFFFFF";
  return P[token] || token; // allow raw hex passthrough
}

module.exports = { profiles, colorOf, FONTS_GOOGLE };
