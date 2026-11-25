"use client";

import { useEffect } from "react";

// Drives the home page motion with two plain signals, no animation library:
// - every [data-scene] gets --p, its scroll progress from 0 to 1 while pinned
//   (or from entering the viewport, with data-scene="enter");
// - every [data-reveal] gets data-in once it enters the viewport.
// Reduced motion pins every scene at 1 and shows everything at once.
export default function SceneDriver() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
    const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = innerHeight;
      for (const el of scenes) {
        const r = el.getBoundingClientRect();
        // "enter" scenes count from the moment their top enters the viewport.
        const enter = el.dataset.scene === "enter";
        const run = enter ? r.height : r.height - vh;
        const done = enter ? vh - r.top : -r.top;
        const p = reduce || run <= 0 ? 1 : Math.min(1, Math.max(0, done / run));
        el.style.setProperty("--p", p.toFixed(4));
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };

    if (reduce) {
      reveals.forEach(el => { el.dataset.in = ""; });
      tick();
      return;
    }

    root.dataset.reveal = "on";
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.in = "";
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    reveals.forEach(el => io.observe(el));

    tick();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      io.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      delete root.dataset.reveal;
    };
  }, []);
  return null;
}
