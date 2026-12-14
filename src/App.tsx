import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { Preloader } from "./components/Preloader";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { Story } from "./components/Story";
import { Cast } from "./components/Cast";
import { Powers } from "./components/Powers";
import { Numbers } from "./components/Numbers";
import { Behind } from "./components/Behind";
import { Hall } from "./components/Hall";
import { Contact, Footer } from "./components/Contact";
import { Cursor } from "./components/interactive";
import { TornDivider } from "./components/paper";
import { contact } from "./lib/data";

export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.title = "Sarah Ogunwale — Social Media Creative & Editor";
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <div className="page-grain relative min-h-screen overflow-x-hidden bg-cream text-ink">
      {loading && <Preloader onDone={done} />}
      <Cursor />
      <Nav email={contact.email} />

      <main>
        <Hero email={contact.email} />

        <div className="overflow-hidden bg-cream py-8">
          <Ticker />
        </div>

        <Story />

        <div className="bg-blush">
          <TornDivider className="text-cream" height={30} />
          <Cast />
        </div>

        <div className="bg-cream">
          <TornDivider className="text-blush" height={30} />
          <Powers />
        </div>

        <div className="bg-cream">
          <TornDivider className="text-plum" height={30} />
        </div>
        <Numbers />
        <div className="bg-plum">
          <TornDivider className="text-cream" height={30} />
        </div>

        <Behind />

        <Hall />

        <div className="bg-berry">
          <TornDivider className="text-cream" height={30} />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
}
