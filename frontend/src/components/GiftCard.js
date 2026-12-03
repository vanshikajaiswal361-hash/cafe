export default function GiftCard({ recipient, message, sender, cafeName, testid = "gift-card-preview" }) {
  return (
    <div className="parchment relative rounded-2xl p-8 sm:p-10 text-[#3A2E26] rotate-[-1.5deg]" data-testid={testid}>
      {/* postal stamp */}
      <div className="absolute top-5 right-5 w-16 h-[4.2rem] border-2 border-dashed border-[#B08D5E] rounded-sm p-1.5 rotate-2 opacity-90" style={{ backgroundColor: "#FBF5E6" }}>
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <circle cx="32" cy="32" r="26" fill="none" stroke="#B08D5E" strokeWidth="1.5" strokeDasharray="2 3" />
          <path d="M41.5 14a18 18 0 1 0 10.5 26.5A15 15 0 0 1 41.5 14z" fill="#C89D54" />
          <circle cx="49" cy="15" r="1.6" fill="#B08D5E" />
        </svg>
      </div>

      <p className="font-mono-d text-[0.6rem] tracking-[0.3em] uppercase text-[#8A6D48]">Une petite lettre</p>

      <p className="font-hand-d text-3xl sm:text-4xl mt-6 leading-snug">
        Dear {recipient.trim() || "you"},
      </p>

      <p className={`font-hand-d text-2xl sm:text-3xl leading-relaxed mt-4 min-h-[7rem] ${message.trim() ? "" : "opacity-40 italic"}`}>
        {message.trim() || "Write something sweet and watch it appear here, in ink…"}
      </p>

      <p className="font-hand-d text-3xl mt-2 text-right">— {sender.trim() || "yours"}</p>

      <div className="flex items-end justify-between mt-8">
        <svg className="wax-seal w-16 h-16 -ml-1" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="24" fill="#8C2F39" />
          <circle cx="32" cy="32" r="19" fill="#9E3B44" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="#6E2129" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M32 20l3.2 7.4 8 .8-6 5.4 1.7 7.9L32 37.5l-6.9 4 1.7-7.9-6-5.4 8-.8z" fill="#E9C46A" />
        </svg>
        <p className="font-mono-d text-[0.6rem] tracking-[0.28em] uppercase text-[#8A6D48]">
          From {cafeName || "Café Lunaire"}
        </p>
      </div>
    </div>
  );
}
