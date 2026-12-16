"use client";

import { useEffect } from "react";

// Pointer and scroll effects that only touch styles and classes, so React does not re-render.
export function Effects() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const all = <T extends Element = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
    const abort = new AbortController();
    const on = (target: EventTarget, type: string, handler: (e: PointerEvent) => void) =>
      target.addEventListener(type, handler as EventListener, { passive: true, signal: abort.signal });
    root.classList.add("js");

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    all(".reveal").forEach((el) => reveal.observe(el));
    const titles = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("lit")),
      { threshold: 0.6 },
    );
    all("h2").forEach((el) => titles.observe(el));

    const bar = document.querySelector<HTMLElement>(".bar");
    const onScroll = () => {
      if (bar) bar.style.transform = `scaleX(${window.scrollY / (document.body.scrollHeight - window.innerHeight)})`;
      all(".stage").forEach((stage) => {
        const r = stage.getBoundingClientRect();
        const open = calm ? 1 : Math.max(0, Math.min(1, (window.innerHeight - r.top) / (r.height * 0.95)));
        stage.style.setProperty("--o", String(open));
      });
      const path = document.querySelector<HTMLElement>(".xps");
      if (path) {
        const r = path.getBoundingClientRect();
        const drawn = calm ? 1 : Math.max(0, Math.min(1, (window.innerHeight * 0.8 - r.top) / r.height));
        path.style.setProperty("--p", String(drawn));
      }
    };
    on(window, "scroll", onScroll);
    onScroll();

    if (!calm) {
      const cursor = document.querySelector<HTMLElement>(".cur");
      const mascots = all<Element>(".mascot, .blob");
      on(window, "pointermove", (e) => {
        if (cursor) cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
        mascots.forEach((mascot) => {
          const eyes = mascot.querySelector<HTMLElement>(".eyes");
          if (!eyes) return;
          const r = mascot.getBoundingClientRect();
          const dx = e.clientX - r.x - r.width / 2;
          const dy = e.clientY - r.y - r.height / 2;
          const distance = Math.hypot(dx, dy) || 1;
          eyes.style.translate = `${(dx / distance) * 6}px ${(dy / distance) * 6}px`;
        });
      });
      all(".pc:not(.mac)").forEach((card) => {
        const stage = card.querySelector<HTMLElement>(".stage");
        on(card, "pointermove", (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--ry", `${((e.clientX - r.x) / r.width - 0.5) * 5}deg`);
          card.style.setProperty("--rx", `${-((e.clientY - r.y) / r.height - 0.5) * 5}deg`);
          if (!stage) return;
          const s = stage.getBoundingClientRect();
          stage.style.setProperty("--mx", `${e.clientX - s.x}px`);
          stage.style.setProperty("--my", `${e.clientY - s.y}px`);
        });
        on(card, "pointerleave", () => {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        });
      });
    }

    return () => {
      abort.abort();
      reveal.disconnect();
      titles.disconnect();
    };
  }, []);

  return null;
}
