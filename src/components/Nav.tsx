import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Flower, Menu, Close, ArrowRight } from "./Icons";

const links = [
  { href: "#story", label: "About" },
  { href: "#powers", label: "Skills" },
  { href: "#work", label: "Projects" },
  { href: "#hall", label: "Results" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ email }: { email: string }) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[60] h-[4px] origin-left bg-berry"
        style={{ scaleX: bar, width: "100%" }}
        aria-hidden
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <div
          className={`relative mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300 md:px-5 ${
            stuck
              ? "border-ink/10 bg-cream/95 shadow-[4px_5px_0_0_rgba(42,16,48,0.12)] backdrop-blur"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Sarah Ogunwale, top of page">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-berry text-cream transition-transform duration-500 group-hover:rotate-12">
              <Flower className="h-5 w-5" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-semibold text-ink">Sarah Ogunwale</span>
              <span className="eyebrow block text-[9px] text-ink/50">social media creative</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-cut text-[13px] font-medium text-ink/70 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${email}`}
              className="press hidden items-center gap-2 rounded-full border border-ink/15 bg-butter px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink sm:inline-flex"
            >
              Contact me
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-cream text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="paper paper-grain relative mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl p-3 md:hidden"
            >
              <div className="relative z-10 flex flex-col">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl text-ink hover:bg-blush"
                  >
                    {l.label}
                    <ArrowRight className="h-4 w-4 text-berry" />
                  </a>
                ))}
                <a
                  href={`mailto:${email}`}
                  className="mt-2 rounded-2xl bg-berry px-4 py-3.5 text-center text-sm font-bold uppercase tracking-[0.14em] text-cream"
                >
                  Contact me
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
