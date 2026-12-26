"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { channelPosts } from "@/lib/channel";
import { links } from "@/lib/links";

// Posts counted on the channel; outlets, filters and countries come from the bot's AppConfig.
const STATS = [366, 16, 3, 11];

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
  const [run, setRun] = useState(false);
  const [posts, setPosts] = useState(channelPosts.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setRun(entry.isIntersecting), { threshold: 0.3 });
    if (root.current) observer.observe(root.current);
    const chat = setInterval(() => setPosts((p) => (p >= channelPosts.length + 2 ? 0 : p + 1)), 1100);
    return () => {
      observer.disconnect();
      clearInterval(chat);
    };
  }, []);

  return (
    <section id="showcase" className="car" ref={root}>
      <div className="slides">
        <div className="slide feat botsec on">
          <div>
            <h2>{t.bot.title}</h2>
            <p className="lead">{t.bot.text}</p>
            <div className="stats">
              {STATS.map((value, i) => (
                <div className="stat" key={t.bot.stats[i]}>
                  <Count to={value} run={run} />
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
