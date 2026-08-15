import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { GYM, stats } from "../lib/data";

export default function Hero({ onJoin }: { onJoin: () => void }) {
  return (
    <section id="top" className="relative min-h-svh overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero.jpg"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.55)_0%,rgba(7,7,7,0.35)_35%,rgba(7,7,7,0.82)_78%,#070707_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,7,7,0.55)_100%)]" />
        <div className="noise-overlay" />
      </div>

      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-5 pb-10 pt-32 md:px-8 md:pb-14">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-5 inline-flex w-fit items-center gap-3 border border-neon/40 bg-neon/10 px-3 py-1.5 font-heading text-[11px] tracking-[0.32em] uppercase text-neon"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
          {GYM.city} · Open 6AM–10PM
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="max-w-5xl font-display text-[14vw] leading-[0.86] tracking-wide text-white uppercase sm:text-7xl md:text-8xl lg:text-[7.4rem]"
        >
          Transform
          <br />
          Your Body,
          <br />
          <span className="text-neon neon-text">Transform</span>
          <br />
          Your Life
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          No gimmicks. No spa-day fitness. Just iron, sweat, and a coaching staff
          that will not let you stay the same.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={onJoin}
            className="bg-neon px-8 py-4 font-heading text-sm tracking-[0.28em] uppercase text-ink transition hover:bg-white"
          >
            Join Now
          </button>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 border border-white/20 px-8 py-4 font-heading text-sm tracking-[0.28em] uppercase text-white transition hover:border-neon hover:text-neon"
          >
            <Play size={14} fill="currentColor" />
            Tour the floor
          </a>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-ink/80 px-4 py-5 backdrop-blur-sm md:px-6"
            >
              <div className="font-display text-3xl text-neon md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 font-heading text-[11px] tracking-[0.22em] uppercase text-white/55">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <a
          href="#services"
          className="absolute bottom-8 right-8 hidden items-center gap-2 font-heading text-[11px] tracking-[0.28em] uppercase text-white/50 transition hover:text-neon md:inline-flex"
        >
          Scroll
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
