import { Crown, Send } from "lucide-react";
import { CONTACTS } from "../data/site";

type PremiumBadgeProps = {
  compact?: boolean;
  className?: string;
};

export default function PremiumBadge({ compact = false, className = "" }: PremiumBadgeProps) {
  if (compact) {
    return (
      <a
        href={CONTACTS.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 bg-accent text-deep border border-deep rounded-md px-2.5 py-1 font-display text-[10px] leading-none tracking-[0.08em] whitespace-nowrap ${className}`}
        title="Подпишись на канал — получи скидку"
      >
        <Crown className="w-3 h-3" />
        PREMIUM
      </a>
    );
  }

  return (
    <a
      href={CONTACTS.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`block bg-gradient-to-r from-accent to-[#ffb347] text-deep border-2 border-deep rounded-xl p-3.5 sm:p-4 shadow-[0_0_0_1px_rgba(255,148,0,0.25),0_10px_30px_-12px_rgba(255,148,0,0.7)] ${className}`}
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
            Подпишись на канал <span className="whitespace-nowrap">{CONTACTS.telegramHandle}</span> и получай скидку на запчасти, как свой человек.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-extrabold">
            <span className="inline-flex items-center gap-1.5 bg-deep text-accent px-2.5 py-1 rounded-md">
              <Send className="w-3 h-3" />
              ПОДПИСКА = СКИДКА
            </span>
            <span className="text-deep/70">Просто покажи подписку в боксе</span>
          </div>
        </div>
      </div>
    </a>
  );
}
