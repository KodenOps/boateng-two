import { motion } from "motion/react";
import { Magnetic, PaperBurst, Sticker } from "./interactive";
import { MaskLine, Parallax, WordSwap } from "./motion-bits";
import { PaperFlower, PaperStar, Scribble, Tape } from "./paper";
import { ArrowRight, Flower, Heart, Spark } from "./Icons";
import { portrait } from "../lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero({ email }: { email: string }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-28 md:px-10 md:pb-24 md:pt-36">
      {/* paper shapes in the background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-blush/70 blur-[1px]" />
        <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-lilac/30" />
        <div className="absolute bottom-0 left-1/3 h-40 w-40 rotate-12 rounded-[2rem] bg-mint/30" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-3.5 py-1.5 shadow-[3px_3px_0_0_rgba(42,16,48,0.12)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-berry opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-berry" />
            </span>
            <span className="eyebrow text-[9px] text-ink/60">Paper edition · open for projects</span>
          </motion.div>

          <h1 className="type-display text-[clamp(2.9rem,8.4vw,6.6rem)] text-ink">
            <MaskLine delay={0.05}>
              <span className="inline-flex flex-wrap items-baseline gap-x-4">
                Hi, I&apos;m
                <span className="relative inline-block -rotate-2 bg-berry px-4 pb-2 pt-1.5 text-cream shadow-[6px_7px_0_0_rgba(42,16,48,0.16)]">
                  Mary.
                  <Spark className="absolute -right-3 -top-3 h-6 w-6 text-butter" />
                </span>
              </span>
            </MaskLine>
            <MaskLine delay={0.16}>I make brands</MaskLine>
            <MaskLine delay={0.26}>
              impossible to{" "}
              <span className="relative inline-block align-baseline">
                <span className="relative z-10 inline-block px-3 text-ink">
                  <WordSwap words={["ignore.", "scroll past.", "forget."]} />
                </span>
                <span className="absolute inset-x-0 bottom-[0.08em] top-[0.14em] -z-0 -rotate-1 bg-butter" />
              </span>
            </MaskLine>
          </h1>

          <motion.p
            className="mt-7 max-w-lg text-[15px] leading-relaxed text-ink-soft/85 md:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
          >
            I am a social media creative and editor. I cut brands into stories people stop for:
            strategy, words, pictures and edits. Sharp on the details, warm in the voice.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
          >
            <Magnetic>
              <a
                href={`mailto:${email}`}
                className="press group inline-flex items-center gap-3 rounded-full border border-ink bg-berry px-6 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-cream shadow-[6px_6px_0_0_rgba(42,16,48,0.2)]"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href="#work"
              className="press inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream px-6 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/75"
            >
              Meet the cast
              <span className="text-berry">↓</span>
            </a>
          </motion.div>

          <motion.div
            className="mt-9 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <span className="type-hand text-xl text-berry">yes, that girl who plans the post at 2am</span>
            <Scribble className="w-24 text-butter" />
          </motion.div>
        </div>

        {/* portrait in a paper flower */}
        <motion.div
          className="relative mx-auto w-[min(80vw,25rem)] lg:col-span-5"
          initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
        >
          <PaperFlower className="spin-slow absolute inset-[-14%] h-[128%] w-[128%] opacity-95" />

          <PaperBurst>
            <div className="relative aspect-square overflow-hidden rounded-full border-[7px] border-cream shadow-[10px_12px_0_0_rgba(42,16,48,0.16)]">
              <img
                src={portrait}
                alt="Portrait of Mary Boateng"
                className="h-full w-full scale-[1.02] object-cover object-[50%_18%]"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-berry/25 via-transparent to-transparent" />
            </div>
          <PaperBurstTape />
          </PaperBurst>

          <Parallax distance={14} className="absolute -inset-2 z-20">
            <Sticker className="absolute -left-6 top-8 md:-left-10" tilt={-12}>
              <span className="grid h-20 w-20 place-items-center rounded-full border border-ink/10 bg-lilac text-center text-[9px] font-bold uppercase leading-tight tracking-[0.1em] text-ink shadow-[4px_5px_0_0_rgba(42,16,48,0.18)]">
                open
                <br />
                for work
                <br />✿
              </span>
            </Sticker>

            <Sticker className="absolute -right-4 top-1/3" tilt={14}>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-butter shadow-[4px_5px_0_0_rgba(42,16,48,0.18)]">
                <Heart className="h-6 w-6 text-berry" />
              </span>
            </Sticker>

            <Sticker className="absolute -bottom-2 right-2" tilt={-6}>
              <span className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/70 shadow-[4px_5px_0_0_rgba(42,16,48,0.14)]">
                <Flower className="h-4 w-4 text-berry" />
                story teller
              </span>
            </Sticker>

            <PaperStar className="absolute -bottom-6 left-6 h-10 w-10 text-mint drop-shadow-[3px_3px_0_rgba(42,16,48,0.16)]" />
          </Parallax>
        </motion.div>
      </div>
    </section>
  );
}

function PaperBurstTape() {
  return (
    <>
      <Tape className="-top-1 bg-butter/85" label="the face" />
      <p className="type-hand absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-lg text-ink/70">
        Mary Boateng — social media creative
      </p>
    </>
  );
}
