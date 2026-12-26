import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { DOUBLE_QUOTES } from '../data/quotesData';
import { safeCopyText } from '../utils/safeBrowser';
import { ChapterHeader, SpeechBubble } from './MangaDecor';

const INITIAL_COUNT = 12;
const STEP = 12;

export const QuotesWall: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = DOUBLE_QUOTES.slice(0, visibleCount);
  const hasMore = visibleCount < DOUBLE_QUOTES.length;

  const handleCopy = (id: string, text: string) => {
    safeCopyText(`«${text}» — CarHub54`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="quotes" className="scroll-mt-24 sm:scroll-mt-28 manga-dark border-b border-[#2C2E33] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ChapterHeader
          chapter="СПЕЦВЫПУСК 18+"
          jpSub="GARAGE QUOTES • СЕРЫЕ БУДНИ"
          title="Реплики бокса без купюр"
          note="Всё, что говорят в гараже на Игарской, когда капот открыт, а двое работают в две руки. Немецкая тройка, японцы, корейцы — у всех свой характер. Жми и копируй!"
          sfx="ХАХА!"
          subSfx="18+ EDITION"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 items-start">
          {visible.map((q, i) => {
            const sides: ('left' | 'right')[] = ['left', 'right'];
            const side = sides[i % 2];
            return (
              <SpeechBubble
                key={q.id}
                tailSide={side}
                variant="dark"
                className={i % 2 === 1 ? 'lg:mt-2' : ''}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-black tracking-widest uppercase text-[#F2EDE2] bg-[#26272B] px-2 py-0.5 border border-[#3E4046] rounded">
                    #{q.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(q.id, q.text)}
                    className={`p-1 rounded transition cursor-pointer ${
                      copiedId === q.id
                        ? 'bg-[#FF9400]/20 text-[#F2EDE2]'
                        : 'text-[#8F8A80] hover:text-[#F2EDE2]'
                    }`}
                    title="Скопировать цитату"
                    aria-label="Скопировать цитату"
                  >
                    {copiedId === q.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="font-hand text-[25px] sm:text-[27px] font-bold leading-[1.13] text-[#FDF6EA]">
                  {q.text}
                </p>
              </SpeechBubble>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) => Math.min(DOUBLE_QUOTES.length, prev + STEP))
              }
              className="manga-btn px-6 py-3.5 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-sm cursor-pointer"
            >
              Ещё реплики! (осталось {DOUBLE_QUOTES.length - visibleCount})
            </button>
          )}
          {visibleCount > INITIAL_COUNT && (
            <button
              type="button"
              onClick={() => setVisibleCount(INITIAL_COUNT)}
              className="manga-btn-outline px-5 py-3.5 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-sm cursor-pointer"
            >
              Свернуть страницу
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
