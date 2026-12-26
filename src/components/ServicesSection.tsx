import React from 'react';
import { Wrench, Car, Banknote, Truck, ArrowRight } from 'lucide-react';
import { SERVICE_ITEMS } from '../data/catalogData';
import { ChapterHeader } from './MangaDecor';

const ICON_MAP = {
  wrench: Wrench,
  car: Car,
  banknote: Banknote,
  truck: Truck,
};

export const ServicesSection: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <ChapterHeader
        chapter="ГЛАВА 1"
        jpSub="JDM & НЕМЕЦКАЯ ТРОЙКА • НАШИ ДЕЛА"
        title="Разбор и б/у запчасти — наш профиль"
        note="«Мы не делаем свап. Мы разбираем авто и продаём б/у запчасти». Немецкая тройка, JDM, Корея и ВАЗ — строго по делу."
        sfx="БУМ!"
        subSfx="STAGE 1"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICE_ITEMS.map((s, i) => {
          const Icon = ICON_MAP[s.icon];
          return (
            <div
              key={s.id}
              className="manga-panel-dark rounded-lg flex flex-col justify-between overflow-hidden hover:border-[#8A8B92] transition-colors group"
            >
              <div>
                <div className="halftone-dark h-3.5 bg-[#191A1D] border-b border-[#3E4046]" />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 bg-[#FF9400] border border-[#4A4C52] flex items-center justify-center rounded-md rotate-[-3deg]">
                      <Icon className="w-5 h-5 text-[#0A0B0D] stroke-[2.3]" />
                    </div>
                    <span className="font-manga text-2xl text-[#3A3C42] group-hover:text-[#FF9400]/50 transition-colors">
                      CH.0{i + 1}
                    </span>
                  </div>

                  <div className="font-hand text-[22px] font-bold text-[#F2EDE2] leading-none mb-1.5">
                    «{s.quip}»
                  </div>
                  <h3 className="text-lg font-black text-[#FDF6EA] leading-snug mb-2.5">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-[#C9C3B9] leading-relaxed">{s.text}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#2C2E33]">
                <a
                  href={s.link}
                  target={s.external ? '_blank' : undefined}
                  rel={s.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FDF6EA] hover:text-white transition"
                >
                  {s.linkLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
