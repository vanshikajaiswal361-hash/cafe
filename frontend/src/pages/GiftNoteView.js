import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MoonStar } from "lucide-react";
import GiftCard from "@/components/GiftCard";
import { useCafeConfig } from "@/context/CafeConfigContext";

export default function GiftNoteView() {
  const { id } = useParams();
  const { settings } = useCafeConfig();
  const [note, setNote] = useState(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/gift-notes/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { setNote(d); setState("ok"); })
      .catch(() => setState("gone"));
  }, [id]);

  return (
    <div className="min-h-screen bg-base tx-primary flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden">
      <div className="spotlight w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2" aria-hidden="true" />
      <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-sm text-secondary hover:text-[var(--text-primary)] transition-colors" data-testid="gift-view-back">
        <ArrowLeft size={16} /> Back to the café
      </Link>

      {state === "loading" && <p className="font-hand-d text-3xl text-secondary">unfolding the letter…</p>}

      {state === "gone" && (
        <div className="text-center" data-testid="gift-note-missing">
          <MoonStar size={40} className="text-accent mx-auto" />
          <h1 className="font-serif-d text-4xl mt-5">This note has drifted away</h1>
          <p className="text-secondary mt-3">The link may be old, or the letter was never sealed.</p>
        </div>
      )}

      {state === "ok" && note && (
        <motion.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-lg">
          <p className="eyebrow text-center mb-8">A note from {settings.cafe_name}</p>
          <GiftCard recipient={note.recipient} message={note.message} sender={note.sender} cafeName={settings.cafe_name} testid="gift-note-shared" />
        </motion.div>
      )}
    </div>
  );
}
