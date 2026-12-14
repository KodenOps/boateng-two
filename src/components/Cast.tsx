import { Counter, Reveal } from "./motion-bits";
import { TiltCard } from "./interactive";
import { Sheet, Tape } from "./paper";
import { cast } from "../lib/data";

export function Cast() {
  return (
    <section id="work" className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow flex items-center gap-2 text-berry">
            <span className="h-[2px] w-8 bg-berry" />
            Chapter 02 — the cast
          </p>
          <h2 className="type-display mt-4 text-[clamp(2.2rem,5.6vw,4.2rem)] text-ink">
            Three brands. Three <span className="italic text-berry">turnarounds.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/65">
            Same girl, same scissors. Each brand needed a different story: one taught more,
            one felt warmer, one stepped into the light.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cast.map((c, i) => (
            <Reveal key={c.brand} delay={0.08 * i}>
              <TiltCard className="h-full">
                <Sheet
                  className={`h-full rounded-[1.5rem] p-3 ${i % 2 ? "rotate-[1.2deg]" : "rotate-[-1deg]"}`}
                  tilt={i % 2 ? 1.2 : -1}
                >
                  <Tape className={c.tape} label={c.tag} />

                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem]">
                    <img
                      src={c.image}
                      alt={c.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-cream/95 font-display text-sm font-semibold text-ink">
                      {c.index}
                    </span>
                  </div>

                  <div className="px-2 pb-2 pt-4">
                    <h3 className="font-display text-[1.55rem] font-semibold leading-tight text-ink">
                      {c.brand}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-berry">
                      {c.sector}
                    </p>
                    <p className="type-hand mt-1 text-lg leading-tight text-ink/55">{c.nickname}</p>

                    <div className="mt-4 space-y-2.5 text-[13px] leading-relaxed">
                      <p className="text-ink/55">
                        <span className="font-semibold text-ink/75">Before: </span>
                        {c.once}
                      </p>
                      <p className="text-ink/70">
                        <span className="font-semibold text-ink">After: </span>
                        {c.now}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-dashed border-ink/15 pt-4">
                      {c.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="rounded-lg bg-cream-deep/70 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/60"
                        >
                          <span className="mr-1 font-display text-base font-bold normal-case tracking-normal text-berry">
                            <Counter value={m.value} suffix={m.suffix} />
                          </span>
                          {m.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </Sheet>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="type-hand text-2xl text-ink/60">
            and yes — the numbers are real, taken from the accounts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
