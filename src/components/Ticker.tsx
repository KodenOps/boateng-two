import { Flower, Heart, Spark, Star } from "./Icons";

const words = ["strategy", "story", "edits", "colour", "community", "a little chaos"];
const icons = [Flower, Spark, Star, Heart];

function Row({ dim = false }: { dim?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={dim}>
      {[...words, ...words, ...words].map((w, i) => {
        const Icon = icons[i % icons.length];
        return (
          <span key={`${w}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{w}</span>
            <Icon className="h-4 w-4 text-butter md:h-5 md:w-5" />
          </span>
        );
      })}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="relative -rotate-[1.2deg] bg-berry py-4 text-cream md:py-5">
      <div className="marquee-pause flex overflow-hidden">
        <div className="marquee-track-fast flex w-max">
          <Row />
          <Row dim />
        </div>
      </div>
    </div>
  );
}

const bits = ["no safe posts", "cut sharper", "say it warmer", "make them stay", "glue it with care"];

function BitRow({ dim = false }: { dim?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={dim}>
      {[...bits, ...bits].map((b, i) => (
        <span key={`${b}-${i}`} className="flex items-center gap-6 whitespace-nowrap">
          <span className="eyebrow text-[10px] text-ink/70">{b}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-berry" />
        </span>
      ))}
    </div>
  );
}

export function TickerAlt() {
  return (
    <div className="rotate-[1deg] border-y border-ink/10 bg-butter py-2.5 text-ink">
      <div className="marquee-pause flex overflow-hidden">
        <div className="marquee-track flex w-max">
          <BitRow />
          <BitRow dim />
        </div>
      </div>
    </div>
  );
}
