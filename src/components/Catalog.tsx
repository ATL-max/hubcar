import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CONTACTS,
  PARTS,
  PART_FILTERS,
  QUICK_BRAND_LINKS,
  type PartFilterId,
} from "../data/site";

export default function Catalog() {
  const [filter, setFilter] = useState<PartFilterId>("all");
  const items = filter === "all" ? PARTS : PARTS.filter((p) => p.cat === filter);

  return (
    <section id="parts" className="scroll-mt-24 veil py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block font-display text-accent text-[11px] tracking-[0.2em] uppercase bg-deep border border-line2 px-2.5 py-1 rounded-sm">
              Уже без одежды
            </span>
            <h2 className="font-display text-cream text-2xl sm:text-4xl leading-tight mt-3">
              Горячие детали Калининского района
            </h2>
            <p className="text-fog text-sm sm:text-[15px] font-medium mt-2">
              Сняли на столе, при свете и без фильтров. Нажми на любую: там есть ещё фото.
            </p>
          </div>
          <a
            href={CONTACTS.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="manga-btn inline-flex items-center self-start md:self-auto gap-2 px-5 py-3 rounded-lg bg-cream text-deep font-black text-sm border-2 border-deep shrink-0"
          >
            Весь прайс на CarHub54.ru
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Простые фильтры */}
        <div className="flex flex-wrap items-center gap-2 mb-6" role="tablist" aria-label="Группы деталей">
          {PART_FILTERS.map((f) => {
            const active = filter === f.id;
            const count = f.id === "all" ? PARTS.length : PARTS.filter((p) => p.cat === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-extrabold border-2 transition cursor-pointer ${
                  active
                    ? "bg-accent text-deep border-accent"
                    : "bg-panel text-sand border-line2 hover:border-fog"
                }`}
              >
                {f.label} <span className={active ? "opacity-80" : "text-ash"}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Карточки */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((p) => (
            <article
              key={p.id}
              className="manga-panel manga-card-hover bg-panel border-2 border-line2 rounded-2xl overflow-hidden flex flex-col group"
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block bg-[#f4f2ee] overflow-hidden"
              >
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  loading="lazy"
                  width={640}
                  height={360}
                  className="w-full aspect-[16/9] object-cover group-hover:scale-[1.04] transition duration-300"
                />
                <span className="absolute top-3 left-3 bg-deep text-cream text-[11px] font-extrabold px-2.5 py-1 rounded-md border border-line2">
                  {p.badge}
                </span>
              </a>

              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <h3 className="text-cream font-extrabold text-base sm:text-lg leading-snug">{p.title}</h3>
                <p className="text-accent text-xs font-extrabold tracking-wide mt-1.5 uppercase">{p.car}</p>
                <p className="font-hand text-[20px] sm:text-[21px] text-sand font-bold leading-tight mt-2.5">
                  {p.quip}
                </p>
                {p.note && (
                  <p className="text-[11px] text-amber-300/90 font-semibold leading-snug mt-2">{p.note}</p>
                )}

                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-3 border-t border-dashed border-line2 pt-4">
                    <span className="font-display font-black [font-synthesis:none] text-cream text-2xl leading-none">{p.price}</span>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="manga-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent text-deep font-black text-xs sm:text-sm border-2 border-deep"
                    >
                      Беру
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Марки на складе */}
        <div className="mt-8 bg-deep border border-line2 rounded-xl p-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-fog mr-2">Категории:</span>
          {QUICK_BRAND_LINKS.map((b) => (
            <a
              key={b.slug}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-md bg-panel border border-line2 text-xs font-bold text-cream hover:border-accent hover:text-accent transition"
            >
              {b.name}
            </a>
          ))}
          <a
            href={CONTACTS.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-md bg-accent/15 border border-accent/60 text-xs font-extrabold text-accent hover:bg-accent hover:text-deep transition inline-flex items-center gap-1"
          >
            Все марки <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
        <p className="text-[11px] text-fog font-medium mt-3">
          Хорошие долго одни не лежат. Точная цена и наличие — на странице детали.
        </p>
      </div>
    </section>
  );
}
