import { ArrowRight, ArrowUpRight, CarFront, Send } from "lucide-react";
import { CONTACTS, DONORS } from "../data/site";

export default function Donors() {
  return (
    <section id="donors" className="scroll-mt-24 veil py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="inline-block font-display text-accent text-[11px] tracking-[0.2em] uppercase bg-deep border border-line2 px-2.5 py-1 rounded-sm">
              Разделись полностью
            </span>
            <h2 className="font-display text-cream text-2xl sm:text-4xl leading-tight mt-3">
              Сняли с них всё. И засняли
            </h2>
            <p className="text-fog text-sm sm:text-base font-medium mt-2">
              Заехали в бокс одетыми. Откровенные кадры — в нашем Telegram.
            </p>
          </div>
          <span className="font-hand text-accent text-2xl font-bold rotate-[-2deg] sm:text-right">
            тут картинки, а там всё по-настоящему
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {DONORS.map((d) => (
            <article
              key={d.id}
              className="manga-panel manga-card-hover bg-panel border-2 border-line2 rounded-2xl overflow-hidden flex flex-col group"
            >
              <a
                href={d.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block overflow-hidden bg-deep"
                title="Смотреть оригинальный пост в Telegram"
              >
                <img
                  src={d.image}
                  alt={d.imageAlt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-[1.04] transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-accent text-deep text-[11px] font-black tracking-wide px-2.5 py-1 rounded-md border border-deep">
                  {d.tag}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-cream text-[11px] font-bold bg-deep/85 px-2.5 py-1 rounded-md">
                  <Send className="w-3 h-3 text-accent" /> Смотреть без цензуры
                </span>
              </a>

              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs font-extrabold text-accent tracking-wide">{d.specsLine}</p>
                <h3 className="font-display text-cream text-xl mt-1">{d.title}</h3>
                <p className="text-sand text-sm font-bold leading-snug mt-2">{d.hook}</p>

                <ul className="mt-3 space-y-1.5 mb-5">
                  {d.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-[13px] text-fog font-medium leading-snug">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-2">
                  <a
                    href={d.partsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="manga-btn inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-panel text-cream font-black text-sm border-2 border-line2 hover:border-accent hover:text-accent"
                  >
                    {d.partsLabel}
                    <ArrowRight className="w-4 h-4 text-accent" />
                  </a>
                  <a
                    href={d.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-[11px] font-bold text-ash hover:text-accent transition py-1"
                  >
                    Что сняли и в каком она состоянии — в посте
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Ссылка на живой список машин в разборе */}
        <div className="mt-7 bg-panel border-2 border-line2 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CarFront className="w-8 h-8 text-accent shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-cream text-base sm:text-lg">Кто следующая на подъёмник?</h3>
              <p className="text-fog text-xs sm:text-sm font-medium mt-1">
                Полный список машин в разборе — на сайте. Новеньких сначала показываем в Telegram.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={CONTACTS.donorsPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="manga-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent text-deep font-black text-xs sm:text-sm border-2 border-deep"
            >
              Все авто в разборе
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={CONTACTS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-ink border border-line2 text-cream font-bold text-xs sm:text-sm hover:border-accent transition"
            >
              <Send className="w-4 h-4 text-accent" />
              Канал • скидка
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
