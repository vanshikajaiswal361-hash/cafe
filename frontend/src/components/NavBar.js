import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { useCafeConfig } from "@/context/CafeConfigContext";
import { scrollToSection } from "@/lib/util";
import MoonMark from "@/components/MoonMark";

const THEMES = [
  { id: "cream", dot: "#C89D54" },
  { id: "espresso", dot: "#5C4433" },
  { id: "matcha", dot: "#496E52" },
  { id: "rose", dot: "#C67A5E" },
];

export default function Navbar() {
  const { settings, theme, setTheme } = useCafeConfig();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const nav = [
    { id: "menu", label: "Menu" },
    ...(settings.show_locations ? [{ id: "locations", label: "Boutiques" }] : []),
    { id: "reserve", label: "Reserve" },
    { id: "gift", label: "Gift Note" },
    { id: "reviews", label: "Reviews" },
  ];

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-40 transition-shadow duration-300 ${scrolled ? "glass-nav shadow-[0_10px_40px_-20px_rgba(0,0,0,0.4)]" : "bg-transparent"}`}
      data-testid="site-navbar"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 h-[72px] flex items-center justify-between gap-4">
        <button onClick={() => go("top")} className="flex items-center gap-3 group" data-testid="brand-logo">
          <MoonMark size={30} className="transition-transform duration-500 group-hover:rotate-[25deg]" />
          <span className="font-serif-d text-xl sm:text-2xl tracking-wide" data-testid="header-brand-name">
            {settings.cafe_name}
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              data-testid={`nav-link-${n.id}`}
              className="text-sm font-medium text-secondary hover:text-[var(--text-primary)] transition-colors duration-300 relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[var(--accent-primary)] after:transition-all after:duration-300 hover:after:w-full"
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-badge border bd-subtle rounded-full px-3 py-2" data-testid="theme-mode-toggle" title="Choose your mood">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                aria-label={`${t.id} mode`}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${theme === t.id ? "ring-2 ring-offset-2 ring-[var(--accent-primary)] scale-110" : "opacity-70 hover:opacity-100"}`}
                style={{ backgroundColor: t.dot, "--tw-ring-offset-color": "var(--bg-base)" }}
              />
            ))}
          </div>
          <button className="btn-primary !py-2.5 !px-5 hidden md:inline-flex" onClick={() => go("reserve")} data-testid="nav-cta-reserve">
            Book a Table
          </button>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" data-testid="nav-mobile-toggle">
            {open ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:hidden overflow-hidden glass-nav border-t bd-subtle"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {nav.map((n) => (
                <button key={n.id} onClick={() => go(n.id)} className="text-left font-serif-d text-2xl">
                  {n.label}
                </button>
              ))}
              <div className="flex items-center gap-3 pt-2 border-t bd-subtle">
                <span className="eyebrow">Mood</span>
                <div className="flex items-center gap-2">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      aria-label={`${t.id} mode`}
                      className={`w-5 h-5 rounded-full transition-all ${theme === t.id ? "ring-2 ring-[var(--accent-primary)] scale-110" : "opacity-70"}`}
                      style={{ backgroundColor: t.dot }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
