import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, X } from "lucide-react";
import { toast } from "sonner";
import api, { formatApiErrorDetail } from "@/lib/api";
import { formatDate } from "@/lib/util";

function Stars({ value, onChange, size = 16 }) {
  const [hover, setHover] = useState(0);
  const active = hover || value;
  return (
    <div className="flex gap-1" data-testid="review-star-rating-input">
      {Array.from({ length: 5 }).map((_, i) => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHover(i + 1)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange && onChange(i + 1)}
          className="text-gold transition-transform duration-200 hover:scale-125"
          aria-label={`${i + 1} star`}
        >
          <Star size={size} fill={i < active ? "currentColor" : "none"} />
        </button>
      ))}
    </div>
  );
}

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [menu, setMenu] = useState([]);
  const [open, setOpen] = useState(false);
  const [preselect, setPreselect] = useState("");
  const [form, setForm] = useState({ item_id: "", item_name: "", author: "", rating: 0, comment: "" });
  const [busy, setBusy] = useState(false);

  const loadReviews = () => api.get("/reviews").then((r) => setReviews(r.data)).catch(() => {});

  useEffect(() => {
    loadReviews();
    api.get("/menu").then((r) => setMenu(r.data)).catch(() => {});
    const openWith = (e) => {
      const d = e.detail || {};
      setPreselect(d.item_name || "");
      setForm((f) => ({ ...f, item_id: d.item_id || "", item_name: d.item_name || "", rating: 0, comment: "" }));
      setOpen(true);
    };
    window.addEventListener("open-review", openWith);
    return () => window.removeEventListener("open-review", openWith);
  }, []);

  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.item_name) return toast.error("Choose the item you are rating");
    if (!form.rating) return toast.error("How many stars was it?");
    setBusy(true);
    try {
      await api.post("/reviews", form);
      setOpen(false);
      setForm({ item_id: "", item_name: "", author: "", rating: 0, comment: "" });
      setPreselect("");
      toast.success("Merci — your review is live.");
      loadReviews();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="reviews" className="relative py-24 sm:py-32 px-5 sm:px-10 lg:px-16" data-testid="customer-reviews-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <p className="eyebrow">Les Avis</p>
            <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl leading-[1.02] mt-4">
              Loved <em className="font-light">under moonlight</em>
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex items-center gap-5 card-surface rounded-2xl px-6 py-4">
              <p className="font-serif-d text-5xl leading-none" data-testid="reviews-average-rating">{avg || "—"}</p>
              <div>
                <Stars value={Math.round(avg || 0)} size={13} />
                <p className="font-mono-d text-[0.65rem] text-secondary mt-1.5">{reviews.length} verified reviews</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.article
              key={r.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="card-surface hover-lift rounded-2xl p-6 flex flex-col"
              data-testid={`review-card-${r.id}`}
            >
              <div className="flex items-center justify-between gap-3">
                <Stars value={r.rating} size={13} />
                <span className="chip">{r.item_name}</span>
              </div>
              <p className="text-secondary leading-relaxed text-sm mt-4 flex-1">"{r.comment}"</p>
              <div className="mt-5 pt-4 border-t bd-subtle flex items-center justify-between">
                <p className="font-serif-d text-lg">{r.author}</p>
                <p className="font-mono-d text-[0.65rem] text-secondary">{formatDate(r.created_at)}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="btn-primary" onClick={() => { setPreselect(""); setForm({ item_id: "", item_name: "", author: "", rating: 0, comment: "" }); setOpen(true); }} data-testid="btn-open-review-modal">
            Leave a Review
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            data-testid="review-modal-overlay"
          >
            <motion.form
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={submit}
              className="card-surface rounded-3xl p-7 sm:p-9 w-full max-w-lg"
              data-testid="review-modal"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="eyebrow">Les Avis</p>
                  <h3 className="font-serif-d text-3xl mt-1">Rate your moment</h3>
                </div>
                <button type="button" onClick={() => setOpen(false)} className="p-2 text-secondary hover:text-[var(--text-primary)]" aria-label="Close" data-testid="review-modal-close">
                  <X size={20} />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="eyebrow block mb-2">Which item</label>
                  <select
                    className="field"
                    value={preselect || form.item_name}
                    onChange={(e) => {
                      const item = menu.find((m) => m.name === e.target.value);
                      setForm({ ...form, item_name: e.target.value, item_id: item ? item.id : "" });
                      setPreselect("");
                    }}
                    data-testid="review-item-dropdown"
                  >
                    <option value="" disabled>Choose from the carte</option>
                    {menu.map((m) => <option key={m.id} value={m.name}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="eyebrow block mb-2">Your stars</label>
                  <Stars value={form.rating} onChange={(r) => setForm({ ...form, rating: r })} size={26} />
                </div>
                <div>
                  <label className="eyebrow block mb-2">Your name</label>
                  <input className="field" placeholder="Anonymous is fine too" maxLength={40} value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} data-testid="review-author-input" />
                </div>
                <div>
                  <label className="eyebrow block mb-2">Your words</label>
                  <textarea className="field resize-none" rows={3} maxLength={300} required placeholder="What did the moon pour for you?" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} data-testid="review-comment-textarea" />
                </div>
                <button type="submit" className="btn-primary w-full" disabled={busy} data-testid="review-form-submit-button">
                  {busy ? "Sending…" : "Post Review"}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
