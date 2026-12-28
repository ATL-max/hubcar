import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { ArrowUpRight, Clock, MapPin, Navigation, Phone, ShieldCheck, Star, Users } from "lucide-react";
import PremiumBadge from "./PremiumBadge";
import { CONTACTS } from "../data/site";

export default function ClubContacts() {
  const [qr, setQr] = useState("");

  useEffect(() => {
    QRCode.toDataURL(CONTACTS.telegramUrl, {
      width: 280,
      margin: 1,
      color: { dark: "#141518", light: "#FDF6EA" },
    })
      .then(setQr)
      .catch(() => {});
  }, []);

  return (
    <section id="contacts" className="scroll-mt-24 veil py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Клуб со скидкой */}
        <div id="club" className="scroll-mt-24 manga-panel bg-panel border-2 border-accent rounded-2xl p-5 sm:p-7 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 text-accent text-xs font-black uppercase tracking-wider">
              <Users className="w-4 h-4" /> Клуб CarHub54
            </div>
            <h2 className="font-display text-cream text-xl sm:text-2xl leading-snug mt-2.5">
              Подпишись. Жене скажешь, что это про машины.
            </h2>
            <PremiumBadge className="mt-4" />
            <ul className="mt-4 space-y-2 text-sm font-medium text-sand">
              <li className="flex items-center gap-2 sm:whitespace-nowrap">
                <span className="text-accent font-black">•</span> Скидка своим — просто покажи подписку
              </li>
              <li className="flex items-center gap-2 sm:whitespace-nowrap">
                <span className="text-accent font-black">•</span> Новенькие — раньше, чем на сайте
              </li>
              <li className="flex items-center gap-2 sm:whitespace-nowrap">
                <span className="text-accent font-black">•</span> Видео прямо с подъёмника
              </li>
            </ul>
            <div className="flex flex-wrap gap-2.5 mt-5">
              <a
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent text-deep font-black text-sm border-2 border-deep"
              >
                Telegram
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONTACTS.maxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-lg bg-ink border border-line2 text-cream font-bold text-xs hover:border-accent transition whitespace-nowrap"
              >
                MAX <ArrowUpRight className="w-3 h-3 text-accent" />
              </a>
            </div>
          </div>

          <div className="shrink-0 bg-cream rounded-xl p-3 border-2 border-deep text-center">
            {qr ? (
              <img src={qr} alt="QR-код Telegram-канала @CAR_HUB54" className="w-32 h-32 sm:w-36 sm:h-36 block" />
            ) : (
              <div className="w-32 h-32 sm:w-36 sm:h-36 bg-paper animate-pulse rounded-md" />
            )}
            <p className="text-deep font-black text-[11px] mt-2">{CONTACTS.telegramHandle}</p>
          </div>
        </div>

        {/* Контакты */}
        <div className="manga-panel bg-panel border-2 border-line2 rounded-2xl p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-accent text-xs font-black uppercase tracking-wider">Где всё это происходит</span>
              <a
                href={CONTACTS.dgisReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-black text-cream hover:text-accent transition"
              >
                <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                {CONTACTS.rating} • {CONTACTS.votes}
              </a>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-cream font-extrabold text-base leading-snug">{CONTACTS.address}</p>
                  <p className="text-fog text-xs font-medium mt-1">{CONTACTS.landmark}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-cream font-bold text-sm">
                  {CONTACTS.hours} <span className="text-fog font-medium">• {CONTACTS.hoursNote}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-dashed border-line2 space-y-3">
            <a
              href={`tel:${CONTACTS.phoneRaw}`}
              className="manga-btn w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-accent text-deep font-black text-base border-2 border-deep"
            >
              <Phone className="w-4 h-4" />
              {CONTACTS.phoneDisplay}
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={CONTACTS.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-ink border border-line2 text-cream font-bold text-xs hover:border-accent transition"
              >
                <Navigation className="w-3.5 h-3.5 text-accent" /> Маршрут
              </a>
              <a
                href={CONTACTS.dgisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-ink border border-line2 text-cream font-bold text-xs hover:border-accent transition"
              >
                Карточка в 2ГИС <ArrowUpRight className="w-3 h-3 text-accent" />
              </a>
            </div>
            <a
              href={CONTACTS.returnsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-[11px] text-fog font-semibold hover:text-accent transition pt-1"
            >
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>
                Гарантия: 7 дней на ДВС/КПП и 3 дня на остальное. Полные правила резерва и возврата — на сайте магазина ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
