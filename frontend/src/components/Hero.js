import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Star } from "lucide-react";
import api from "@/lib/api";
import { moonPhase } from "@/lib/util";
import { useCafeConfig } from "@/context/CafeConfigContext";
import { scrollToSection } from "@/lib/util";

const HERO_IMG = "https://images.unsplash.com/photo-1670819916940-2db70584e3fc?crop=entropy&cs=srgb&fm=jpg&q=85";

function OrbitBadge() {
  return (
    <div className="spin-slow w-28 h-28 sm:w-32 sm:h-32 rounded-full glass-nav border bd-subtle flex items-center justify-center shadow-xl">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <path id="orbitCircle" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
        </defs>
        <text className="font-mono-d" fontSize="8.2" letterSpacing="2.5" fill="var(--text-secondary)">
          <textPath href="#orbitCircle">CAFÉ DE SPÉCIALITÉ • TORRÉFACTION •</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 64 64" className="absolute w-8 h-8">
        <path d="M41.5 10a22 22 0 1 0 13 30 17.5 17.5 0 0 1-13-30z" fill="var(--accent-primary)" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { settings } = useCafeConfig();
  const [stats, setStats] = useState(null);
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yGlow = useTransform(scrollYProgress, [0, 1], [0, -70]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 55, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 55, damping: 15 });

  useEffect(() => {
    api.get("/reviews")
      .then((r) => {
        if (r.data.length) {
          const avg = r.data.reduce((s, x) => s + x.rating, 0) / r.data.length;
          setStats({ avg: avg.toFixed(1), count: r.data.length });
        }
      })
      .catch(() => {});
  }, []);

  const words = settings.cafe_name.trim().split(/\s+/);
  const lines = words.length > 1 ? [words[0], words.slice(1).join(" ")] : [settings.cafe_name];
  const mp = moonPhase();

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section ref={ref} id="top" className="relative min-h-screen flex items-center pt-32 pb-20 px-5 sm:px-10 lg:px-16 overflow-hidden">
      <motion.div style={{ y: yGlow }} className="spotlight w-[560px] h-[560px] -top-40 -left-40" aria-hidden="true" />
      <div className="spotlight w-[420px] h-[420px] bottom-0 right-1/4" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-16 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3" data-testid="hero-moon-phase">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
            {mp.name} · {mp.illum}% luminous · Torréfaction Artisanale
          </p>

          <h1
            className="font-serif-d text-6xl sm:text-7xl lg:text-[6.5rem] leading-[0.92] mt-7"
            data-testid="hero-dynamic-cafe-name"
          >
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 0 ? "italic font-light" : "font-semibold"}`}
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.15, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-md text-secondary text-base sm:text-lg leading-relaxed" data-testid="hero-dynamic-tagline">
            {settings.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="btn-primary" data-testid="hero-cta-menu" onClick={() => scrollToSection("menu")}>
              Explore the Carte
            </button>
            <button className="btn-ghost" data-testid="hero-cta-book" onClick={() => scrollToSection("reserve")}>
              Book a Curated Table
            </button>
          </div>

          {stats && (
            <div className="mt-12 flex items-center gap-3">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.round(stats.avg) ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="font-mono-d text-xs text-secondary tracking-wide" data-testid="hero-rating-badge">
                {stats.avg} / 5 from {stats.count} connoisseurs
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 relative" onMouseMove={onMove} onMouseLeave={reset} style={{ perspective: 1200 }}>
          <motion.div style={{ y: yImg, rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
            <div className="arch-frame aspect-[3/4] max-w-md mx-auto relative" data-testid="hero-visual-card">
              <img src={HERO_IMG} alt="Barista pouring latte art at Café Lunaire" className="img-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <p className="absolute bottom-5 right-6 text-right max-w-[60%] font-mono-d text-[0.65rem] tracking-[0.2em] uppercase text-white/85">
                Slow pour · single origin · half-moon crema
              </p>
            </div>

            <div className="absolute -bottom-8 -left-4 sm:-left-10 card-surface rounded-2xl px-5 py-4 shadow-2xl" style={{ transform: "translateZ(50px)" }}>
              <p className="eyebrow">Tonight's Pour</p>
              <p className="font-serif-d text-xl mt-1">Midnight Mocha</p>
              <p className="font-mono-d text-xs text-accent mt-1">70% Valrhona Noir</p>
            </div>

            <div className="absolute -top-10 -right-3 sm:-right-8" style={{ transform: "translateZ(70px)" }}>
              <OrbitBadge />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollToSection("menu")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-secondary hover:text-[var(--text-primary)] transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        aria-label="Scroll to menu"
        data-testid="hero-scroll-cue"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
        </svg>
      </motion.button>
    </section>
  );
}
