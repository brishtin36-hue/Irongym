import { Dumbbell, Flame, Shield, Timer } from "lucide-react";
import { schedule } from "../lib/data";

const pillars = [
  {
    icon: Dumbbell,
    title: "Serious Iron",
    copy: "Competition platforms, calibrated plates, and racks that never sit empty because we overbuilt the floor.",
  },
  {
    icon: Flame,
    title: "Coaches Who Push",
    copy: "Former athletes and certified strength coaches. They write programs. They call you out. They celebrate PRs.",
  },
  {
    icon: Timer,
    title: "Open When You Are",
    copy: "Doors at 6 AM. Lights till 10 PM. Elite members walk in whenever the work calls.",
  },
  {
    icon: Shield,
    title: "Zero Soft Culture",
    copy: "Clean floors. Loud playlists. No posing mirrors blocking the squat racks. Respect the iron.",
  },
];

export default function WhyUs({ onJoin }: { onJoin: () => void }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[420px] lg:min-h-[640px]">
          <img
            src="/images/gym-interior.jpg"
            alt="Iron Empire training floor"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/20 via-transparent to-ink lg:bg-gradient-to-r lg:from-transparent lg:to-ink" />
          <div className="absolute bottom-6 left-6 border border-neon/50 bg-ink/80 px-4 py-3 backdrop-blur-sm">
            <p className="font-heading text-[11px] tracking-[0.28em] uppercase text-neon">
              18,000 SQ FT
            </p>
            <p className="font-display text-2xl uppercase text-white">
              Downtown Flagship
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-5 py-16 md:px-12 md:py-20">
          <p className="font-heading text-[12px] tracking-[0.38em] uppercase text-neon">
            Why Iron Empire
          </p>
          <h2 className="mt-3 font-display text-5xl uppercase leading-[0.92] tracking-wide text-white md:text-6xl">
            This is not
            <br />
            a boutique.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-mute md:text-base">
            We built a house for people who want to be dangerous in the best
            way — stronger, leaner, harder to break.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map((item) => (
              <div key={item.title} className="border border-white/8 bg-steel p-5">
                <item.icon className="text-neon" size={22} />
                <h3 className="mt-3 font-heading text-lg uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{item.copy}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onJoin}
            className="mt-10 w-fit bg-neon px-8 py-3.5 font-heading text-sm tracking-[0.24em] uppercase text-ink transition hover:bg-white"
          >
            Start Elite Trial
          </button>
        </div>
      </div>

      <div className="border-t border-white/8 bg-charcoal">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:px-8">
          <p className="shrink-0 font-heading text-[11px] tracking-[0.3em] uppercase text-neon">
            Today on the floor
          </p>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {schedule.map((slot) => (
              <div
                key={slot.time + slot.name}
                className="flex shrink-0 items-center gap-3 border border-white/10 bg-ink px-4 py-2"
              >
                <span className="font-display text-lg text-white">{slot.time}</span>
                <span className="h-6 w-px bg-white/15" />
                <div>
                  <p className="font-heading text-xs tracking-wide uppercase text-white">
                    {slot.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-mute">
                    {slot.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
