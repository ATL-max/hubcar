import { useEffect, useState } from "react";
import { Crown, Send, X } from "lucide-react";
import { CONTACTS } from "../data/site";

type PremiumBadgeProps = {
  compact?: boolean;
  className?: string;
};

function PremiumDialog({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4 bg-deep/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="premium-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-ink border-2 border-accent rounded-2xl p-5 sm:p-6 animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-accent font-display text-[11px] tracking-[0.18em]">
              <Crown className="w-4 h-4" /> PREMIUM
            </div>
            <h2 id="premium-title" className="font-display text-cream text-xl leading-tight mt-2">
              Выбери канал
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-panel border border-line2 text-cream cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <a
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="manga-btn inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-accent text-deep font-black text-sm border-2 border-deep"
          >
            <Send className="w-4 h-4" /> Telegram
          </a>
          <a
            href={CONTACTS.maxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="manga-btn inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-panel text-cream font-black text-sm border-2 border-line2 hover:border-accent"
          >
            MAX
          </a>
        </div>

        <p className="text-center text-xs font-bold text-fog mt-4 leading-snug">
          Скидки для подписчиков — 5%. Выбери удобный канал и подпишись.
        </p>
      </div>
    </div>
  );
}

export default function PremiumBadge({ compact = false, className = "" }: PremiumBadgeProps) {
  const [open, setOpen] = useState(false);

  if (compact) {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className={`inline-flex items-center gap-1.5 bg-accent text-deep border border-deep rounded-md px-2.5 py-1 font-display text-[10px] leading-none tracking-[0.08em] whitespace-nowrap cursor-pointer ${className}`}
          title="Подпишись на канал — получи скидку"
        >
          <Crown className="w-3 h-3" />
          PREMIUM
        </button>
        {open && <PremiumDialog onClose={() => setOpen(false)} />}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`block w-full text-left bg-gradient-to-r from-accent to-[#ffb347] text-deep border-2 border-deep rounded-xl p-3.5 sm:p-4 shadow-[0_0_0_1px_rgba(255,148,0,0.25),0_10px_30px_-12px_rgba(255,148,0,0.7)] cursor-pointer ${className}`}
      >
        <div className="flex items-start gap-3">
          <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-deep text-accent border border-deep/30">
            <Crown className="w-5 h-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-display text-[15px] sm:text-base tracking-[0.08em] leading-none">PREMIUM</span>
              <span className="font-hand text-xl sm:text-2xl font-bold leading-none">скидка за подписку</span>
            </div>
            <p className="text-[12px] sm:text-[13px] font-bold leading-snug mt-1.5">
              Нажми и выбери канал: Telegram или MAX.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 bg-deep text-accent px-2.5 py-1 rounded-md">
                <Send className="w-3 h-3" />
                ПОДПИСКА = СКИДКА 5%
              </span>
              <span className="text-deep/70">Выбери свой канал</span>
            </div>
          </div>
        </div>
      </button>
      {open && <PremiumDialog onClose={() => setOpen(false)} />}
    </>
  );
}
