import { useState } from "react";
import { Magnetic } from "./interactive";
import { Reveal } from "./motion-bits";
import { Flower, Heart, Mail, Phone, Copy, Check, ArrowRight, Spark } from "./Icons";
import { contact } from "../lib/data";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="eyebrow inline-flex items-center gap-2 text-cream/70">
            <Spark className="h-3.5 w-3.5 text-butter" />
            Chapter 06 — your turn
          </p>
          <h2 className="type-display mx-auto mt-5 max-w-3xl text-[clamp(2.5rem,7.6vw,5.4rem)] text-cream">
            Let&apos;s give your brand
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 italic">a story.</span>
              <span className="absolute inset-x-1 bottom-[0.12em] -z-0 h-[0.26em] -rotate-1 bg-berry-deep/60" />
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-cream/75">
            Tell me what the brand is, who it serves, and what it wants to be when it grows up.
            I will bring the scissors.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${contact.email}?subject=Let%27s%20work%20together`}
                className="press inline-flex items-center gap-3 rounded-full border border-ink bg-cream px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-ink shadow-[6px_6px_0_0_rgba(42,16,48,0.3)]"
              >
                <Mail className="h-4 w-4" />
                Write to me
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={copyEmail}
              className="press inline-flex items-center gap-3 rounded-full border border-cream/40 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-cream"
              aria-live="polite"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : contact.email}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-cream/70">
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="link-cut inline-flex items-center gap-2 hover:text-cream">
              <Flower className="h-3.5 w-3.5 text-butter" />
              WhatsApp
            </a>
            <a href={`tel:${contact.tel}`} className="link-cut inline-flex items-center gap-2 hover:text-cream">
              <Phone className="h-3.5 w-3.5 text-mint" />
              {contact.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <Heart className="h-3.5 w-3.5 text-rose" />
              Based in {contact.base}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-plum px-5 py-10 text-cream/60 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-cream/10 pt-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-berry text-cream">
            <Flower className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-base font-semibold text-cream">{contact.name}</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-cream/40">{contact.role}</p>
          </div>
        </div>

        <p className="type-hand text-lg text-cream/60">cut, glued and written by hand</p>

        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/70 hover:text-cream"
        >
          Back to top
          <ArrowRight className="h-3.5 w-3.5 -rotate-90 transition-transform group-hover:-translate-y-1" />
        </a>
      </div>
      <p className="mx-auto mt-6 max-w-6xl text-center text-[10px] uppercase tracking-[0.16em] text-cream/25 sm:text-left">
        © {new Date().getFullYear()} {contact.name} · paper edition
      </p>
    </footer>
  );
}
