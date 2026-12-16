"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Mascot } from "@/components/Mascot";

type Turn = { question: string; answer: string };

export function Chat() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");

  function ask(question: string, answer: string = t.chat.fallback) {
    setTurns((list) => [...list, { question, answer }]);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    ask(text.trim());
    setText("");
  }

  return (
    <>
      {open && (
        <aside className="chat" aria-label={t.chat.title}>
          <header>
            <div>
              <strong>{t.chat.title}</strong>
              <small>{t.chat.subtitle}</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label={t.chat.close}>
              ✕
            </button>
          </header>
          <div className="talk" aria-live="polite">
            <p>{t.chat.hello}</p>
            {turns.map((turn, i) => (
              <div key={i}>
                <p className="me">{turn.question}</p>
                <p>{turn.answer}</p>
              </div>
            ))}
            {t.chat.questions.map(({ q, a }) => (
              <button key={q} onClick={() => ask(q, a)}>
                {q}
              </button>
            ))}
          </div>
          <form onSubmit={submit}>
            <input
              value={text}
              maxLength={300}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.chat.placeholder}
              aria-label={t.chat.placeholder}
            />
            <button aria-label={t.chat.send}>↑</button>
          </form>
          <small>{t.chat.note}</small>
        </aside>
      )}
      <button className="chat-button" onClick={() => setOpen((v) => !v)} aria-label={t.chat.open} aria-expanded={open}>
        <Mascot />
      </button>
    </>
  );
}
