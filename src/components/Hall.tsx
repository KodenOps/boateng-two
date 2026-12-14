import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { MouseEvent } from "react";
import { ArrowRight, Close, Spark } from "./Icons";
import { Tape } from "./paper";
import { Reveal } from "./motion-bits";
import { hallFilters, hallItems, type HallItem, type HallKind } from "../lib/hall";

const kindLabels: Record<HallKind, string> = {
  reel: "Reel",
  stat: "Result",
  design: "Design",
};

export function Hall() {
  const [filter, setFilter] = useState<"all" | HallKind>("all");
  const [active, setActive] = useState<HallItem | null>(null);

  const items = filter === "all" ? hallItems : hallItems.filter((i) => i.kind === filter);
  const count = (id: "all" | HallKind) =>
    id === "all" ? hallItems.length : hallItems.filter((i) => i.kind === id).length;

  return (
    <section id="hall" className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow flex items-center gap-2 text-berry">
              <span className="h-[2px] w-8 bg-berry" />
              Chapter 06 — the hall of fame
            </p>
            <h2 className="type-display mt-4 text-[clamp(2.2rem,5.6vw,4.2rem)] text-ink">
              Everything I have cut,
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 italic">pinned up.</span>
                <span className="absolute inset-x-0 bottom-[0.1em] -z-0 h-[0.3em] -rotate-1 bg-rose" />
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            Reels, real numbers and design work. Tap any frame to read the story behind it.
          </p>
        </Reveal>

        {/* filter paper tabs */}
        <div className="mt-9 flex flex-wrap gap-2">
          {hallFilters.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={on}
                className={`press rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  on
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/15 bg-cream text-ink/60 hover:border-ink/40 hover:text-ink"
                }`}
              >
                {f.label}
                <span className={on ? "ml-2 text-butter" : "ml-2 text-berry"}>{count(f.id)}</span>
              </button>
            );
          })}
        </div>

        {/* the wall */}
        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence initial={false}>
            {items.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActive(item)}
                className="group mb-5 block w-full break-inside-avoid text-left"
                aria-label={`Open: ${item.title}`}
              >
                <div
                  className={`paper paper-grain relative p-2.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:shadow-[10px_12px_0_0_rgba(42,16,48,0.18)] ${
                    i % 3 === 1 ? "rotate-[1.3deg]" : "rotate-[-1deg]"
                  }`}
                >
                  <div className="relative overflow-hidden rounded-[3px] bg-ink/90">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                        item.kind === "reel" ? "aspect-[9/16]" : ""
                      }`}
                    />

                    <span className="absolute left-2 top-2 rounded-full bg-cream/95 px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.14em] text-ink/70">
                      {kindLabels[item.kind]}
                    </span>

                    {item.kind === "reel" && (
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="grid h-14 w-14 place-items-center rounded-full border border-cream/40 bg-ink/45 text-cream backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
                            <path d="M6 3.5 21 12 6 20.5V3.5Z" />
                          </svg>
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="px-1 pb-1 pt-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="eyebrow text-[8.5px] text-berry">{item.tag}</span>
                      <span className="font-display text-[11px] text-ink/30">No. {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-tight text-ink">{item.title}</h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-ink/55">{item.note}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-6 flex items-center justify-center gap-2">
          <Spark className="h-4 w-4 text-berry" />
          <p className="type-hand text-xl text-ink/60">
            every frame is real client work, taken from my Canva portfolio
          </p>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && (
          <Lightbox
            item={active}
            all={items}
            onClose={() => setActive(null)}
            onPick={setActive}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function Lightbox({
  item,
  all,
  onClose,
  onPick,
}: {
  item: HallItem;
  all: HallItem[];
  onClose: () => void;
  onPick: (item: HallItem) => void;
}) {
  const reduce = useReducedMotion();
  const index = all.findIndex((i) => i.id === item.id);

  function step(dir: number) {
    const next = all[(index + dir + all.length) % all.length];
    onPick(next);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, all, onClose]);

  function stop(e: MouseEvent) {
    e.stopPropagation();
  }

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-plum/75 p-3 backdrop-blur-sm md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <motion.div
        className="paper paper-grain relative max-h-[92vh] w-full max-w-4xl overflow-y-auto p-3 md:p-4"
        initial={reduce ? undefined : { y: 30, scale: 0.97, rotate: -1 }}
        animate={{ y: 0, scale: 1, rotate: 0 }}
        exit={reduce ? undefined : { y: 20, scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={stop}
      >
        <Tape className="bg-butter" label={kindLabels[item.kind]} />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-ink/15 bg-cream text-ink transition-transform hover:rotate-90"
          aria-label="Close"
        >
          <Close className="h-4 w-4" />
        </button>

        <div className="relative z-10 grid gap-4 md:grid-cols-[1.05fr_1fr]">
          <div className="overflow-hidden rounded-[4px] border border-ink/10 bg-ink">
            {item.video ? (
              <video
                key={item.id}
                src={item.video}
                poster={item.image}
                controls
                autoPlay
                playsInline
                loop
                className="mx-auto max-h-[62vh] w-full object-contain"
              />
            ) : (
              <img
                src={item.image}
                alt={item.title}
                className="mx-auto max-h-[62vh] w-full object-contain"
              />
            )}
          </div>

          <div className="flex flex-col px-1 py-2 md:pr-3">
            <span className="eyebrow text-[9px] text-berry">{item.tag}</span>
            <h3 className="mt-2 font-display text-[clamp(1.6rem,3.2vw,2.3rem)] font-semibold leading-tight text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-[13px] font-medium leading-relaxed text-ink/70">{item.note}</p>
            <p className="mt-3 border-t border-dashed border-ink/15 pt-3 text-[13px] leading-relaxed text-ink/60">
              {item.detail}
            </p>

            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
              <span className="eyebrow text-[9px] text-ink/35">
                Frame {String(index + 1).padStart(2, "0")} / {String(all.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink hover:bg-blush"
                  aria-label="Previous frame"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="press inline-flex items-center gap-2 rounded-full border border-ink bg-berry px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream"
                >
                  Next frame
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
