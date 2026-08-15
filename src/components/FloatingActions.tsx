import { MessageCircle, Phone } from "lucide-react";
import { GYM } from "../lib/data";

export default function FloatingActions() {
  const message = encodeURIComponent(
    "Hey Iron Empire — I want to book a free trial session."
  );

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3 md:right-6 md:bottom-6">
      <a
        href={`tel:${GYM.phone}`}
        className="group flex items-center justify-end gap-3"
        aria-label="Call Iron Empire Gym"
      >
        <span className="hidden border border-white/10 bg-ink/90 px-3 py-1.5 font-heading text-[11px] tracking-[0.2em] uppercase text-white opacity-0 shadow-xl backdrop-blur-sm transition group-hover:opacity-100 sm:block">
          Call Us
        </span>
        <span className="grid h-14 w-14 place-items-center border border-white/15 bg-steel text-white shadow-2xl transition hover:border-neon hover:text-neon">
          <Phone size={20} />
        </span>
      </a>
      <a
        href={`https://wa.me/${GYM.whatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-3 bg-[#25D366] px-4 py-3 text-ink shadow-[0_12px_40px_rgba(37,211,102,0.35)] transition hover:bg-[#6dff9a]"
      >
        <MessageCircle size={20} fill="currentColor" />
        <span className="font-heading text-[12px] tracking-[0.16em] uppercase">
          Book a Free Trial
        </span>
      </a>
    </div>
  );
}
