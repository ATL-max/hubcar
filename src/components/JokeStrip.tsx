import { useState } from "react";
import { Dices, Send } from "lucide-react";
import { CONTACTS, JOKES } from "../data/site";

export default function JokeStrip() {
  const [index, setIndex] = useState(0);
  const joke = JOKES[index % JOKES.length];

  const next = () => {
    setIndex((prev) => (prev + 1) % JOKES.length);
  };

  return (
    <section aria-label="Шутки из бокса" className="veil-strip py-7 sm:py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-ink border-2 border-line2 rounded-2xl px-5 sm:px-7 py-5 relative overflow-hidden">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-black tracking-[0.2em] text-accent uppercase">
              {joke.note}
            </p>
            <blockquote
              key={joke.text}
              className="font-hand text-cream text-[24px] sm:text-[28px] font-bold leading-[1.15] mt-1.5 animate-pop-in"
            >
              «{joke.text}»
            </blockquote>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={next}
              className="manga-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-deep font-black text-xs border-2 border-deep cursor-pointer whitespace-nowrap"
            >
              <Dices className="w-4 h-4" />
              Слабо ещё одну?
            </button>
            <a
              href={CONTACTS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="manga-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-panel text-cream font-black text-xs border-2 border-line2 hover:border-accent whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 text-accent" />
              Скидка в TG
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
