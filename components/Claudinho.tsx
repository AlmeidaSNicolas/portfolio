"use client";

import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

// A playable version of the menu bar app, with the pixel art from its repository.
const SPRITES = {
  think: "sopa",
  edit: "cebola",
  bash: "frigideira",
  read: "tempero",
  done: "prato",
  ask: "esperando",
  rest: "descansando",
  empty: "sem-gas",
} as const;

type Mood = keyof typeof SPRITES;
const COST: Partial<Record<Mood, number>> = { think: 6, edit: 11, bash: 14, read: 8 };
const ACTIONS = ["think", "edit", "bash", "read", "ask"] as const;

function Ring({ value, label }: { value: number; label: string }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`${label} ${value}%`}>
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x="48" y="4" width="4" height="12" rx="2" transform={`rotate(${i * 18} 50 50)`} className={i < Math.round(value / 5) ? "lit" : ""} />
      ))}
      <text x="50" y="52">{value}%</text>
      <text x="50" y="66" className="small">{label}</text>
    </svg>
  );
}

export function Claudinho() {
  const { t } = useLanguage();
  const c = t.claudinho;
  const [open, setOpen] = useState(true);
  const [mood, setMood] = useState<Mood>("rest");
  const [used, setUsed] = useState(13);
  const [clock, setClock] = useState("--:--");
  const [hops, setHops] = useState(0);

  useEffect(() => {
    const tick = () => setClock(new Date().toTimeString().slice(0, 5));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);

  // Left alone, the chef finishes the dish, waits for you and dozes off.
  useEffect(() => {
    const next: Partial<Record<Mood, Mood>> = { think: "done", edit: "done", bash: "done", read: "done", done: "ask", ask: "rest" };
    const after = next[mood];
    if (!after) return;
    const timer = setTimeout(() => setMood(after), mood === "ask" ? 9000 : 4000);
    return () => clearTimeout(timer);
  }, [mood]);

  const cook = useCallback(
    (action: Mood) => {
      const total = Math.min(100, used + (COST[action] ?? 0));
      setUsed(total);
      setMood(total >= 100 ? "empty" : action);
    },
    [used],
  );

  const sprite = `/img/claudinho/${SPRITES[mood]}.gif`;

  return (
    <div className="mac-desk">
      <div className="menubar">
        <span>Finder</span>
        <button className="r" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={c.toggle}>
          <img src={sprite} alt="" /> {used}%
        </button>
        <span>{clock}</span>
      </div>
      {!open && <p className="hint">{c.closed} ↗</p>}
      {open && (
        <div className="panel">
          <div className="side">
            <small>CLAUDE CODE</small>
            <button
              className={hops % 2 ? "chef hop" : "chef hop2"}
              onClick={() => {
                setHops((h) => h + 1);
                if (mood === "rest") setMood("ask");
              }}
              aria-label={c.poke}
            >
              <img src={sprite} alt="Claudinho" />
            </button>
            <strong>✱ {c.moods[mood].title}</strong>
            <span>{c.moods[mood].detail}</span>
            <b>{clock}</b>
          </div>
          <div className="main">
            <small>{c.now}</small>
            <p className="now">▸ {c.moods[mood].now}</p>
            <div className="rings">
              <Ring value={used} label={c.session} />
              <Ring value={Math.min(100, 31 + Math.round((used - 13) / 6))} label={c.week} />
            </div>
          </div>
        </div>
      )}
      <div className="kitchen">
        {ACTIONS.map((action) => (
          <button key={action} disabled={used >= 100} aria-pressed={mood === action} onClick={() => cook(action)}>
            {c.actions[action]}
          </button>
        ))}
        <button
          onClick={() => {
            setUsed(0);
            setMood("rest");
            setOpen(true);
          }}
        >
          ↻ {c.actions.reset}
        </button>
      </div>
    </div>
  );
}
