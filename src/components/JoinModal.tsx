import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { GYM, plans } from "../lib/data";

export default function JoinModal({
  open,
  plan,
  onClose,
}: {
  open: boolean;
  plan: string;
  onClose: () => void;
}) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (open) setDone(false);
  }, [open, plan]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-white/10 bg-charcoal p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-heading text-[11px] tracking-[0.3em] uppercase text-neon">
                  Enlist
                </p>
                <h3 className="mt-1 font-display text-3xl uppercase text-white">
                  Join Iron Empire
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center border border-white/12 text-white hover:border-neon hover:text-neon"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {done ? (
              <div className="mt-8 border border-neon/40 bg-neon/10 p-5">
                <p className="font-heading text-xl uppercase text-neon">
                  You’re on the roster.
                </p>
                <p className="mt-2 text-sm text-white/75">
                  A membership advisor will confirm your {plan || "selected"}{" "}
                  plan and first session within the hour.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 bg-neon px-5 py-3 font-heading text-xs tracking-[0.22em] uppercase text-ink"
                >
                  Back to the floor
                </button>
              </div>
            ) : (
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
              >
                <label className="block">
                  <span className="mb-1.5 block font-heading text-[11px] tracking-[0.2em] uppercase text-mute">
                    Plan
                  </span>
                  <select
                    name="plan"
                    defaultValue={plan || "Pro"}
                    className="w-full appearance-none border border-white/12 bg-ink px-4 py-3 text-sm text-white focus:border-neon"
                  >
                    {plans.map((item) => (
                      <option key={item.id}>{item.name}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-heading text-[11px] tracking-[0.2em] uppercase text-mute">
                    Name
                  </span>
                  <input
                    required
                    className="w-full border border-white/12 bg-ink px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-neon"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-heading text-[11px] tracking-[0.2em] uppercase text-mute">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    className="w-full border border-white/12 bg-ink px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-neon"
                    placeholder="you@email.com"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full bg-neon py-3.5 font-heading text-sm tracking-[0.24em] uppercase text-ink hover:bg-white"
                >
                  Lock My Membership
                </button>
                <a
                  href={`https://wa.me/${GYM.whatsapp}?text=${encodeURIComponent(
                    `I want to join the ${plan || "Pro"} plan.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center font-heading text-[11px] tracking-[0.2em] uppercase text-mute hover:text-neon"
                >
                  Or message us on WhatsApp
                </a>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
