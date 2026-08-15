import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { GYM } from "../lib/data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12">
          <p className="font-heading text-[12px] tracking-[0.38em] uppercase text-neon">
            Contact & Location
          </p>
          <h2 className="mt-3 font-display text-5xl uppercase leading-[0.92] tracking-wide text-white md:text-7xl">
            Show up.
            <br />
            We’ll handle
            <br />
            the rest.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="border border-white/10 bg-charcoal p-7 md:p-9">
            <h3 className="font-heading text-xl tracking-[0.12em] uppercase text-white">
              Book a walkthrough
            </h3>
            <p className="mt-2 text-sm text-mute">
              Drop your details. A coach replies within one business hour.
            </p>

            {sent ? (
              <div className="mt-10 border border-neon/40 bg-neon/10 p-6">
                <p className="font-heading text-lg uppercase tracking-wide text-neon">
                  Locked in.
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Your trial request is on the board. We’ll confirm your slot
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 text-xs font-heading tracking-[0.2em] uppercase text-white underline underline-offset-4"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label className="block">
                  <span className="mb-1.5 block font-heading text-[11px] tracking-[0.2em] uppercase text-mute">
                    Full name
                  </span>
                  <input
                    required
                    name="name"
                    className="w-full border border-white/12 bg-ink px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-neon"
                    placeholder="Jordan Hale"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-heading text-[11px] tracking-[0.2em] uppercase text-mute">
                    Phone
                  </span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="w-full border border-white/12 bg-ink px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-neon"
                    placeholder="(310) 555-0000"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-heading text-[11px] tracking-[0.2em] uppercase text-mute">
                    Goal
                  </span>
                  <select
                    name="goal"
                    className="w-full appearance-none border border-white/12 bg-ink px-4 py-3 text-sm text-white focus:border-neon"
                    defaultValue="strength"
                  >
                    <option value="strength">Build strength</option>
                    <option value="cut">Cut fat</option>
                    <option value="athlete">Athletic performance</option>
                    <option value="restart">Start from zero</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="w-full bg-neon py-3.5 font-heading text-sm tracking-[0.24em] uppercase text-ink transition hover:bg-white"
                >
                  Request Free Trial
                </button>
              </form>
            )}

            <div className="mt-10 grid gap-5 border-t border-white/10 pt-8">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 shrink-0 text-neon" size={18} />
                <div>
                  <p className="font-heading text-sm uppercase tracking-wide text-white">
                    {GYM.address}
                  </p>
                  <p className="text-sm text-mute">{GYM.city}</p>
                </div>
              </div>
              <a
                href={`tel:${GYM.phone}`}
                className="flex gap-3 transition hover:text-neon"
              >
                <Phone className="mt-0.5 shrink-0 text-neon" size={18} />
                <div>
                  <p className="font-heading text-sm uppercase tracking-wide text-white">
                    Call Us
                  </p>
                  <p className="text-sm text-mute">{GYM.phoneDisplay}</p>
                </div>
              </a>
              <div className="flex gap-3">
                <Mail className="mt-0.5 shrink-0 text-neon" size={18} />
                <div>
                  <p className="font-heading text-sm uppercase tracking-wide text-white">
                    {GYM.email}
                  </p>
                  <p className="text-sm text-mute">Membership & press</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 shrink-0 text-neon" size={18} />
                <div>
                  {GYM.hours.map((row) => (
                    <p key={row.day} className="text-sm text-white/80">
                      <span className="text-mute">{row.day}:</span> {row.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[460px] overflow-hidden border border-white/10 bg-steel">
            <iframe
              title="Iron Empire Gym location"
              src={GYM.mapEmbed}
              className="absolute inset-0 h-full w-full grayscale contrast-125 invert-[0.92] hue-rotate-15"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 border border-neon/40 bg-ink/90 p-4 backdrop-blur-sm">
              <p className="font-heading text-xs tracking-[0.28em] uppercase text-neon">
                Flagship Floor
              </p>
              <p className="mt-1 font-heading text-lg uppercase text-white">
                South Park · Downtown LA
              </p>
              <p className="text-sm text-mute">
                Two blocks from Crypto.com Arena. Street + garage parking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
