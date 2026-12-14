import { Reveal } from "./motion-bits";
import { Sheet, Tape } from "./paper";
import { Check, Flower, Heart } from "./Icons";
import { certificates, things, skills } from "../lib/data";

export function Behind() {
  return (
    <section id="behind" className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-2 text-berry">
            <span className="h-[2px] w-8 bg-berry" />
            Chapter 05 — behind the paper
          </p>
          <h2 className="type-display mt-4 text-[clamp(2.2rem,5.6vw,4.2rem)] text-ink">
            The girl behind the grid
          </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-ink/75">
                I am the person who reads the comments before the numbers. Who rewrites a hook
                six times because the seventh one sings. Who believes a brand is a promise, and
                every post is a chance to keep it.
              </p>
              <p className="text-[15px] leading-relaxed text-ink/60">
                I work with teams that care about the small things: a sharper cut, a warmer
                sentence, a plan that does not fall apart on week three. I bring the strategy
                and the scissors.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {things.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-ink/15 bg-cream px-3.5 py-1.5 text-[12px] font-medium text-ink/70 shadow-[2px_2px_0_0_rgba(42,16,48,0.08)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-blush px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-berry-deep"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <Sheet className="rotate-[1.5deg] rounded-[1.5rem] p-6" tilt={1.5}>
              <Tape className="bg-rose" label="kept in a shoebox" />
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-mint text-ink">
                  <Flower className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">Paper proof</h3>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-ink/45">
                    certificates &amp; courses
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {certificates.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 border-b border-dashed border-ink/10 pb-2.5 last:border-0">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-berry text-cream">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-[13px] leading-snug text-ink/70">{c}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="type-hand text-xl text-berry">learning never stops</span>
                <Heart className="h-5 w-5 text-berry/40" />
              </div>
            </Sheet>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
