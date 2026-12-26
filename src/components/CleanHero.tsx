import React, { useState } from 'react';
import { PhoneCall, Send, ArrowRight, Star } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalogData';
import { HERO_ROTATION_QUOTES } from '../data/quotesData';
import { GermanTrioPlate, MangaGogogoSvg, SpeechBubble, WakabaMark } from './MangaDecor';
import germanTrioHero from '../assets/manga/german-trio-hero.jpg';

export const CleanHero: React.FC = () => {
  const [quipIdx, setQuipIdx] = useState(0);
  const currentQuip = HERO_ROTATION_QUOTES[quipIdx % HERO_ROTATION_QUOTES.length];

  return (
    <section className="manga-dark relative overflow-hidden border-b border-[#2C2E33]">
      {/* Мягкое серое сияние — как небо над сибирским гаражом */}
      <div className="pointer-events-none absolute -top-32 right-8 w-[560px] h-[560px] rounded-full bg-[#FF9400]/[0.05] blur-3xl" />
      <div className="hatch-graphite h-3 w-full border-b border-[#2C2E33]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-9 items-center">
          {/* Левая колонка */}
          <div className="lg:col-span-6 space-y-5 relative z-20">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-[#1D1E23] border border-[#45474D] text-[#F2EDE2] px-3 py-1 text-[11px] font-black tracking-widest uppercase">
                ТОМ № 54 • СЕРЫЕ БУДНИ СИБИРИ
              </span>
              <span className="bg-[#FF9400] border border-[#4A4C52] text-[#0A0B0D] px-2.5 py-0.5 text-[11px] font-black rotate-2 inline-block">
                18+
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#1D1E23] border border-[#3E4046] text-[11px] font-bold text-[#D6D1C7]">
                <WakabaMark className="w-3.5 h-3.5" />
                НЕМЕЦКАЯ ТРОЙКА
              </span>
            </div>

            <h1 className="font-manga text-[30px] sm:text-5xl xl:text-[50px] leading-[1.12] text-[#FDF6EA] tracking-tight">
              РАЗДЕВАЕМ ТАЧКИ.
              <br />
              <span className="text-[#E8E2D8]">ДО ПОСЛЕДНЕГО</span>
              <br />
              <span className="inline-block mt-2 bg-[#FF9400] text-[#0A0B0D] px-3 py-0.5 -skew-x-6 border border-[#4A4C52]">
                <span className="inline-block skew-x-6">ВИНТИКА.</span>
              </span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#E8E2D8] leading-relaxed max-w-xl font-medium">
              Авторазбор <strong className="text-[#FDF6EA] font-black">CarHub54</strong> в
              Новосибирске (Игарская, 64 к3, бокс 1113а). Мы <strong className="text-[#FDF6EA]">не делаем
              свап</strong> — мы разбираем автомобили и продаём б/у запчасти: VW Polo, Skoda Rapid,
              Audi A6, японцев, корейцев и ВАЗ. Двое в боксе, пломбы на каждой детали и честные
              фото.
            </p>

            <div className="max-w-lg pt-1">
              <SpeechBubble tailSide="left" variant="dark">
                <button
                  type="button"
                  onClick={() => setQuipIdx((i) => (i + 1) % HERO_ROTATION_QUOTES.length)}
                  className="text-left w-full cursor-pointer"
                  title="Нажми — механик скажет другую реплику"
                >
                  <span className="font-hand text-2xl sm:text-[27px] leading-tight font-bold text-[#FDF6EA] block">
                    {currentQuip}
                  </span>
                  <span className="mt-2 block text-[11px] font-bold text-[#FF9400] uppercase tracking-wider">
                    ↻ Реплика бокса {quipIdx + 1}/{HERO_ROTATION_QUOTES.length} — нажми для следующей
                  </span>
                </button>
              </SpeechBubble>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={COMPANY_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF9400] hover:bg-[#C7CAD0] text-[#0A0B0D] font-black text-sm sm:text-base"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
                Спросить в Telegram
              </a>

              <a
                href="#night-shift"
                className="manga-btn-outline inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#1D1E23] text-[#FDF6EA] font-extrabold text-sm sm:text-base"
              >
                Скетчи двоих в деле
                <ArrowRight className="w-4 h-4 text-[#FF9400] stroke-[2.5]" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 rounded-xl bg-[#1D1E23] border border-[#3E4046] text-xs text-[#F2EDE2]">
                <span className="inline-flex items-center gap-1 font-bold">
                  <Star className="w-4 h-4 fill-[#FF9400] text-[#FF9400]" />
                  {COMPANY_INFO.dgisRating} в 2ГИС
                </span>
                <span className="text-[#4A4C52]">•</span>
                <span className="font-bold">Гарантия 7 дней ДВС/КПП</span>
                <span className="text-[#4A4C52]">•</span>
                <span className="font-bold">10:00–19:00</span>
              </div>

              <GermanTrioPlate />
            </div>
          </div>

          {/* Правая колонка: обложка — немецкая тройка в две руки */}
          <div className="lg:col-span-6 relative">
            <div
              className="hidden sm:flex items-center gap-2 absolute -top-7 left-2 z-20 rotate-[-6deg] text-[#FF9400] select-none drop-shadow-[0_3px_8px_rgba(0,0,0,0.5)]"
            >
              <MangaGogogoSvg className="w-14 h-5" />
              <span className="font-manga text-2xl sm:text-3xl">ВЖУХ!</span>
            </div>

            <div className="manga-frame-accent">
              <div className="bg-[#1D1E23] border-b border-[#45474D] px-4 py-2.5 flex items-center justify-between text-[11px] font-black tracking-wider">
                <span className="text-[#F2EDE2]">СЕВЕР-5 → ИГАРСКАЯ 64 К3 • ДВОЕ В БОКСЕ</span>
                <span className="text-[#FF9400]">НСК, СИБИРЬ</span>
              </div>

              <div className="relative bg-[#0A0B0D]">
                <img
                  src={germanTrioHero}
                  alt="Манга-скетч в серых тонах: двое механиков разбирают немецкую тройку — VW Polo, Skoda Rapid и Audi A6 в сибирском гараже"
                  className="w-full h-auto object-cover block manga-photo-grey-soft"
                />
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#1C1D22] to-transparent" />
                <div className="pointer-events-none absolute top-0 inset-x-0 h-10 halftone-grey opacity-40" />
              </div>

              <div className="bg-[#1D1E23] border-t border-[#45474D] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-xs font-bold text-[#D6D1C7]">
                  За окном — серые будни Сибири, в боксе — двое раздевают немецкую тройку.
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#F2EDE2] hover:text-white shrink-0"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FF9400]" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="hidden lg:block absolute -bottom-5 -right-5 w-36 h-16 halftone-dark border border-[#3E4046] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
