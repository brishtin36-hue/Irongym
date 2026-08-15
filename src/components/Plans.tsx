import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { plans } from "../lib/data";

export default function Plans({ onJoin }: { onJoin: (plan: string) => void }) {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="plans" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-[12px] tracking-[0.38em] uppercase text-neon">
            Membership Plans
          </p>
          <h2 className="mt-3 font-display text-5xl uppercase leading-[0.92] tracking-wide text-white md:text-7xl">
            Pick your
            <br />
            empire tier
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm text-mute md:text-base">
            Cancel anytime. No contracts hiding in the fine print. Just
            relentless access to iron.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <span
            className={`font-heading text-xs tracking-[0.2em] uppercase ${
              yearly ? "text-mute" : "text-white"
            }`}
          >
            Monthly
          </span>
          <button
            type="button"
            onClick={() => setYearly((v) => !v)}
            className="relative h-8 w-14 border border-neon/50 bg-steel"
            aria-label="Toggle yearly billing"
          >
            <span
              className={`absolute top-1 h-6 w-6 bg-neon transition-all ${
                yearly ? "left-7" : "left-1"
              }`}
            />
          </button>
          <span
            className={`font-heading text-xs tracking-[0.2em] uppercase ${
              yearly ? "text-white" : "text-mute"
            }`}
          >
            Yearly
          </span>
          <span className="ml-1 bg-neon px-2 py-1 font-heading text-[10px] tracking-[0.16em] uppercase text-ink">
            Save 25%
          </span>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex flex-col border p-7 md:p-8 ${
                plan.featured
                  ? "border-neon bg-steel neon-glow lg:-translate-y-3"
                  : "border-white/10 bg-charcoal"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 bg-neon px-3 py-1 font-heading text-[10px] tracking-[0.22em] uppercase text-ink">
                  Most Chosen
                </span>
              )}
              <p className="font-heading text-[12px] tracking-[0.28em] uppercase text-neon">
                {plan.name}
              </p>
              <h3 className="mt-2 font-display text-3xl uppercase text-white">
                {plan.blurb}
              </h3>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-6xl leading-none text-white">
                  ${yearly ? plan.yearly : plan.monthly}
                </span>
                <span className="mb-2 font-heading text-xs tracking-[0.16em] uppercase text-mute">
                  / month
                </span>
              </div>
              <p className="mt-1 text-xs text-mute">
                {yearly
                  ? `Billed annually at $${plan.yearly * 12}`
                  : "Billed monthly. Switch anytime."}
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-neon"
                      strokeWidth={3}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onJoin(plan.name)}
                className={`mt-8 w-full py-3.5 font-heading text-sm tracking-[0.24em] uppercase transition ${
                  plan.featured
                    ? "bg-neon text-ink hover:bg-white"
                    : "border border-white/20 text-white hover:border-neon hover:text-neon"
                }`}
              >
                Claim {plan.name}
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
