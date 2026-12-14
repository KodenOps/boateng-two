import type { ReactNode } from "react";

/* A sheet of paper with grain, a cut edge and a hard shadow. */
export function Sheet({
  children,
  className = "",
  tilt = 0,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
}) {
  return (
    <div
      className={`paper paper-grain relative ${className}`}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* A small strip of tape, laid over the top of a card. */
export function Tape({ className = "", label }: { className?: string; label?: string }) {
  return (
    <span
      className={`tape absolute -top-3 left-1/2 z-20 -translate-x-1/2 -rotate-2 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/55 ${className}`}
    >
      {label}
    </span>
  );
}

/* Torn paper band. Fill with a text colour class. */
export function TornDivider({
  className = "",
  flip = false,
  height = 30,
}: {
  className?: string;
  flip?: boolean;
  height?: number;
}) {
  /* Fine, uneven teeth: a hand-cut edge, not a saw. */
  const pts = Array.from({ length: 121 }, (_, i) => {
    const x = (i / 120) * 1440;
    const y = 10 + ((i * 29) % 7) + (i % 2 ? 9 : 0) + Math.sin(i * 1.7) * 3;
    return `L${x.toFixed(0)} ${y.toFixed(1)}`;
  });
  const d = `M0 0 L1440 0 ${pts.reverse().join(" ")} Z`;

  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
      style={{ height, transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/* Hand-drawn underline, like a marker stroke. */
export function Scribble({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 22" className={className} fill="none" aria-hidden>
      <path
        d="M4 15c34-6 68-9 104-8 30 1 59 4 86 9M10 20c38-5 76-7 114-6 24 1 47 3 68 7"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Layered paper flower: the frame around the portrait. */
export function PaperFlower({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      {petals.map((deg, i) => (
        <ellipse
          key={deg}
          cx="200"
          cy="86"
          rx="58"
          ry="104"
          fill={i % 2 ? "#ffadc5" : "#c8b3ff"}
          transform={`rotate(${deg} 200 200)`}
          opacity={0.95}
        />
      ))}
      {petals.map((deg, i) => (
        <ellipse
          key={`in-${deg}`}
          cx="200"
          cy="132"
          rx="38"
          ry="66"
          fill={i % 2 ? "#ffcf5c" : "#a6e5c2"}
          transform={`rotate(${deg + 15} 200 200)`}
        />
      ))}
      <circle cx="200" cy="200" r="132" fill="#fdf3e7" />
    </svg>
  );
}

/* A little paper star with a fold line. */
export function PaperStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M50 4l12 30 32 3-24 21 7 32-27-17-27 17 7-32L6 37l32-3 12-30Z" fill="currentColor" />
      <path d="M50 4l12 30 32 3-24 21 7 32-27-17V4Z" fill="#000" opacity="0.12" />
    </svg>
  );
}

/* A curled ribbon corner for cards. */
export function Curl({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <path d="M80 0v46L34 0h46Z" fill="currentColor" opacity="0.9" />
      <path d="M80 46 34 0H0l80 80V46Z" fill="currentColor" opacity="0.25" />
    </svg>
  );
}
