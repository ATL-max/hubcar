import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import PremiumBadge from "./PremiumBadge";
import { CONTACTS } from "../data/site";

const LINKS = [
  { label: "Подбор", href: "#pick" },
  { label: "В разборе", href: "#donors" },
  { label: "Скидки", href: "#club" },
  { label: "Выкуп авто", href: "#buyout" },
  { label: "Контакты", href: "#contacts" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[76px] flex items-center justify-between gap-4">
        <a href="#top" aria-label="CarHub 54 — наверх" className="shrink-0 py-2" onClick={() => setOpen(false)}>
          <Logo size="sm" />
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Навигация по странице">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3.5 py-2 rounded-md text-sm font-bold text-sand hover:text-white hover:bg-panel whitespace-nowrap transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <PremiumBadge compact className="hidden xl:inline-flex" aria-label="Скидка за подписку" />
          <a
            href={`tel:${CONTACTS.phoneRaw}`}
            className="manga-btn hidden sm:inline-flex items-center gap-2 bg-accent text-deep font-black text-sm px-4 py-2.5 rounded-lg border-2 border-deep whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            {CONTACTS.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-panel border-2 border-line2 text-cream cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-line bg-panel px-4 py-3 space-y-1.5 animate-pop-in" aria-label="Мобильное меню">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-lg bg-ink border border-line text-cream font-bold text-sm"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${CONTACTS.phoneRaw}`}
            className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-accent text-deep font-black text-sm"
          >
            <Phone className="w-4 h-4" /> Позвонить: {CONTACTS.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
