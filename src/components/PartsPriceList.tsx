import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import {
  BRANDS_LIST,
  COMPANY_INFO,
  FRESH_PARTS,
  PART_CATEGORIES,
} from '../data/catalogData';
import { ChapterHeader, GermanTrioPlate } from './MangaDecor';

export const PartsPriceList: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [query, setQuery] = useState('');

  const visible = FRESH_PARTS.filter((p) => {
    if (activeTab !== 'all' && p.category !== activeTab) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return `${p.title} ${p.donor} ${p.spec} ${p.price}`.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <section id="catalog" className="scroll-mt-24 sm:scroll-mt-28 manga-dark border-y border-[#2C2E33] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ChapterHeader
          chapter="ГЛАВА 2"
          jpSub="PARTS STOCK • ПРАЙС БОКСА"
          title="Что сняли и разложили на полках"
          note="Живые детали с подъёмника на Игарской. Никакого фотошопа — реальные фото, OEM-номера и честная цена."
          sfx="ЩЁЛК!"
          subSfx="STOCK 54"
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            {PART_CATEGORIES.map((c) => {
              const active = activeTab === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveTab(c.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-extrabold transition cursor-pointer ${
                    active
                      ? 'bg-[#FF9400] text-[#0A0B0D] border border-[#4A4C52]'
                      : 'bg-[#1D1E23] text-[#E8E2D8] border border-[#3E4046] hover:border-[#8A8B92] hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-[#9A9389] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Марка, деталь..."
                className="w-full pl-9 pr-8 py-2 rounded-md bg-[#1D1E23] border border-[#3E4046] focus:border-[#8A8B92] outline-none text-xs font-semibold text-[#F2EDE2] placeholder:text-[#7E7A70]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#C9C3B9] hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <a
              href={COMPANY_INFO.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="manga-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-xs"
            >
              Полная база CarHub54.ru
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="manga-panel-dark overflow-hidden rounded-lg">
          <div className="bg-[#1D1E23] border-b border-[#3E4046] px-5 py-3 flex items-center justify-between text-xs font-black uppercase tracking-widest">
            <span className="text-[#F2EDE2]">Ночная опись деталей • Игарская 64 к3, бокс 1113а</span>
            <span className="text-[#FF9400]">{visible.length} поз.</span>
          </div>

          <div className="divide-y divide-[#2C2E33]">
            {visible.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="font-bold text-[#FDF6EA]">В этой витрине не нашлось — на основном складе может лежать!</p>
                <a
                  href={COMPANY_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block manga-btn px-4 py-2 rounded-md bg-[#FF9400] text-[#0A0B0D] text-xs font-black"
                >
                  Спросить в Telegram
                </a>
              </div>
            ) : (
              visible.map((p) => (
                <div
                  key={p.id}
                  className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1C1D22] hover:bg-[#26272B] transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm sm:text-[15px] font-extrabold text-[#FDF6EA] leading-snug">
                        {p.title}
                      </span>
                      {p.statusTag && (
                        <span className="px-2 py-0.5 bg-[#FF9400]/15 border border-[#FF9400]/50 text-[10px] font-black text-[#F2EDE2] rounded">
                          {p.statusTag}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold text-[#D6D1C7]">{p.donor}</div>
                    <div className="text-xs text-[#9A9389]">{p.spec}</div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#2C2E33]">
                    <span className="inline-block px-3 py-1 rounded bg-[#FF9400] border border-[#4A4C52] text-sm font-black text-[#0A0B0D] whitespace-nowrap -rotate-1">
                      {p.price}
                    </span>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#26272B] hover:bg-[#FF9400] text-[#F2EDE2] hover:text-[#0A0B0D] text-xs font-bold border border-[#3E4046] hover:border-[#4A4C52] transition"
                    >
                      Смотреть
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Марки — серые JDM-плашки */}
        <div className="mt-12 pt-10 border-t border-dashed border-[#3E4046]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
            <h3 className="font-manga text-xl sm:text-2xl text-[#FDF6EA]">
              Марки, которые уже разделись у нас
            </h3>
            <span className="font-hand text-xl font-bold text-[#D6D1C7]">
              «Нажми на марку — откроется её каталог на CarHub54.ru»
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {BRANDS_LIST.map((b) => (
              <a
                key={b.name}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-md bg-[#1D1E23] hover:bg-[#FF9400] border border-[#3E4046] hover:border-[#4A4C52] text-xs sm:text-sm font-extrabold text-[#E8E2D8] hover:text-[#0A0B0D] transition"
              >
                {b.name}
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <GermanTrioPlate />
            <p className="text-xs text-[#9A9389] font-medium max-w-xl leading-relaxed">
              Немецкая тройка — самая частая гостья нашего бокса: Polo, Rapid и A6 разбираются в
              две руки, поэтому детали на них всегда в наличии.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
