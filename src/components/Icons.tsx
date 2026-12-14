type IconProps = { className?: string };

const base = "h-full w-full";

export function Flower({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <circle cx="12" cy="6.4" r="3.5" />
      <circle cx="17.2" cy="10.2" r="3.5" />
      <circle cx="15.2" cy="16.3" r="3.5" />
      <circle cx="8.8" cy="16.3" r="3.5" />
      <circle cx="6.8" cy="10.2" r="3.5" />
      <circle cx="12" cy="11.6" r="2.4" fill="#fdf3e7" />
    </svg>
  );
}

export function Spark({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.7 5.3 3.4 8.4 8.6 9.4C15.4 10.6 12.7 13.7 12 19c-.7-5.3-3.4-8.4-8.6-9.6C8.6 8.4 11.3 5.3 12 0Z" />
    </svg>
  );
}

export function Heart({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 21s-8.6-5-8.6-11A4.8 4.8 0 0 1 12 6.7 4.8 4.8 0 0 1 20.6 10c0 6-8.6 11-8.6 11Z" />
    </svg>
  );
}

export function Star({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="m12 1 2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 16.5 5.8 20l1.6-7L2 8.3l7.1-.7L12 1Z" />
    </svg>
  );
}

export function Bolt({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.4 1 4 13.6h5.6L9.2 23 20 9.4h-6.1L13.4 1Z" />
    </svg>
  );
}

export function Mail({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function Phone({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6.5 2.5 9 8l-2.5 2a12 12 0 0 0 5.5 5.5L14 13l5.5 2.5v4A2.5 2.5 0 0 1 17 22C9 21 3 15 2 7a2.5 2.5 0 0 1 2.5-2.5Z" />
    </svg>
  );
}

export function ArrowRight({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <path d="M3 12h17M14 5.5 21 12l-7 6.5" />
    </svg>
  );
}

export function ChevronDown({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <path d="M5 9l7 7 7-7" />
    </svg>
  );
}

export function Copy({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      <path d="M15.5 5.5v-1a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h1" />
    </svg>
  );
}

export function Check({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
      <path d="m4 12.5 5.5 5.5L20 6" />
    </svg>
  );
}

export function Menu({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h11" />
    </svg>
  );
}

export function Close({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export const powerIcons = {
  spark: Spark,
  flower: Flower,
  heart: Heart,
  bolt: Bolt,
  star: Star,
};
