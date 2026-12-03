const PHRASES = [
  "Café de Spécialité",
  "Torréfaction Artisanale",
  "Pâtisserie Pur Beurre",
  "Pain au Levain",
  "Infusions Botaniques",
  "Moments Célestes",
];

const MoonSep = () => (
  <svg width="14" height="14" viewBox="0 0 64 64" className="shrink-0" aria-hidden="true">
    <path d="M41.5 8a24 24 0 1 0 15 31 19 19 0 0 1-15-31z" fill="var(--accent-primary)" opacity="0.75" />
  </svg>
);

export default function EditorialRibbon() {
  const Row = ({ hidden = false }) => (
    <div aria-hidden={hidden} className="flex items-center shrink-0">
      {PHRASES.map((p, i) => (
        <span key={i} className="flex items-center">
          <span className="font-serif-d italic text-xl sm:text-2xl text-secondary whitespace-nowrap px-9">{p}</span>
          <MoonSep />
        </span>
      ))}
    </div>
  );

  return (
    <div className="border-y bd-subtle py-6 overflow-hidden bg-surface" data-testid="editorial-ribbon">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
