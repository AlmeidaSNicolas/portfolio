"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { channelPosts } from "@/lib/channel";
import { links } from "@/lib/links";

const SLIDE_MS = 8000;
const SCREENS = ["08-hoje-meta-batida", "43-dois-marcados", "22-loja-crown", "31-hoje-tema-ocean"];
// Posts counted on the channel; outlets, filters and countries come from the bot's AppConfig.
const STATS = [302, 16, 3, 11];
const TABS = ["Hidrata", "Geopolítica News"];

function Count({ to, run }: { to: number; run: boolean }) {
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!run || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let id = requestAnimationFrame(function step() {
      frame += 1;
      setValue(Math.round(to * (1 - Math.pow(1 - frame / 50, 3))));
      if (frame < 50) id = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [to, run]);
  return <b>{value}</b>;
}

export function Showcase() {
  const { t } = useLanguage();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [screen, setScreen] = useState(0);
  const [posts, setPosts] = useState(channelPosts.length);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.3 });
    if (root.current) observer.observe(root.current);
    let elapsed = 0;
    const rotate = setInterval(() => {
      if (!visible || root.current?.matches(":hover")) return;
      elapsed += 100;
      if (elapsed >= SLIDE_MS) {
        elapsed = 0;
        setActive((a) => (a + 1) % TABS.length);
      }
    }, 100);
    const screens = setInterval(() => setScreen((s) => (s + 1) % SCREENS.length), 2800);
    const chat = setInterval(() => setPosts((p) => (p >= channelPosts.length + 2 ? 0 : p + 1)), 1100);
    return () => {
      observer.disconnect();
      clearInterval(rotate);
      clearInterval(screens);
      clearInterval(chat);
    };
  }, []);

  const slide = (i: number, extra = "") => `slide feat ${extra} ${active === i ? "on" : ""}`;

  return (
    <section
      id="showcase"
      className="car"
      ref={root}
      aria-roledescription="carousel"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - (touchX.current ?? 0);
        if (Math.abs(delta) > 50) setActive((a) => (a + 1) % TABS.length);
      }}
    >
      <div className="tabs">
        {TABS.map((name, i) => (
          <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>
            {name}
            <i />
          </button>
        ))}
      </div>
      <div className="slides">
        <div className={slide(0)}>
          <div>
            <h2>Hidrata</h2>
            <p className="lead">{t.hidrata.text}</p>
            <div className="chips">
              {t.hidrata.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <a className="btn ghost" href={links.hidrataRepo} target="_blank" rel="noopener noreferrer">
              {t.projects.code} →
            </a>
          </div>
          <div className="phone">
            {SCREENS.map((name, i) => (
              <img key={name} src={`/img/${name}.jpg`} alt="Hidrata" className={screen === i ? "on" : ""} />
            ))}
          </div>
        </div>
        <div className={slide(1, "botsec")}>
          <div>
            <h2>{t.bot.title}</h2>
            <p className="lead">{t.bot.text}</p>
            <div className="stats">
              {STATS.map((value, i) => (
                <div className="stat" key={t.bot.stats[i]}>
                  <Count to={value} run={active === 1} />
                  <span>{t.bot.stats[i]}</span>
                </div>
              ))}
            </div>
            <ol className="pipe">
              {t.bot.pipeline.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="note">
              {t.bot.note}{" "}
              <a href={links.botChannel} target="_blank" rel="noopener noreferrer">
                t.me/geopoliticaNews →
              </a>
            </p>
          </div>
          <div className="phone tg">
            <header>Geopolítica News</header>
            <div className="msgs">
              {channelPosts.map(([tag, title], i) => (
                <div className={`m ${i < posts ? "in" : ""}`} key={title}>
                  <small>{tag}</small>
                  <b>{title}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
