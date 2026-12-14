import { Counter, Reveal } from "./motion-bits";
import { PaperStar } from "./paper";
import { Flower, Spark } from "./Icons";
import { stats } from "../lib/data";

const tones = ["text-butter", "text-rose", "text-lilac", "text-mint"];

export function Numbers() {
  return (
    <section className="relative overflow-hidden bg-plum px-5 py-20 text-cream md:px-10 md:py-28">
      <Spark className="pointer-events-none absolute -left-10 top-10 h-40 w-40 text-cream/5" />
      <Flower className="pointer-events-none absolute -right-14 bottom-0 h-56 w-56 text-cream/5" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-cream/15 pb-8">
          <div>
            <p className="eyebrow flex items-center gap-2 text-rose">
              <span className="h-[2px] w-8 bg-rose" />
              Chapter 04 — the receipts
            </p>
            <h2 className="type-display mt-4 text-[clamp(2.2rem,5.6vw,4.2rem)]">
              The receipts, on paper.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-cream/60">
            Three accounts, one year of steady work. Here is what grew while nobody was
            watching.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.07 * i}>
              <div className="group relative">
                <span className={`type-display block text-[clamp(3.2rem,8vw,4.8rem)] leading-none ${tones[i]}`}>
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <p className="mt-3 font-display text-lg font-semibold capitalize text-cream">{s.label}</p>
                <p className="mt-1 text-[12px] text-cream/50">{s.note}</p>
                <span className="mt-4 block h-[2px] w-10 bg-cream/20 transition-all duration-500 group-hover:w-20 group-hover:bg-rose" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <p className="type-hand max-w-lg text-2xl leading-snug text-cream/75">
            Numbers are nice. The comment that says &ldquo;I felt that&rdquo; is nicer.
          </p>
          <PaperStar className="h-12 w-12 rotate-12 text-butter" />
        </Reveal>
      </div>
    </section>
  );
}
