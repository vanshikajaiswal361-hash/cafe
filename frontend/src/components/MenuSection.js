import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import api from "@/lib/api";
import { CATEGORIES, formatPrice } from "@/lib/util";
import { useCafeConfig } from "@/context/CafeConfigContext";

const MENU_IMG = "https://images.unsplash.com/photo-1563311977-d285756282dc?crop=entropy&cs=srgb&fm=jpg&q=85";

export default function MenuSection() {
  const { settings } = useCafeConfig();
  const [items, setItems] = useState([]);
  const [cat, setCat] = useState("coffee");

  useEffect(() => {
    api.get("/menu").then((r) => setItems(r.data)).catch(() => {});
  }, []);

  const counts = useMemo(() => {
    const c = {};
    items.forEach((i) => { c[i.category] = (c[i.category] || 0) + 1; });
    return c;
  }, [items]);

  const visible = items.filter((i) => i.category === cat);

  const rate = (item) => {
    window.dispatchEvent(new CustomEvent("open-review", { detail: { item_id: item.id, item_name: item.name } }));
  };

  return (
    <section id="menu" className="relative py-24 sm:py-32 px-5 sm:px-10 lg:px-16" data-testid="cafe-menu-section">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">La Carte</p>
            <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl leading-[1.02] mt-4">
              Composed under <em className="font-light">moonlight</em>
            </h2>
            <p className="mt-5 text-secondary leading-relaxed max-w-sm">
              Coffee, mocha, botanical infusions, breads of patient fermentation, cookies and
              small plated moments — everything priced like a promise.
            </p>

            <div className="mt-8 arch-frame aspect-[4/5] max-w-sm relative">
              <img src={MENU_IMG} alt="Rosetta latte art in a ceramic cup" className="img-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-6 right-6 font-mono-d text-[0.62rem] tracking-[0.2em] uppercase text-white/85">
                The rosetta — poured, never printed
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex flex-wrap gap-2.5 mb-10" data-testid="menu-category-tabs">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`tab-btn ${cat === c.id ? "active" : ""}`}
                data-testid={`menu-tab-${c.id}`}
              >
                {c.label} <span className="font-mono-d opacity-60 text-[0.65rem]">{counts[c.id] || 0}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              {visible.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-2xl px-4 sm:px-5 py-5 transition-colors duration-300 hover:bg-surface"
                  data-testid={`menu-item-${item.id}`}
                >
                  <div className="flex items-baseline">
                    <h3 className="font-serif-d text-xl sm:text-2xl">
                      {item.name}
                      {item.signature && (
                        <span className="text-gold inline-flex align-middle ml-2" title="Signature pour">
                          <Star size={14} fill="currentColor" />
                        </span>
                      )}
                    </h3>
                    <span className="dot-leader" />
                    <span className="font-mono-d text-base sm:text-lg text-accent tracking-tight whitespace-nowrap" data-testid={`menu-price-${item.id}`}>
                      {formatPrice(item.price, settings.currency)}
                    </span>
                  </div>
                  <p className="text-secondary text-sm mt-1.5 leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    {item.origin && <span className="chip">{item.origin}</span>}
                    <button
                      onClick={() => rate(item)}
                      className="font-mono-d text-[0.65rem] tracking-[0.18em] uppercase text-secondary hover:text-accent transition-colors underline-offset-4 hover:underline"
                      data-testid={`menu-rate-${item.id}`}
                    >
                      Rate it
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
