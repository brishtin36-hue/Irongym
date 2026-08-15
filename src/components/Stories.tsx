import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { stories } from "../lib/data";

export default function Stories() {
  const [index, setIndex] = useState(0);
  const [split, setSplit] = useState(52);
  const story = stories[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % stories.length);
      setSplit(52);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const go = (dir: number) => {
    setIndex((i) => (i + dir + stories.length) % stories.length);
    setSplit(52);
  };

  return (
    <section id="stories" className="relative overflow-hidden bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-heading text-[12px] tracking-[0.38em] uppercase text-neon">
              Success Stories
            </p>
            <h2 className="mt-3 font-display text-5xl uppercase leading-[0.92] tracking-wide text-white md:text-7xl">
              Before.
              <br />
              After. Empire.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="grid h-12 w-12 place-items-center border border-white/15 text-white transition hover:border-neon hover:text-neon"
              aria-label="Previous story"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="grid h-12 w-12 place-items-center border border-white/15 text-white transition hover:border-neon hover:text-neon"
              aria-label="Next story"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="relative min-h-[420px] overflow-hidden border border-white/10 bg-ink md:min-h-[560px]">
              <img
                src={story.after}
                alt={`${story.name} after`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                <img
                  src={story.before}
                  alt={`${story.name} before`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <input
                type="range"
                min={8}
                max={92}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                className="absolute inset-0 z-20 cursor-ew-resize opacity-0"
                aria-label="Compare before and after"
              />
              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-neon"
                style={{ left: `${split}%` }}
              >
                <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center border border-neon bg-ink text-[10px] font-heading tracking-widest text-neon">
                  ||
                </span>
              </div>
              <span className="absolute top-4 left-4 z-10 bg-black/70 px-3 py-1 font-heading text-[11px] tracking-[0.22em] uppercase text-white">
                Before
              </span>
              <span className="absolute top-4 right-4 z-10 bg-neon px-3 py-1 font-heading text-[11px] tracking-[0.22em] uppercase text-ink">
                After
              </span>
            </div>

            <div className="flex flex-col justify-between border border-white/10 bg-steel p-7 md:p-10">
              <Quote className="text-neon" size={36} />
              <blockquote className="mt-6 font-heading text-2xl leading-snug text-white md:text-3xl">
                “{story.quote}”
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <img
                  src={story.avatar}
                  alt={story.name}
                  className="h-16 w-16 object-cover grayscale"
                />
                <div>
                  <p className="font-heading text-lg tracking-wide uppercase text-white">
                    {story.name}
                  </p>
                  <p className="text-sm text-mute">{story.role}</p>
                  <p className="mt-1 font-heading text-xs tracking-[0.18em] uppercase text-neon">
                    {story.result}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-center gap-2">
          {stories.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIndex(i);
                setSplit(52);
              }}
              className={`h-1.5 transition-all ${
                i === index ? "w-10 bg-neon" : "w-5 bg-white/20"
              }`}
              aria-label={`Show story ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
