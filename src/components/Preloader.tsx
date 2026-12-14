import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Flower, Spark } from "./Icons";

const steps = ["reading the brief", "writing the hooks", "editing the video", "checking the numbers"];

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduce) {
      setPct(100);
      const id = window.setTimeout(onDone, 200);
      return () => window.clearTimeout(id);
    }
    let p = 0;
    const step = window.setInterval(() => {
      p = Math.min(100, p + 6 + Math.random() * 12);
      setPct(Math.round(p));
      if (p >= 100) {
        window.clearInterval(step);
        window.setTimeout(() => setLeaving(true), 260);
      }
    }, 130);
    return () => window.clearInterval(step);
  }, [reduce, onDone]);

  useEffect(() => {
    if (!leaving) return;
    const id = window.setTimeout(onDone, 900);
    return () => window.clearTimeout(id);
  }, [leaving, onDone]);

  const word = steps[Math.min(steps.length - 1, Math.floor(pct / 26))];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-cream"
      initial={false}
      animate={{ y: leaving ? "-104%" : "0%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* stacked sheets behind the loader */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute inset-x-0 bg-[#f6e4d1]"
          style={{
            height: `${34 - i * 8}%`,
            bottom: 0,
            transform: `rotate(${(i - 1) * 1.1}deg) translateY(${i * -10}px)`,
            opacity: 0.5 + i * 0.15,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative mb-7 h-24 w-24">
          <Flower className="absolute inset-0 h-full w-full text-berry spin-slow" />
          <Flower className="absolute inset-[22%] h-[56%] w-[56%] text-butter" />
          <Spark className="absolute -right-3 -top-2 h-6 w-6 text-lilac" />
        </div>

        <p className="type-hand text-2xl text-ink/70">{word}…</p>
        <p className="type-display mt-2 text-[clamp(3.5rem,13vw,7rem)] leading-none text-ink">{pct}%</p>

        <div className="mt-6 h-[6px] w-[min(70vw,18rem)] overflow-hidden rounded-full bg-ink/10">
          <motion.div
            className="h-full rounded-full bg-berry"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>

        <p className="eyebrow mt-6 text-ink/45">Sarah Ogunwale · social media creative</p>
      </div>
    </motion.div>
  );
}
