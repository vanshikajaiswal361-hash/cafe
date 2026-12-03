import MoonMark from "@/components/MoonMark";
import { scrollToSection } from "@/lib/util";
import { useCafeConfig } from "@/context/CafeConfigContext";

export default function Footer() {
  const { settings } = useCafeConfig();
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-20 pb-10 px-5 sm:px-10 lg:px-16 border-t bd-subtle" data-testid="site-footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <MoonMark size={40} />
              <p className="font-serif-d text-5xl sm:text-6xl lg:text-7xl leading-none" data-testid="footer-brand-name">
                {settings.cafe_name}
              </p>
            </div>
            <p className="mt-6 text-secondary max-w-sm leading-relaxed italic font-serif-d text-xl">{settings.tagline}</p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow">Ritual Hours</p>
            <div className="mt-5 space-y-2 font-mono-d text-xs text-secondary" data-testid="footer-opening-hours">
              <p className="flex justify-between gap-6"><span>Mon — Fri</span><span>08:00 — 23:30</span></p>
              <p className="flex justify-between gap-6"><span>Saturday</span><span>08:00 — 00:00</span></p>
              <p className="flex justify-between gap-6"><span>Sunday</span><span>09:00 — 23:00</span></p>
            </div>
            <p className="font-mono-d text-[0.65rem] text-secondary mt-6 leading-relaxed">
              Full-moon roast releases announced in-store.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow">Wander</p>
            <div className="mt-5 flex flex-col items-start gap-3">
              {[["menu", "The Carte"], ["reserve", "Reserve"], ["reviews", "Reviews"], ...(settings.show_locations ? [["locations", "Boutiques"]] : []), ["gift", "Gift Note"]].map(([id, label]) => (
                <button key={id} onClick={() => scrollToSection(id)} className="text-sm text-secondary hover:text-[var(--text-primary)] transition-colors">
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t bd-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono-d text-[0.65rem] text-secondary tracking-wide">
            © {year} {settings.cafe_name} — crafted under a waxing moon
          </p>
          <a href="/admin" className="font-mono-d text-[0.65rem] text-secondary hover:text-[var(--accent-primary)] tracking-widest uppercase transition-colors" data-testid="nav-admin-link">
            Owner Studio
          </a>
        </div>
      </div>
    </footer>
  );
}
