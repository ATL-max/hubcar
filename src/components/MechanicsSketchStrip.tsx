import React, { useEffect, useState } from 'react';
import { Eye, X, Wrench } from 'lucide-react';
import { GERMAN_TRIO_CODES } from '../data/catalogData';
import { ChapterHeader, GermanTrioPlate, SpeechBubble, TsurikawaIcon, WakabaMark } from './MangaDecor';
import duoDoors from '../assets/manga/duo-strip-doors.jpg';
import duoHood from '../assets/manga/duo-strip-hood.jpg';
import germanTrioStrip from '../assets/manga/german-trio-strip.jpg';
import duoCouch from '../assets/manga/two-workers-couch.jpg';

interface ComicFrame {
  id: string;
  frameNo: string;
  jpCaption: string;
  sfx: string;
  title: string;
  bubble: string;
  subline: string;
  image: string;
  alt: string;
}

const FRAMES: ComicFrame[] = [
  {
    id: 'trio',
    frameNo: 'КАДР 01 • НЕМЕЦКАЯ ТРОЙКА',
    jpCaption: 'VW / ŠKODA / AUDI',
    sfx: 'РАЗДЕВАЕМ!',
    title: 'Немецкая тройка встала в ряд',
    bubble: '«Polo, Rapid и A6 заехали втроём — и к вечеру от них остались только живые запчасти!»',
    subline: 'Серые будни Сибири: трое доноров в ряд, инструменты разложены, двое механиков работают в две руки. Никакого свапа — только разбор и продажа б/у.',
    image: germanTrioStrip,
    alt: 'Манга-скетч в серых тонах: три разобранных немецких авто — VW Polo, Skoda Rapid и Audi A6 — в ряд в сибирском гараже',
  },
  {
    id: 'doors',
    frameNo: 'КАДР 02 • ДВЕРИ СНИМАЕМ ВМЕСТЕ',
    jpCaption: 'СНЯТИЕ ДВЕРИ',
    sfx: 'ЩЁЛК!',
    title: 'Сверху — один откручивает, второй держит',
    bubble: '«Держи дверь — сейчас срываю петли и вынимаем стекло целиком!»',
    subline: 'Двери в родной краске — самый редкий товар на складе. Один скручивает болты, второй аккуратно снимает обшивку и вытягивает проводку.',
    image: duoDoors,
    alt: 'Манга-скетч в серых тонах: двое механиков снимают переднюю дверь с немецкого седана одновременно',
  },
  {
    id: 'hood',
    frameNo: 'КАДР 03 • ПЕРЕДНИК В ДВЕ РУКИ',
    jpCaption: 'РАДИАТОР И БАМПЕР',
    sfx: 'БАЦ!',
    title: 'Снизу — бампер на тележку, сверху — радиатор',
    bubble: '«Один скручивает радиатор, второй уже скатывает бампер на тележку!»',
    subline: 'Передок немецкой тройки разбирается аккуратно: фары, радиатор, бампер и усилитель уходят на склад с пломбами и OEM-номерами.',
    image: duoHood,
    alt: 'Манга-скетч в серых тонах: двое механиков снимают радиатор и бампер с немецкого седана в сибирском гараже',
  },
  {
    id: 'couch',
    frameNo: 'КАДР 04 • КОЖАНЫЙ ДИВАН',
    jpCaption: 'КОНЕЦ СМЕНЫ',
    sfx: 'КЛАСС!',
    title: 'После смены — ждём следующую',
    bubble: '«Она много сосет — давай её сюда, к нам на кожаный диван!»',
    subline: 'Смена закрыта, живые узлы разложены по полкам на Игарской — и мы уже готовы встречать следующий донор.',
    image: duoCouch,
    alt: 'Манга-скетч в серых тонах: двое механиков в сибирском боксе рядом с кожаным диваном и разобранным авто',
  },
];

export const MechanicsSketchStrip: React.FC = () => {
  const [zoomFrame, setZoomFrame] = useState<ComicFrame | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomFrame(null);
    };
    if (zoomFrame) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomFrame]);

  return (
    <section
      id="night-shift"
      className="scroll-mt-24 sm:scroll-mt-28 manga-surface border-b border-[#2C2E33] py-14 sm:py-20 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 right-0 w-72 h-72 halftone-grey opacity-40" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <ChapterHeader
          chapter="СЦЕНЫ БОКСА"
          jpSub="NIGHT SHIFT • ДВОЕ В ДЕЛЕ"
          title={
            <>
              Двое в боксе: <span className="text-[#FF9400]">как мы раздеваем</span> немецкую тройку
            </>
          }
          note="Настоящая гаражная раскадровка в серых тонах Сибири. Двери, передок, инструмент и кожаный диван — всё как в реальной смене на Игарской, 64 к3."
          sfx="ВЖУХ!"
          subSfx="NIGHT GARAGE"
        />

        {/* 4 Sequential Grey Manga Comic Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FRAMES.map((f, idx) => (
            <article
              key={f.id}
              className="manga-panel-dark rounded-lg overflow-hidden flex flex-col justify-between group hover:border-[#8A8B92] transition-colors"
            >
              <div>
                <div className="bg-[#1D1E23] border-b border-[#3E4046] px-3.5 py-2 flex items-center justify-between text-[10px] font-black tracking-wider">
                  <span className="text-[#F2EDE2]">{f.frameNo}</span>
                  <span className="text-[#9A9389]">{f.jpCaption}</span>
                </div>

                <div
                  onClick={() => setZoomFrame(f)}
                  className="relative aspect-[4/3] bg-[#0A0B0D] border-b border-[#3E4046] cursor-pointer"
                >
                  <img
                    src={f.image}
                    alt={f.alt}
                    loading="lazy"
                    className="w-full h-full object-cover manga-photo-grey group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 manga-screen-overlay-grey opacity-25" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1D22]/85 via-transparent to-black/25" />

                  <span
                    className={`absolute top-2 right-2 px-2 py-0.5 bg-[#FF9400] border border-[#4A4C52] text-[#0A0B0D] font-manga text-[10px] ${
                      idx % 2 === 0 ? 'rotate-2' : '-rotate-2'
                    }`}
                  >
                    {f.sfx}
                  </span>

                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/75 border border-[#5A5C63] text-[10px] font-bold text-[#F2EDE2] opacity-80 group-hover:opacity-100">
                    <Eye className="w-3 h-3 text-[#FF9400]" />
                    Увеличить
                  </span>
                </div>

                <div className="p-4 pb-3">
                  <SpeechBubble tailSide={idx % 2 === 0 ? 'left' : 'right'} variant="dark" className="mb-3">
                    <p className="font-hand text-[23px] sm:text-[25px] font-bold leading-[1.12] text-[#FDF6EA]">
                      {f.bubble}
                    </p>
                  </SpeechBubble>

                  <h3 className="text-base font-extrabold text-[#FDF6EA] mt-2">{f.title}</h3>
                  <p className="text-xs text-[#D6D1C7] leading-relaxed mt-1.5">{f.subline}</p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between text-[11px] font-bold text-[#9A9389] border-t border-[#2C2E33]">
                <span className="inline-flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-[#FF9400]" />
                  Игарская, 64 к3 • бокс 1113а
                </span>
                <button
                  type="button"
                  onClick={() => setZoomFrame(f)}
                  className="text-[#F2EDE2] hover:text-white cursor-pointer"
                >
                  Во весь экран →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Культура JDM + немецкая тройка */}
        <div className="mt-8 manga-panel-dark rounded-lg p-5 sm:p-6 relative overflow-hidden">
          <div className="hatch-graphite absolute inset-0 opacity-45 pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 flex items-start gap-4 min-w-0">
              <div className="w-12 h-12 rounded-lg bg-[#1D1E23] border border-[#FF9400] flex items-center justify-center shrink-0">
                <TsurikawaIcon className="w-7 h-7 text-[#F2EDE2]" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <WakabaMark className="w-4 h-4" />
                  <span className="text-xs font-black uppercase tracking-widest text-[#F2EDE2]">
                    Немецкая тройка & сибирский разбор
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D6D1C7] font-medium leading-relaxed">
                  Polo, Rapid и A6 — самые частые гости нашего бокса. Разбираем их в две руки, с
                  пломбами и аккуратно: ни свапа, ни «Франкенштейна» из трёх доноров. Только б/у
                  запчасти, только честная работа.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {GERMAN_TRIO_CODES.map((j) => (
                <div
                  key={j.code}
                  className="px-3 py-2 rounded-md bg-[#1D1E23] border border-[#3E4046]"
                  title={j.desc}
                >
                  <div className="text-[11px] font-black text-[#F2EDE2] tracking-wider">{j.code}</div>
                  <div className="text-[10px] text-[#9A9389] leading-snug mt-0.5">{j.desc}</div>
                </div>
              ))}
              <GermanTrioPlate className="col-span-2 sm:col-span-2 justify-self-start self-center" />
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Sketch Lightbox */}
      {zoomFrame && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/88 backdrop-blur-sm"
          onClick={() => setZoomFrame(null)}
        >
          <div
            className="relative w-full max-w-4xl manga-frame-accent"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#1D1E23] border-b border-[#3E4046]">
              <div className="text-xs font-black text-[#F2EDE2] tracking-wider uppercase">
                {zoomFrame.frameNo} • {zoomFrame.jpCaption}
              </div>
              <button
                type="button"
                onClick={() => setZoomFrame(null)}
                className="p-1.5 rounded bg-[#2A2C31] text-[#F2EDE2] hover:bg-[#FF9400] hover:text-[#0A0B0D] transition cursor-pointer"
                aria-label="Закрыть"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
            <div className="bg-[#0A0B0D]">
              <img
                src={zoomFrame.image}
                alt={zoomFrame.alt}
                className="w-full max-h-[70vh] object-contain mx-auto manga-photo-grey-soft"
              />
            </div>
            <div className="p-4 sm:p-6 bg-[#1D1E23] border-t border-[#3E4046] space-y-1.5">
              <div className="font-hand text-2xl sm:text-3xl font-bold text-[#FDF6EA]">
                {zoomFrame.bubble}
              </div>
              <p className="text-xs sm:text-sm text-[#D6D1C7]">{zoomFrame.subline}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
