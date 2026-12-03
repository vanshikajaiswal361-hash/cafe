export const CATEGORIES = [
  { id: "coffee", label: "Coffee", fr: "Café" },
  { id: "mocha", label: "Mocha & Chocolate", fr: "Mocha" },
  { id: "beverages", label: "Beverages", fr: "Boissons" },
  { id: "breads", label: "Breads & Bakes", fr: "Pains" },
  { id: "cookies", label: "Cookies", fr: "Biscuits" },
  { id: "snacks", label: "Small Snacks", fr: "Petits Plats" },
];

export function categoryLabel(id) {
  const c = CATEGORIES.find((c) => c.id === id);
  return c ? c.label : id;
}

export function formatPrice(price, currency = "€") {
  return `${currency}${Number(price).toFixed(2)}`;
}

const SYNODIC = 29.53058867;
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

const PHASES = [
  ["New Moon", 0.033, "●"],
  ["Waxing Crescent", 0.216, "🌒"],
  ["First Quarter", 0.283, "◑"],
  ["Waxing Gibbous", 0.466, "🌓"],
  ["Full Moon", 0.533, "○"],
  ["Waning Gibbous", 0.716, "◕"],
  ["Last Quarter", 0.783, "◖"],
  ["Waning Crescent", 1.01, "◒"],
];

export function moonPhase(d = new Date()) {
  const days = (d.getTime() - NEW_MOON) / 86400000;
  const frac = ((days % SYNODIC) + SYNODIC) % SYNODIC / SYNODIC;
  const illum = Math.round(((1 - Math.cos(2 * Math.PI * frac)) / 2) * 100);
  let name = "New Moon";
  for (const [n, lim] of PHASES) {
    if (frac <= lim) { name = n; break; }
  }
  return { name, illum };
}

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return iso || "";
  }
}

export const CELEBRATIONS = [
  { id: "Candlelit Floral Centerpiece", label: "Candlelit Floral Centerpiece", desc: "Fresh blooms & taper candles set before you arrive" },
  { id: "Custom Calligraphy Table Sign", label: "Calligraphy Table Sign", desc: "A hand-lettered sign bearing your guest's name" },
  { id: "Vintage Champagne Flutes & Truffles", label: "Vintage Flutes & Truffles", desc: "Coupe flutes with a pairing of house truffles" },
  { id: "Acoustic Serenade", label: "Acoustic Serenade", desc: "A soft acoustic set played at your table hour" },
];

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -76, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}
