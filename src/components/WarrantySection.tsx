import React, { useState } from 'react';
import {
  ShieldCheck,
  Truck,
  FileText,
  Clock,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
} from 'lucide-react';
import { WARRANTY_RULES } from '../data/catalogData';
import { ChapterHeader } from './MangaDecor';

export const WarrantySection: React.FC = () => {
  const [openRules, setOpenRules] = useState(false);

  return (
    <section id="warranty" className="scroll-mt-24 sm:scroll-mt-28 max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20">
      <ChapterHeader
        chapter="ГЛАВА 7"
        jpSub="WARRANTY & RULES • ГАРАНТИЯ"
        title="Безопасный разбор: гарантия и возврат"
        note="Защита важна для обоих: держите наши пломбы и метки краской на месте до конца проверки!"
        sfx="ПЛОМБ!"
        subSfx="GUARANTEE"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
        <div className="manga-panel-dark rounded-lg p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="font-manga text-2xl text-[#F2EDE2]">7 дней</span>
            <Clock className="w-5 h-5 text-[#FF9400]" />
          </div>
          <div className="text-sm font-black text-[#FDF6EA] mb-1">На двигатели и КПП</div>
          <p className="text-xs text-[#C9C3B9] leading-relaxed">
            Время на установку и проверку снятого агрегата.
          </p>
        </div>

        <div className="manga-panel-dark rounded-lg p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="font-manga text-2xl text-[#FDF6EA]">3 дня</span>
            <ShieldCheck className="w-5 h-5 text-[#FF9400]" />
          </div>
          <div className="text-sm font-black text-[#FDF6EA] mb-1">На остальные запчасти</div>
          <p className="text-xs text-[#C9C3B9] leading-relaxed">
            При отправке через ТК срок считается со дня получения в ТК.
          </p>
        </div>

        <div className="manga-panel-dark rounded-lg p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="font-manga text-2xl text-[#F2EDE2]">500 ₽</span>
            <Truck className="w-5 h-5 text-[#FF9400]" />
          </div>
          <div className="text-sm font-black text-[#FDF6EA] mb-1">Доставка до ТК по НСК</div>
          <p className="text-xs text-[#C9C3B9] leading-relaxed">
            СДЭК, Энергия, Деловые Линии. По городу — Яндекс Доставка.
          </p>
        </div>

        <div className="rounded-lg p-5 bg-[#FF9400] border border-[#4A4C52]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-manga text-2xl text-[#0A0B0D]">Стоп!</span>
            <AlertTriangle className="w-5 h-5 text-[#0A0B0D]" />
          </div>
          <div className="text-sm font-black text-[#0A0B0D] mb-1">Метки и пломбы</div>
          <p className="text-xs text-[#1D1E23] font-bold leading-relaxed">
            Нельзя смывать или снимать маркировку — иначе возврат не принимается.
          </p>
        </div>
      </div>

      <div className="manga-panel-dark rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setOpenRules(!openRules)}
          className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 hover:bg-[#26272B] transition text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#FF9400] shrink-0" />
            <div>
              <div className="text-sm font-black text-[#FDF6EA]">
                Полная памятка покупателя CarHub54 (пункты 1 — 2.3.3)
              </div>
              <div className="text-xs text-[#9A9389]">Официальный текст — без сокращений</div>
            </div>
          </div>
          <div className="inline-flex items-center gap-1 text-xs font-black text-[#F2EDE2] shrink-0">
            <span className="hidden sm:inline">{openRules ? 'Свернуть' : 'Открыть'}</span>
            {openRules ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openRules && (
          <div className="px-5 sm:px-8 pb-8 pt-5 border-t border-[#3E4046] bg-[#191A1D] space-y-6 text-sm text-[#E8E2D8] leading-relaxed">
            <div>
              <h4 className="font-black text-[#FDF6EA] mb-2">1. Гарантия на б/у запчасти</h4>
              <p>
                При покупке на авторазборе CarHub54 время на установку и проверку —{' '}
                <strong className="text-white">7 дней для двигателей и КПП</strong>, для остальных
                запчастей — <strong className="text-white">3 дня</strong>. При условии доставки б/у
                запасных частей транспортной компанией, время на установку и проверку отсчитывается
                со дня получения запчасти в ТК.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-black text-[#FDF6EA]">2.1 Возврат товара надлежащего качества</h4>
              <p>
                Возврат товара бывшего в употреблении возможен в течение установленных гарантией
                сроков. Осуществляется при выполнении следующих условий:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                {WARRANTY_RULES.returnConditionsGood.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
              <p className="pt-2 font-black text-[#FDF6EA]">Исключения:</p>
              <ol className="list-decimal pl-5 space-y-1">
                {WARRANTY_RULES.exceptions.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ol>
              <p className="mt-3 p-3.5 rounded-md bg-[#FF9400]/15 border border-[#FF9400]/50 text-[#F2EDE2] text-xs sm:text-sm font-bold">
                {WARRANTY_RULES.paintMarkWarning}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-black text-[#FDF6EA]">2.2 Возврат товара ненадлежащего качества</h4>
              <p>
                Все операции по возврату осуществляются при наличии сопроводительных документов.
                Рассмотрение возврата б/у детали возможно при предоставлении:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                {WARRANTY_RULES.defectDocs.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-black text-[#FDF6EA]">2.3 Сроки и условия возврата денежных средств</h4>
              {WARRANTY_RULES.refundTerms.map((r, i) => (
                <p key={i} className="text-xs sm:text-sm">
                  {r}
                </p>
              ))}
            </div>

            <div className="pt-3 border-t border-[#3E4046] space-y-1.5 text-xs sm:text-sm font-black text-[#FDF6EA]">
              {WARRANTY_RULES.importantFootnotes.map((n, i) => (
                <p key={i}>{n}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
