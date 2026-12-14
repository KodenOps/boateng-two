import { Reveal } from "./motion-bits";
import { powerIcons, ArrowRight, Spark } from "./Icons";
import { powers } from "../lib/data";

export function Powers() {
  return (
    <section id="powers" className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-2 text-berry">
              <span className="h-[2px] w-8 bg-berry" />
              Chapter 03 — the powers
            </p>
            <h2 className="type-display mt-4 text-[clamp(2.2rem,5.6vw,4.2rem)] text-ink">
              What I bring to the table
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            Five tools, one goal: make the brand impossible to ignore, and easy to love.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {powers.map((p, i) => {
            const Icon = powerIcons[p.icon];
            const wide = i === 0;
            return (
              <Reveal key={p.title} delay={0.06 * i} className={wide ? "sm:col-span-2" : ""}>
                <article
                  className={`group relative h-full overflow-hidden rounded-[1.4rem] border border-ink/10 p-6 shadow-[6px_7px_0_0_rgba(42,16,48,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[9px_11px_0_0_rgba(42,16,48,0.16)] ${p.color} paper-grain`}
                >
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-ink/10 bg-cream/80 text-ink transition-transform duration-500 group-hover:-rotate-12">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-display text-4xl font-semibold text-ink/15">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{p.title}</h3>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink/70">{p.blurb}</p>

                    <ul className={`mt-5 gap-2 ${wide ? "grid sm:grid-cols-2" : "flex flex-col"}`}>
                      {p.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-[12.5px] text-ink/70">
                          <Spark className="mt-[3px] h-3 w-3 shrink-0 text-ink/40" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {wide && <Spark className="pointer-events-none absolute -bottom-6 -right-4 h-32 w-32 text-cream/50" />}
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.3}>
            <a
              href="#contact"
              className="press flex h-full min-h-[13rem] flex-col justify-between rounded-[1.4rem] border border-ink bg-ink p-6 text-cream shadow-[6px_7px_0_0_rgba(42,16,48,0.16)]"
            >
              <span className="eyebrow text-cream/50">the next chapter</span>
              <span>
                <span className="type-display block text-3xl">Your brand here.</span>
                <span className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-butter">
                  Let us talk
                  <ArrowRight className="h-4 w-4" />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
