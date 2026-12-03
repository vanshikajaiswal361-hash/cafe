import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import api from "@/lib/api";

export default function FranchiseLocator() {
  const [locs, setLocs] = useState([]);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/locations").then((r) => setLocs(r.data)).catch(() => {});
  }, []);

  const findNearest = () => {
    setError("");
    if (!navigator.geolocation) {
      setError("Geolocation is not available — choose a boutique manually.");
      return;
    }
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { data } = await api.get("/locations/nearest", { params: { lat: pos.coords.latitude, lng: pos.coords.longitude } });
          setSelected(data);
        } catch {
          setError("Could not locate — choose a boutique manually.");
        } finally {
          setBusy(false);
        }
      },
      () => {
        setBusy(false);
        setError("Location access declined — choose a boutique manually.");
      },
      { timeout: 10000 }
    );
  };

  const pickManual = (id) => {
    setError("");
    const loc = locs.find((l) => l.id === id);
    setSelected(loc || null);
  };

  return (
    <section id="locations" className="relative py-24 sm:py-32 px-5 sm:px-10 lg:px-16" data-testid="franchise-locator-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Nos Boutiques</p>
            <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl leading-[1.02] mt-4">
              Find your nearest <em className="font-light">moonlit corner</em>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3">
            <button className="btn-primary flex-1" onClick={findNearest} disabled={busy} data-testid="btn-find-nearest-cafe">
              <Navigation size={16} /> {busy ? "Finding…" : "Use my location"}
            </button>
            <select className="field flex-1 !py-3" onChange={(e) => pickManual(e.target.value)} value="" data-testid="select-manual-franchise">
              <option value="" disabled>Select manually</option>
              {locs.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
        </div>

        {error && (
          <p className="font-mono-d text-xs text-accent mb-6" data-testid="locator-error">{error}</p>
        )}

        {selected ? (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="card-surface hover-lift rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-8"
            data-testid="franchise-detail-card"
          >
            <div className="w-14 h-14 rounded-full bg-badge border bd-subtle flex items-center justify-center shrink-0">
              <MapPin size={22} className="text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="font-serif-d text-3xl">{selected.name}</h3>
              <p className="text-secondary mt-2">{selected.address}</p>
              <div className="flex flex-wrap gap-4 mt-4 font-mono-d text-xs text-secondary">
                {selected.hours && <span className="flex items-center gap-1.5"><Clock size={13} /> {selected.hours}</span>}
                {selected.phone && <span className="flex items-center gap-1.5"><Phone size={13} /> {selected.phone}</span>}
              </div>
            </div>
            <div className="flex flex-col sm:items-end gap-3">
              {selected.distance_km !== undefined && (
                <span className="chip text-accent">{selected.distance_km} km away</span>
              )}
              <a
                className="btn-ghost !py-2.5 !px-5 text-xs"
                href={`https://www.google.com/maps?q=${selected.lat},${selected.lng}`}
                target="_blank"
                rel="noreferrer"
                data-testid="franchise-directions-link"
              >
                Get directions
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="border border-dashed bd-prominent rounded-3xl p-10 text-center" data-testid="locator-empty-state">
            <p className="font-serif-d italic text-2xl text-secondary">Share your coordinates, or pick a boutique from the list.</p>
            <p className="font-mono-d text-xs text-secondary mt-3 tracking-widest uppercase">We will pour the nearest one for you</p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {locs.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelected(l)}
              className={`card-surface hover-lift rounded-2xl p-5 text-left transition-colors ${selected?.id === l.id ? "border-[var(--accent-primary)]" : ""}`}
              data-testid={`franchise-card-${l.id}`}
            >
              <p className="font-serif-d text-lg">{l.name}</p>
              <p className="text-xs text-secondary mt-1">{l.area}</p>
              <p className="font-mono-d text-[0.65rem] text-secondary mt-3">{l.hours}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
