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

    // Background network of dots in the hero.
    const canvas = document.querySelector<HTMLCanvasElement>("#net");
    const ctx = canvas?.getContext("2d");
    let width = 0;
    let height = 0;
    let frame = 0;
    const mouse = { x: -999, y: -999 };
    let dots: { x: number; y: number; dx: number; dy: number }[] = [];
    const resize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
      dots = Array.from({ length: Math.min(80, Math.floor(width / 16)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
      }));
    };
    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ctx.strokeStyle = "#ff6b4a";
      dots.forEach((p, i) => {
        p.x = (p.x + p.dx + width) % width;
        p.y = (p.y + p.dy + height) % height;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, 7);
        ctx.fill();
        [...dots.slice(i + 1), mouse].forEach((o) => {
          const distance = Math.hypot(p.x - o.x, p.y - o.y);
          if (distance >= 130) return;
          ctx.globalAlpha = (1 - distance / 130) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(o.x, o.y);
          ctx.stroke();
        });
      });
      if (!calm) frame = requestAnimationFrame(draw);
    };
    on(window, "resize", resize);
    resize();
    draw();

    if (!calm) {
      const cursor = document.querySelector<HTMLElement>(".cur");
      const letters = all(".hero h1 i");
      const mascot = document.querySelector(".mascot");
      const eyes = document.querySelector<SVGGElement>(".mascot .eyes");
      on(window, "pointermove", (e) => {
        if (cursor) cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
        if (canvas) {
          const r = canvas.getBoundingClientRect();
          mouse.x = e.clientX - r.x;
          mouse.y = e.clientY - r.y;
        }
        letters.forEach((letter) => {
          const r = letter.getBoundingClientRect();
          const dx = r.x + r.width / 2 - e.clientX;
          const dy = r.y + r.height / 2 - e.clientY;
          const distance = Math.hypot(dx, dy) || 1;
          const push = Math.max(0, 1 - distance / 160) * 26;
          letter.style.translate = push ? `${(dx / distance) * push}px ${(dy / distance) * push}px` : "";
        });
        if (mascot && eyes) {
          const r = mascot.getBoundingClientRect();
          const dx = e.clientX - r.x - r.width / 2;
          const dy = e.clientY - r.y - r.height / 2;
          const distance = Math.hypot(dx, dy) || 1;
          eyes.style.translate = `${(dx / distance) * 9}px ${(dy / distance) * 9}px`;
        }
      });
      all(".pc").forEach((card) => {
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
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
