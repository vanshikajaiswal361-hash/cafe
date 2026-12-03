import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Sparkles } from "lucide-react";
import api from "@/lib/api";
import { CELEBRATIONS } from "@/lib/util";
import { useCafeConfig } from "@/context/CafeConfigContext";

const INTERIOR_IMG = "https://images.unsplash.com/photo-1759960034444-99fc2da398bc?crop=entropy&cs=srgb&fm=jpg&q=85";

const TIME_SLOTS = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30", "21:00"];

export default function TableReservation() {
  const { settings } = useCafeConfig();
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", guests: 2, location_id: "", note: "" });
  const [celebrate, setCelebrate] = useState(false);
  const [celebration, setCelebration] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const today = new Date().toISOString().slice(0, 10);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post("/reservations", {
        ...form,
        guests: Number(form.guests),
        celebration: celebrate ? celebration : "",
      });
      setDone(data);
    } catch (err) {
      alert(err.response?.data?.detail || "Could not reserve — please try again");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="reserve" className="relative py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-surface border-y bd-subtle" data-testid="table-reservation-section">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Réserver</p>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl leading-[1.02] mt-4">
            A table beneath <em className="font-light">the moon</em>
          </h2>
          <p className="mt-5 text-secondary leading-relaxed max-w-md">
            Tell us when, and we will have the candle lit, the crumb right, and — if you wish —
            a small celebration arranged by hand before you arrive.
          </p>

          <div className="mt-9 rounded-3xl overflow-hidden border bd-subtle">
            <img src={INTERIOR_IMG} alt="Warm candlelit cafe interior" className="img-cover aspect-[4/3]" />
          </div>

          <div className="mt-8 card-surface hover-lift rounded-2xl p-6">
            <p className="eyebrow flex items-center gap-2"><Sparkles size={13} /> Curated Celebrations</p>
            <ul className="mt-4 space-y-3">
              {CELEBRATIONS.map((c) => (
                <li key={c.id} className="flex gap-3 text-sm">
                  <span className="font-mono-d text-accent mt-0.5">◦</span>
                  <span><span className="font-semibold">{c.label}</span> — <span className="text-secondary">{c.desc}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {done ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-surface rounded-3xl p-10 h-full flex flex-col items-center justify-center text-center"
              data-testid="reserve-confirmation"
            >
              <div className="w-16 h-16 rounded-full bg-badge border bd-subtle flex items-center justify-center">
                <CalendarDays size={26} className="text-accent" />
              </div>
              <h3 className="font-serif-d text-3xl mt-6">Your table is wished for</h3>
              <p className="text-secondary mt-3 max-w-sm leading-relaxed">
                Merci, {done.name}. We will confirm on {done.phone} shortly.
              </p>
              <div className="mt-6 font-mono-d text-xs text-secondary space-y-1 bg-surface rounded-2xl px-6 py-4 border bd-subtle">
                <p>{done.date} · {done.time} · {done.guests} guest{done.guests > 1 ? "s" : ""}</p>
                {done.location_name && <p>{done.location_name}</p>}
                {done.celebration && <p className="text-accent">✦ {done.celebration}</p>}
                {done.note && <p className="italic">"{done.note}"</p>}
              </div>
              <button className="btn-ghost mt-8" onClick={() => { setDone(null); setCelebrate(false); setCelebration(""); }}>
                Book another table
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="card-surface rounded-3xl p-7 sm:p-10" data-testid="table-reserve-form">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="eyebrow block mb-2">Your name</label>
                  <input className="field" required placeholder="Amélie" value={form.name} onChange={set("name")} data-testid="reserve-name-input" />
                </div>
                <div>
                  <label className="eyebrow block mb-2">Phone</label>
                  <input className="field" required placeholder="+91 ..." value={form.phone} onChange={set("phone")} data-testid="reserve-phone-input" />
                </div>
                <div>
                  <label className="eyebrow block mb-2">Date</label>
                  <input className="field" type="date" required min={today} value={form.date} onChange={set("date")} data-testid="reserve-date-picker" />
                </div>
                <div>
                  <label className="eyebrow block mb-2">Time</label>
                  <select className="field" required value={form.time} onChange={set("time")} data-testid="reserve-time-slot">
                    <option value="" disabled>Choose an hour</option>
                    {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="eyebrow block mb-2">Guests</label>
                  <select className="field" value={form.guests} onChange={set("guests")} data-testid="reserve-guest-count">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} guest{i > 0 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="eyebrow block mb-2">Boutique</label>
                  {settings.show_locations ? (
                    <LocationSelect value={form.location_id} onChange={set("location_id")} />
                  ) : (
                    <input className="field" disabled value="Single boutique" />
                  )}
                </div>
              </div>

              <div className="mt-7 border bd-subtle rounded-2xl p-5 bg-surface">
                <label className="flex items-center gap-3 cursor-pointer" data-testid="reserve-celebration-toggle">
                  <input type="checkbox" checked={celebrate} onChange={(e) => setCelebrate(e.target.checked)} className="w-4 h-4 accent-[var(--accent-primary)]" />
                  <span className="font-serif-d text-xl">Curate a celebration for us</span>
                </label>
                {celebrate && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 grid sm:grid-cols-2 gap-3">
                    {CELEBRATIONS.map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => setCelebration(c.id)}
                        data-testid="reserve-celebration-type"
                        className={`text-left rounded-xl px-4 py-3 border transition-all duration-300 ${celebration === c.id ? "border-[var(--accent-primary)] bg-[var(--accent-glow)]" : "bd-subtle hover:border-[var(--border-prominent)]"}`}
                      >
                        <p className="text-sm font-semibold">{c.label}</p>
                        <p className="text-xs text-secondary mt-0.5">{c.desc}</p>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              <div className="mt-7">
                <label className="eyebrow block mb-2">A sweet note for your table (optional)</label>
                <textarea className="field resize-none" rows={3} maxLength={220} placeholder="Maybe a little candle for her birthday…" value={form.note} onChange={set("note")} data-testid="reserve-sweet-note" />
              </div>

              <button type="submit" className="btn-primary w-full mt-8" disabled={busy} data-testid="reserve-submit-button">
                {busy ? "Reserving…" : "Reserve the Evening"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function LocationSelect({ value, onChange }) {
  const [locs, setLocs] = useState([]);
  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/locations`)
      .then((r) => r.json())
      .then(setLocs)
      .catch(() => {});
  }, []);
  return (
    <select className="field" value={value} onChange={onChange} data-testid="reserve-location-select">
      <option value="">No preference</option>
      {locs.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
    </select>
  );
}
