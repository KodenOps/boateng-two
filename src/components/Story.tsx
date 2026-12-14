import { Reveal } from "./motion-bits";
import { Scribble, Sheet } from "./paper";
import { Flower, Spark } from "./Icons";
import { chapters } from "../lib/data";

export function Story() {
  return (
    <section id="story" className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-2 text-berry">
              <span className="h-[2px] w-8 bg-berry" />
              Chapter 01 — the origin
            </p>
            <h2 className="type-display mt-4 max-w-2xl text-[clamp(2.2rem,5.6vw,4.2rem)] text-ink">
              Every brand has a story.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">Somebody has to tell it.</span>
                <span className="absolute inset-x-0 bottom-[0.1em] -z-0 h-[0.32em] -rotate-1 bg-butter" />
              </span>
            </h2>
          </div>
          <div className="max-w-[15rem]">
            <p className="type-hand text-2xl leading-tight text-ink/65">
              Mine started with one small post and too many ideas.
            </p>
            <Scribble className="mt-1 w-32 text-berry/70" />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal delay={0.05} className="lg:col-span-4">
            <Sheet className="rotate-[-1.5deg] rounded-[1.6rem] p-7" tilt={-1.5}>
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-berry text-cream">
                  <Flower className="h-5 w-5" />
                </span>
                <span className="eyebrow text-[9px] text-ink/40">note to self</span>
              </div>
              <p className="font-display text-[1.4rem] leading-snug font-semibold text-ink">
                &ldquo;People do not fall for brands. They fall for people who sound like people.&rdquo;
              </p>
              <p className="mt-5 text-sm leading-relaxed text-ink/65">
                So I build the voice first. Then the pictures. Then the plan that keeps it all
                going, week after week.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <Spark className="h-4 w-4 text-berry" />
                <span className="type-hand text-lg text-ink/60">still true, six years later</span>
              </div>
            </Sheet>
          </Reveal>

          <div className="lg:col-span-8">
            <ol className="relative">
              <span className="absolute bottom-6 left-[27px] top-6 hidden w-[2px] border-l-2 border-dashed border-ink/15 sm:block" aria-hidden />
              {chapters.map((c, i) => (
                <Reveal key={c.place} delay={0.06 * i}>
                  <li className="group relative flex gap-5 border-b border-ink/10 py-6 first:pt-0 last:border-0">
                    <span className="relative z-10 mt-1 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink/10 bg-cream font-display text-xl font-semibold text-berry shadow-[3px_4px_0_0_rgba(42,16,48,0.12)] transition-transform duration-500 group-hover:-rotate-6 group-hover:bg-blush">
                      {c.no}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl font-semibold text-ink md:text-[1.7rem]">
                          {c.place}
                        </h3>
                        <span className="rounded-full bg-mint/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/60">
                          {c.city}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-berry">
                        {c.role}
                      </p>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/65">{c.line}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
