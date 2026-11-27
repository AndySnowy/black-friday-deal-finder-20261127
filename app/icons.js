// Small original line icons, one per deal category. Each is a hand-drawn
// SVG string in the site's amber-on-navy palette; no image files needed.

const OPEN = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const CLOSE = "</svg>";

const SHAPES = {
  Audio:
    '<path d="M10 30v-6a14 14 0 0 1 28 0v6"/><rect x="7" y="28" width="8" height="12" rx="3"/><rect x="33" y="28" width="8" height="12" rx="3"/>',
  Computing:
    '<rect x="8" y="9" width="32" height="22" rx="2"/><path d="M4 38h40M18 31v7M30 31v7"/>',
  Wearables:
    '<rect x="17" y="6" width="14" height="36" rx="6"/><rect x="21" y="13" width="6" height="4" rx="1"/><path d="M21 30h6"/>',
  TVs:
    '<rect x="5" y="8" width="38" height="26" rx="2"/><path d="M18 40h12M24 34v6"/>',
  "Smart Home":
    '<path d="M8 24 24 10l16 14"/><path d="M12 22v14h24V22"/><path d="M24 28a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
  Gaming:
    '<path d="M14 14h20a8 8 0 0 1 8 8v4a7 7 0 0 1-12 5l-2-2h-8l-2 2a7 7 0 0 1-12-5v-4a8 8 0 0 1 8-8z"/><path d="M15 20v6M12 23h6"/><circle cx="33" cy="21" r="1.6"/><circle cx="37" cy="25" r="1.6"/>',
  Home:
    '<path d="M10 20 24 8l14 12"/><path d="M14 18v18h20V18"/><path d="M20 36v-8h8v8"/>',
  Kitchen:
    '<path d="M10 16h28l-3 22a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3l-3-22z"/><path d="M8 16h32M20 16V9a4 4 0 0 1 8 0v7"/>',
  Fashion:
    '<path d="M14 14V9a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v5"/><path d="M10 14h28l-3 26a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2l-3-26z"/><path d="M10 22h28"/>',
};

export function iconFor(category) {
  return OPEN + (SHAPES[category] || SHAPES.Home) + CLOSE;
}

export function badgeFor(signal) {
  if (signal === "new-low") return { label: "NEW LOW", cls: "v-new" };
  if (signal === "strong") return { label: "STRONG DEAL", cls: "v-strong" };
  if (signal === "gift-card") return { label: "GIFT-CARD PLAY", cls: "v-gift" };
  return { label: "ROUTINE SALE", cls: "v-routine" };
}
