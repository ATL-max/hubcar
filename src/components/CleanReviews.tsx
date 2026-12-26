import React from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import { CLEAN_REVIEWS, COMPANY_INFO } from '../data/catalogData';

export const CleanReviews: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-manga text-3xl text-[#F2EDE2]">{COMPANY_INFO.dgisRating}</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-4 h-4 fill-[#FF9400] text-[#FF9400]" />
              ))}
            </div>
            <span className="text-xs font-bold text-[#9A9389] ml-1">
              в 2ГИС ({COMPANY_INFO.dgisVotes})
            </span>
          </div>
          <h2 className="font-manga text-2xl text-[#FDF6EA]">
            Что сказали водители после выезда из бокса
          </h2>
        </div>

        <a
          href={COMPANY_INFO.dgisReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="manga-btn-outline self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#1D1E23] text-xs font-extrabold text-[#FDF6EA]"
        >
          Все отзывы в 2ГИС
          <ArrowUpRight className="w-3.5 h-3.5 text-[#FF9400]" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CLEAN_REVIEWS.map((r, i) => (
          <div
            key={r.author}
            className={`manga-panel-dark rounded-lg p-5 flex flex-col justify-between ${
              i === 1 ? 'border-[#8A8B92]' : ''
            }`}
          >
            <p className="font-hand text-2xl font-bold text-[#FDF6EA] leading-snug">«{r.text}»</p>
            <div className="mt-4 pt-3 border-t border-dashed border-[#3E4046]">
              <div className="text-xs font-black text-[#F2EDE2]">{r.author}</div>
              <div className="text-[11px] font-semibold text-[#9A9389] mt-0.5">{r.source}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
