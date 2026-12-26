import React, { useState } from 'react';
import { Send, PhoneCall, Check, Banknote, Truck, FileCheck2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalogData';
import { safeCopyText } from '../utils/safeBrowser';
import { ChapterHeader, SpeechBubble } from './MangaDecor';
import duoCouch from '../assets/manga/two-workers-couch.jpg';

const CONDITIONS = [
  'Много сосёт (жрёт бюджет и масло)',
  'Битая после ДТП',
  'Устал мотор или коробка',
  'Не на ходу / просится на разбор',
];

export const CastingBuyoutSection: React.FC = () => {
  const [carModel, setCarModel] = useState('');
  const [condition, setCondition] = useState(CONDITIONS[0]);
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      'Заявка на выкуп авто — CarHub54',
      `Автомобиль: ${carModel || 'уточню в чате'}`,
      `Состояние: ${condition}`,
      `Телефон: ${phone || 'свяжусь в Telegram'}`,
    ].join('\n');

    safeCopyText(text);
    setSent(true);
    window.open(COMPANY_INFO.telegramUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="buyout"
      className="scroll-mt-24 sm:scroll-mt-28 manga-surface border-b border-[#2C2E33] py-14 sm:py-20 relative overflow-hidden"
    >
      <div className="hatch-graphite h-3 w-full absolute top-0 inset-x-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 pt-2">
        <ChapterHeader
          chapter="ГЛАВА 5"
          jpSub="BUYOUT & CASTING • КОЖАНЫЙ ДИВАН"
          title="Срочный выкуп и наш «кожаный диван»"
          note="Оценим по фото за 10 минут, приедем своим эвакуатором, оформим официальный ДКП и выплатим деньги сразу."
          sfx="ДЗЫНЬ!"
          subSfx="CASH ONLY"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Слева: двое рабочих + диван + фирменная реплика */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full">
              <div className="mb-4">
                <SpeechBubble tailSide="left" variant="grey">
                  <p className="font-hand text-3xl sm:text-[34px] font-bold text-[#0A0B0D] leading-[1.06]">
                    Она много сосет — давай её сюда, к нам на кожаный диван!
                  </p>
                </SpeechBubble>
              </div>

              <div className="manga-frame-accent">
                <img
                  src={duoCouch}
                  alt="Манга-скетч в серых тонах: двое рабочих CarHub54 у кожаного дивана на фоне разобранного автомобиля на подъёмнике"
                  className="w-full h-auto block object-cover manga-photo-grey-soft"
                />
                <div className="bg-[#1D1E23] border-t border-[#3E4046] text-[#F2EDE2] text-center py-2.5 px-3 text-xs font-black tracking-widest uppercase">
                  Двое рабочих • Диван готов • Подъёмник ждёт
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="manga-panel-ink rounded-lg p-3 text-center">
                  <Banknote className="w-5 h-5 mx-auto text-[#FF9400] mb-1 stroke-[2.3]" />
                  <div className="text-xs font-black text-[#FDF6EA]">Деньги сразу</div>
                </div>
                <div className="manga-panel-ink rounded-lg p-3 text-center">
                  <Truck className="w-5 h-5 mx-auto text-[#FF9400] mb-1 stroke-[2.3]" />
                  <div className="text-xs font-black text-[#FDF6EA]">Эвакуатор наш</div>
                </div>
                <div className="manga-panel-ink rounded-lg p-3 text-center">
                  <FileCheck2 className="w-5 h-5 mx-auto text-[#FF9400] mb-1 stroke-[2.3]" />
                  <div className="text-xs font-black text-[#FDF6EA]">Договор ДКП</div>
                </div>
              </div>
            </div>
          </div>

          {/* Справа: анкета выкупа */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="manga-panel-dark rounded-lg p-6 sm:p-8 space-y-5"
            >
              <div className="border-b border-[#3E4046] pb-4">
                <h3 className="font-manga text-xl text-[#FDF6EA]">АНКЕТА НА КАСТИНГ АВТО</h3>
                <p className="text-xs font-medium text-[#C9C3B9] mt-1">
                  Выкупаем немцев, JDM, Корею и ВАЗ: битые, со стуканувшим ДВС, без документов и
                  просто уставшие. Никакого свапа — только разбор.
                </p>
              </div>

              <div>
                <label className="block text-xs font-black text-[#F2EDE2] uppercase tracking-wider mb-2">
                  1. Что за автомобиль?
                </label>
                <input
                  type="text"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Например: Skoda Rapid 2019 или Mark II"
                  className="w-full px-4 py-3 rounded-md bg-[#1D1E23] border border-[#3E4046] focus:border-[#8A8B92] outline-none text-sm font-semibold text-[#FDF6EA] placeholder:text-[#7E7A70]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#F2EDE2] uppercase tracking-wider mb-2">
                  2. В какой «позе» сейчас тачка?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CONDITIONS.map((c) => {
                    const active = condition === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCondition(c)}
                        className={`text-left px-3.5 py-2.5 rounded-md border text-xs font-extrabold transition cursor-pointer ${
                          active
                            ? 'bg-[#FF9400] border-[#4A4C52] text-[#0A0B0D]'
                            : 'bg-[#1D1E23] border-[#3E4046] text-[#E8E2D8] hover:border-[#8A8B92]'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-[#F2EDE2] uppercase tracking-wider mb-2">
                  3. Куда перезвонить?
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-4 py-3 rounded-md bg-[#1D1E23] border border-[#3E4046] focus:border-[#8A8B92] outline-none text-sm font-semibold text-[#FDF6EA] placeholder:text-[#7E7A70]"
                />
              </div>

              {sent && (
                <div className="flex items-start gap-2 p-3.5 rounded-md bg-[#FF9400]/15 border border-[#FF9400]/50 text-xs font-bold text-[#F2EDE2]">
                  <Check className="w-4 h-4 shrink-0 mt-0.5 stroke-[3]" />
                  <span>
                    Анкета скопирована! Вставьте её сообщением в открывшемся чате{' '}
                    {COMPANY_INFO.telegramHandle} и приложите пару фото.
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="manga-btn flex-1 inline-flex items-center justify-center gap-2 py-4 rounded-md bg-[#FF9400] hover:bg-[#C7CAD0] text-[#0A0B0D] font-black text-sm sm:text-base cursor-pointer"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                  Сдать её на «кожаный диван»
                </button>

                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="manga-btn-outline sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-sm"
                >
                  <PhoneCall className="w-4 h-4 text-[#FF9400]" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
