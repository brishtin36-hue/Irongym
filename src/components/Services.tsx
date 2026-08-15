import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "../lib/data";

export default function Services() {
  return (
    <section id="services" className="relative bg-charcoal py-24 md:py-32">
      <div className="steel-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="font-heading text-[12px] tracking-[0.38em] uppercase text-neon">
              Our Services
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl uppercase leading-[0.92] tracking-wide text-white md:text-7xl">
              Built for
              <br />
              the obsessed
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-mute md:text-base">
            Four arenas. One standard. Whether you lift, sprint, or fight the
            clock — this is where the work actually happens.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08 }}
              className="group relative min-h-[420px] overflow-hidden border border-white/8 bg-steel"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
              <div className="relative flex h-full min-h-[420px] flex-col justify-end p-6 md:p-8">
                <span className="mb-3 font-heading text-[11px] tracking-[0.32em] uppercase text-neon">
                  0{i + 1} / {service.kicker}
                </span>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-4xl uppercase tracking-wide text-white md:text-5xl">
                    {service.title}
                  </h3>
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-neon/40 text-neon transition group-hover:bg-neon group-hover:text-ink">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                  {service.copy}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="border border-white/15 bg-black/40 px-3 py-1 font-heading text-[11px] tracking-[0.16em] uppercase text-white/80 backdrop-blur-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
