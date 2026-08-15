import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#services", label: "Services" },
  { href: "#plans", label: "Membership" },
  { href: "#stories", label: "Stories" },
  { href: "#contact", label: "Location" },
];

export default function Navbar({ onJoin }: { onJoin: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-ink/95 backdrop-blur-md border-b border-white/8 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center border border-neon/70 bg-ink">
            <img
              src="/images/logo-mark.png"
              alt=""
              className="h-8 w-8 object-contain"
            />
          </span>
          <span className="leading-none">
            <span className="block font-heading text-[11px] tracking-[0.32em] text-neon">
              IRON
            </span>
            <span className="block font-display text-[22px] tracking-wide text-white">
              EMPIRE
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-[13px] tracking-[0.22em] uppercase text-white/70 transition hover:text-neon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={onJoin}
            className="bg-neon px-5 py-2.5 font-heading text-[13px] tracking-[0.22em] uppercase text-ink transition hover:bg-white"
          >
            Join Now
          </button>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center border border-white/15 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-white/8 bg-ink md:hidden"
          >
            <nav className="flex flex-col px-5 py-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/8 py-4 font-heading text-lg tracking-[0.18em] uppercase text-white"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onJoin();
                }}
                className="mt-6 bg-neon py-3.5 font-heading text-sm tracking-[0.22em] uppercase text-ink"
              >
                Join Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
