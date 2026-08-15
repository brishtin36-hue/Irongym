import { Facebook, Instagram, Youtube } from "lucide-react";
import { GYM } from "../lib/data";

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-charcoal">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <a href="#top" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center border border-neon/70">
              <img src="/images/logo-mark.png" alt="" className="h-8 w-8 object-contain" />
            </span>
            <span>
              <span className="block font-heading text-[11px] tracking-[0.32em] text-neon">
                IRON
              </span>
              <span className="block font-display text-2xl tracking-wide text-white">
                EMPIRE
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">
            A high-performance training house in Downtown Los Angeles. Built
            for people who want the work more than the excuse.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { href: GYM.socials.instagram, icon: Instagram, label: "Instagram" },
              { href: GYM.socials.facebook, icon: Facebook, label: "Facebook" },
              { href: GYM.socials.youtube, icon: Youtube, label: "YouTube" },
              { href: GYM.socials.x, icon: XIcon, label: "X" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="grid h-10 w-10 place-items-center border border-white/12 text-white/70 transition hover:border-neon hover:text-neon"
              >
                <item.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-heading text-xs tracking-[0.28em] uppercase text-neon">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href="#services" className="hover:text-neon">
                Services
              </a>
            </li>
            <li>
              <a href="#plans" className="hover:text-neon">
                Membership
              </a>
            </li>
            <li>
              <a href="#stories" className="hover:text-neon">
                Success Stories
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-neon">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-heading text-xs tracking-[0.28em] uppercase text-neon">
            Gym Hours
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {GYM.hours.map((row) => (
              <li key={row.day}>
                <span className="block text-white/40">{row.day}</span>
                {row.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-6 text-xs text-mute md:flex-row md:items-center md:px-8">
          <p>© {new Date().getFullYear()} Iron Empire Gym. All rights reserved.</p>
          <p className="font-heading tracking-[0.18em] uppercase">
            Designed by Marcus Hale
          </p>
        </div>
      </div>
    </footer>
  );
}
