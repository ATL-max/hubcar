import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Phone, Search, Send, Sparkles, Star } from "lucide-react";
import Logo from "./Logo";
import PremiumBadge from "./PremiumBadge";
import {
  BRANDS,
  CONTACTS,
  PART_SUGGESTIONS,
  POPULAR_BRANDS,
  smsLink,
} from "../data/site";
import { copyToClipboard } from "../utils/clipboard";

export default function Hero() {
  const [brandSlug, setBrandSlug] = useState("skoda");
  const [partQuery, setPartQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [requested, setRequested] = useState(false);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const brand = BRANDS.find((b) => b.slug === brandSlug) ?? BRANDS[0];
  const partText = partQuery.trim() || "нужную деталь (уточню в чате)";
  const messageText = `Здравствуйте! Нужна деталь: ${partText}. Авто: ${brand.name}. Подскажите цену и наличие, пожалуйста!`;

  const handleCopy = async () => {
    if (!consent) {
      setConsentError(true);
      return;
    }
    setConsentError(false);
    const ok = await copyToClipboard(messageText);
    setCopied(ok);
    setRequested(true);
    window.setTimeout(() => setCopied(false), 3200);
  };

  return (
    <section id="top" className="relative overflow-hidden veil-hero">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center">
          {/* Левая колонка: логотип и чёткий оффер */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-accent text-deep font-black text-[11px] tracking-wider uppercase px-3 py-1.5 rounded-md border border-deep -rotate-1">
                Авторазбор 18+ • Новосибирск
              </span>
              <a
                href={CONTACTS.dgisReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-deep/90 border border-line2 px-3 py-1.5 rounded-md text-xs font-extrabold text-cream hover:border-accent transition"
              >
                <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                {CONTACTS.rating} в 2ГИС • {CONTACTS.votes}
              </a>
            </div>

            <Logo size="xl" />

            <h1 className="font-display text-cream text-[32px] sm:text-[42px] leading-[1.12] mt-5 tracking-tight">
              Раздеваем догола.
              <br />
              <span className="text-accent">Слабо досмотреть?</span>
            </h1>

            <p className="text-fog text-sm sm:text-base font-medium leading-relaxed mt-4 max-w-lg">
              Б/у запчасти без стеснения: снимаем с машин двери, моторы, бамперы и коробки.
              Показываем крупным планом, со всеми царапинами. Подписчикам канала — со скидкой, от&nbsp;500&nbsp;₽.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent text-deep font-black text-sm sm:text-base border-2 border-deep"
              >
                <Send className="w-4 h-4" />
                Подписаться на канал
              </a>
              <a
                href={CONTACTS.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-panel text-cream font-black text-sm sm:text-base border-2 border-line2 hover:border-cream"
              >
                Смотреть запчасти
                <ArrowUpRight className="w-4 h-4 text-accent" />
              </a>
            </div>

            <p className="font-hand text-accent text-[22px] sm:text-2xl font-bold mt-5 rotate-[-1deg]">
              Двое мужиков, одна Skoda и подъёмник. Дальше додумай сам.
            </p>
          </div>

          {/* Правая колонка: быстрый подбор */}
          <div id="pick" className="scroll-mt-28">
            <div className="manga-panel bg-panel border-2 border-accent rounded-2xl p-5 sm:p-6 relative">
              <PremiumBadge className="mb-4" />
              <div className="flex items-center justify-between gap-3 mb-1">
                <span className="inline-flex items-center gap-2 text-accent font-black text-xs tracking-[0.16em] uppercase">
                  <Search className="w-4 h-4" /> Быстрый подбор
                </span>
                <span className="font-hand text-lg font-bold text-fog leading-none">без регистрации и смс</span>
              </div>
              <h2 className="font-display text-cream text-xl sm:text-2xl leading-snug mt-2">
                Что тебя заводит?
              </h2>

              {/* Шаг 1 — марка */}
              <div className="mt-5">
                <p className="text-xs font-extrabold text-sand mb-2.5">1. Кто в твоём вкусе?</p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_BRANDS.map((b) => {
                    const active = b.slug === brandSlug;
                    return (
                      <button
                        key={b.slug}
                        type="button"
                        onClick={() => setBrandSlug(b.slug)}
                        aria-pressed={active}
                        className={`px-3 py-2 rounded-lg text-xs font-extrabold border-2 transition cursor-pointer ${
                          active
                            ? "bg-accent text-deep border-accent"
                            : "bg-ink text-sand border-line2 hover:border-fog"
                        }`}
                      >
                        {b.name}
                      </button>
                    );
                  })}
                </div>
                <label className="mt-2.5 block">
                  <span className="sr-only">Выберите марку автомобиля из списка</span>
                  <select
                    value={brandSlug}
                    onChange={(e) => setBrandSlug(e.target.value)}
                    className="w-full bg-ink border-2 border-line2 rounded-lg px-3.5 py-2.5 text-sm font-bold text-cream focus:outline-none focus:border-accent cursor-pointer"
                  >
                    {BRANDS.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Шаг 2 — деталь */}
              <div className="mt-4">
                <p className="text-xs font-extrabold text-sand mb-2.5">2. Что с неё снять?</p>
                <div className="flex flex-wrap gap-1.5">
                  {PART_SUGGESTIONS.map((p) => {
                    const active = partQuery === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPartQuery(active ? "" : p)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-bold border transition cursor-pointer ${
                          active
                            ? "bg-cream text-deep border-cream"
                            : "bg-ink text-fog border-line hover:border-line2 hover:text-cream"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={partQuery}
                  onChange={(e) => setPartQuery(e.target.value)}
                  placeholder={`Например: фара правая`}
                  aria-label="Какая деталь нужна"
                  className="mt-2.5 w-full bg-ink border-2 border-line2 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-cream placeholder:text-ash focus:outline-none focus:border-accent transition"
                />
              </div>

              <label className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-[11px] leading-snug font-semibold cursor-pointer transition ${consentError ? "border-red-400 bg-red-500/10 text-red-200" : "border-line2 bg-ink text-fog"}`}>
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (e.target.checked) setConsentError(false);
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#ff9400]"
                />
                <span>
                  Согласен с{" "}
                  <a href="#privacy" className="text-accent font-bold underline decoration-dotted" onClick={(e) => e.stopPropagation()}>
                    обработкой персональных данных
                  </a>
                  {consentError && <span className="block text-red-300 font-bold mt-1">Отметь галочку, чтобы отправить запрос</span>}
                </span>
              </label>

              {/* Результат: 2 понятных пути */}
              <div className="mt-5 space-y-2.5">
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="manga-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-accent text-deep font-black text-base border-2 border-deep text-center"
                >
                  Показать всё для {brand.name}
                  <ArrowRight className="w-5 h-5" />
                </a>
                <p className="text-center text-[11px] text-fog font-medium">
                  Откроется каталог CarHub54.ru: цены и фото без цензуры
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`manga-btn inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-lg text-xs font-extrabold border-2 cursor-pointer transition ${
                      copied ? "bg-green-400 text-deep border-green-400" : "bg-ink text-cream border-line2 hover:border-cream"
                    }`}
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-3.5 h-3.5 text-accent" />}
                    {copied ? "Скопировано!" : "Скопировать запрос"}
                  </button>
                  <a
                    href={`tel:${CONTACTS.phoneRaw}`}
                    className="manga-btn inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-lg bg-deep text-cream text-xs font-extrabold border-2 border-line2 hover:border-accent"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent" />
                    Позвонить
                  </a>
                </div>

                {requested && (
                  <div className="bg-ink border border-accent/60 rounded-lg px-3 py-2.5 text-[12px] text-sand leading-snug animate-pop-in">
                    Текст готов. Отправь его нам по{" "}
                    <a href={smsLink(messageText)} className="text-accent font-bold underline decoration-dotted">
                      SMS
                    </a>{" "}
                    или позвони и зачитай вслух. С выражением.
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3.5 border-t border-dashed border-line2 flex items-center gap-2 text-xs font-bold text-cream">
                <Sparkles className="w-4 h-4 text-accent shrink-0" />
                <span>
                  Подписчикам{" "}
                  <a
                    href={CONTACTS.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline decoration-dotted hover:text-cream"
                  >
                    {CONTACTS.telegramHandle}
                  </a>{" "}
                  дешевле. Подглядывать можно бесплатно.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
