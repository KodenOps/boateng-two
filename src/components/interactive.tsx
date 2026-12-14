import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";

/* Buttons that lean toward the pointer, like a paper cut-out on a string. */
export function Magnetic({
  children,
  strength = 0.25,
}: {
  children: ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  function move(e: ReactMouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }

  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onMouseMove={move}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* Cards tilt in 3D and lift off the page. */
export function TiltCard({
  children,
  className = "",
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  function move(e: ReactMouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={move}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* Small sun of paper bits when the portrait is tapped. */
export function PaperBurst({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const box = useRef<HTMLDivElement>(null);

  function fire(e: ReactMouseEvent) {
    if (reduce || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const id = Date.now();
    setBursts((b) => [...b, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    window.setTimeout(() => setBursts((b) => b.filter((v) => v.id !== id)), 1000);
  }

  return (
    <div ref={box} onClick={fire} className="relative">
      {children}
      <AnimatePresence>
        {bursts.map((b) => (
          <span key={b.id} className="pointer-events-none absolute z-30" style={{ left: b.x, top: b.y }}>
            {Array.from({ length: 8 }, (_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const dist = 60 + (i % 3) * 18;
              return (
                <motion.span
                  key={i}
                  className="absolute block h-2.5 w-2.5 rounded-[1px]"
                  style={{ background: ["#e02b6b", "#ffcf5c", "#c8b3ff", "#a6e5c2"][i % 4] }}
                  initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist + 30,
                    opacity: 0,
                    rotate: 220,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              );
            })}
          </span>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* Scissors cursor on fine pointers. */
export function Cursor() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useSpring(0, { stiffness: 500, damping: 40, mass: 0.3 });
  const y = useSpring(0, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches && !reduce) setOn(true);
  }, [reduce]);

  useEffect(() => {
    if (!on) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      setHot(Boolean(el?.closest("a, button, [data-hot]")));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [on, x, y]);

  if (!on) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[65] hidden md:block"
      style={{ x, y }}
      animate={{ scale: hot ? 1.6 : 1, rotate: hot ? -12 : 0 }}
      transition={{ duration: 0.25 }}
      aria-hidden
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 28 28" className="h-7 w-7 drop-shadow-[2px_2px_0_rgba(42,16,48,0.2)]">
          <circle cx="7" cy="7" r="4" fill="#fdf3e7" stroke="#2a1030" strokeWidth="2" />
          <circle cx="7" cy="21" r="4" fill="#fdf3e7" stroke="#2a1030" strokeWidth="2" />
          <path d="M10.5 9.5 24 22M10.5 18.5 24 6" stroke="#e02b6b" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    </motion.div>
  );
}

/* A sticker: rotates a little more when the pointer is on it. */
export function Sticker({
  children,
  className = "",
  tilt = -8,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
}) {
  return (
    <div
      className={`wiggle-hover select-none ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className="wiggle-target">{children}</div>
    </div>
  );
}
