import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Gift } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useCafeConfig } from "@/context/CafeConfigContext";
import GiftCard from "@/components/GiftCard";

export default function GiftNoteBuilder() {
  const { settings } = useCafeConfig();
  const [note, setNote] = useState({ recipient: "", message: "", sender: "" });
  const [busy, setBusy] = useState(false);
  const [savedUrl, setSavedUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => setNote({ ...note, [k]: e.target.value });

  const save = async () => {
    if (!note.recipient.trim() || !note.message.trim()) {
      toast.error("A recipient and a few sweet words are all we need.");
      return;
    }
    setBusy(true);
    try {
      const { data } = await api.post("/gift-notes", note);
      setSavedUrl(`${window.location.origin}/gift/${data.id}`);
      toast.success("Your note is sealed. Share the link with someone dear.");
    } catch (err) {
      toast.error("Could not seal the note — please try again.");
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(savedUrl);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Copy failed — long-press the link instead.");
    }
  };

  return (
    <section id="gift" className="relative py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-surface border-y bd-subtle" data-testid="gift-note-section">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="eyebrow">La Petite Lettre</p>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl leading-[1.02] mt-4">
            A sweet word, <em className="font-light">written by hand</em>
          </h2>
          <p className="mt-5 text-secondary leading-relaxed">
            Gifting a box of our cookies or reserving a celebration? Leave a note and we will
            write it in ink on paper, sealed in wax, tucked beside their favourite treat.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <label className="eyebrow block mb-2">For whom</label>
              <input className="field" placeholder="Amélie" maxLength={40} value={note.recipient} onChange={set("recipient")} data-testid="gift-recipient-input" />
            </div>
            <div>
              <label className="eyebrow block mb-2">Your sweet message</label>
              <textarea className="field resize-none" rows={4} maxLength={180} placeholder="You are my favourite kind of quiet…" value={note.message} onChange={set("message")} data-testid="gift-message-textarea" />
              <p className="font-mono-d text-[0.65rem] text-secondary mt-2">{note.message.length} / 180</p>
            </div>
            <div>
              <label className="eyebrow block mb-2">From</label>
              <input className="field" placeholder="yours, always" maxLength={40} value={note.sender} onChange={set("sender")} data-testid="gift-sender-input" />
            </div>

            <button onClick={save} disabled={busy} className="btn-primary w-full" data-testid="gift-save-button">
              <Gift size={16} /> {busy ? "Sealing…" : "Seal it in wax"}
            </button>

            {savedUrl && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-surface rounded-2xl p-4 flex items-center gap-3" data-testid="gift-share-link">
                <p className="font-mono-d text-[0.68rem] truncate flex-1 text-secondary">{savedUrl}</p>
                <button onClick={copy} className="btn-ghost !p-3 !rounded-xl" data-testid="gift-share-button" aria-label="Copy share link">
                  {copied ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
                </button>
              </motion.div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:sticky lg:top-28">
          <p className="eyebrow mb-5 flex items-center gap-2">Live preview — as it will be written</p>
          <GiftCard recipient={note.recipient} message={note.message} sender={note.sender} cafeName={settings.cafe_name} />
        </div>
      </div>
    </section>
  );
}
