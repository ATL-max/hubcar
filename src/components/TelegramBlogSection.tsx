import React, { useEffect, useState } from 'react';
import {
  Send,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Quote,
  Pencil,
  Camera,
} from 'lucide-react';
import { BLOG_POSTS, BlogPostItem } from '../data/blogData';
import { COMPANY_INFO } from '../data/catalogData';
import { ChapterHeader } from './MangaDecor';

const FILTERS = [
  { id: 'all', label: 'Все главы' },
  { id: 'cars', label: 'Доноры целиком' },
  { id: 'engines', label: 'Двигатели и цены' },
  { id: 'life', label: 'Жизнь бокса' },
];

export const TelegramBlogSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openPost, setOpenPost] = useState<BlogPostItem | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [mangaFilter, setMangaFilter] = useState(true);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPost(null);
    };
    if (openPost) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [openPost]);

  const filtered = BLOG_POSTS.filter((p) => activeFilter === 'all' || p.category === activeFilter);

  const openReader = (post: BlogPostItem) => {
    setOpenPost(post);
    setActiveImgIdx(0);
  };

  const photoClass = mangaFilter ? 'manga-photo-grey' : 'manga-photo-grey-soft';

  return (
    <section id="blog" className="scroll-mt-24 sm:scroll-mt-28 manga-surface border-b border-[#2C2E33] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ChapterHeader
          chapter="ГЛАВА 3"
          jpSub="LIVE FROM TELEGRAM • ЖИВЫЕ ПОСТЫ"
          title="Блог: живые разборки из Telegram"
          note="Настоящие машины из нашего бокса на Игарской. По умолчанию снимки показаны как серые манга-кадры — одним нажатием можно включить живое цветное фото!"
          sfx="БАМ!"
          subSfx="STAGE 3"
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-extrabold transition cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-[#FF9400] text-[#0A0B0D] border border-[#4A4C52]'
                    : 'bg-[#1D1E23] text-[#E8E2D8] border border-[#3E4046] hover:border-[#8A8B92] hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 rounded-md bg-[#1D1E23] border border-[#3E4046]">
              <button
                type="button"
                onClick={() => setMangaFilter(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-extrabold transition cursor-pointer ${
                  mangaFilter ? 'bg-[#FF9400] text-[#0A0B0D]' : 'text-[#E8E2D8] hover:text-white'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                Серая манга
              </button>
              <button
                type="button"
                onClick={() => setMangaFilter(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-extrabold transition cursor-pointer ${
                  !mangaFilter ? 'bg-[#FF9400] text-[#0A0B0D]' : 'text-[#E8E2D8] hover:text-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                Цветное фото
              </button>
            </div>

            <a
              href={COMPANY_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="manga-btn-outline inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-xs"
            >
              <Send className="w-3.5 h-3.5 text-[#FF9400]" />
              Канал @CAR_HUB54
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="manga-panel-dark rounded-lg overflow-hidden flex flex-col justify-between group hover:border-[#8A8B92] transition-colors"
            >
              <div>
                <div
                  onClick={() => openReader(post)}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#3E4046] bg-[#0A0B0D] cursor-pointer"
                >
                  <img
                    src={post.images[0]}
                    alt={post.title}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${photoClass}`}
                  />
                  {mangaFilter && (
                    <div className="pointer-events-none absolute inset-0 manga-screen-overlay-grey opacity-30" />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1D22]/85 via-transparent to-black/30" />

                  <div className="absolute top-2.5 left-2.5 bg-[#1D1E23]/95 border border-[#FF9400] px-2.5 py-1 text-[10px] font-black text-[#F2EDE2]">
                    {post.tag}
                  </div>

                  {post.isVideo && (
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 bg-[#FF9400] border border-[#4A4C52] text-[#0A0B0D] text-[10px] font-black">
                      <Play className="w-3 h-3 fill-[#0A0B0D]" />
                      ВИДЕО
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#9A9389]">
                    <span>{post.dateLabel}</span>
                    <span>{COMPANY_INFO.telegramHandle}</span>
                  </div>
                  <h3
                    onClick={() => openReader(post)}
                    className="text-base sm:text-[17px] font-extrabold text-[#FDF6EA] group-hover:text-white transition-colors leading-snug cursor-pointer"
                  >
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#C9C3B9] leading-relaxed line-clamp-3">
                    {post.lead}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 flex items-center justify-between gap-2 pt-3 border-t border-[#2C2E33]">
                <button
                  type="button"
                  onClick={() => openReader(post)}
                  className="text-xs font-black text-[#FDF6EA] hover:text-white transition cursor-pointer"
                >
                  Читать разбор →
                </button>

                <a
                  href={post.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D6D1C7] hover:text-[#F2EDE2]"
                >
                  В Telegram
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 manga-panel-dark rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#D6D1C7] font-medium leading-relaxed max-w-3xl">
            <strong className="text-[#FDF6EA] font-black">Новые разборы — каждый день в @CAR_HUB54.</strong>{' '}
            GitHub Pages работает статично, поэтому свежие заводы в реальном времени всегда ждут в
            нашем Telegram-канале.
          </p>
          <a
            href={COMPANY_INFO.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="manga-btn shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-xs"
          >
            <Send className="w-3.5 h-3.5" />
            Открыть канал
          </a>
        </div>
      </div>

      {/* Grey Manga Reader Modal */}
      {openPost && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto"
          onClick={() => setOpenPost(null)}
        >
          <div
            className="relative w-full max-w-3xl manga-frame-accent my-4 sm:my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#1D1E23] border-b border-[#3E4046]">
              <div className="text-xs font-black tracking-wider uppercase text-[#F2EDE2]">
                БЛОГ CARHUB 54 • {openPost.dateLabel}
              </div>
              <button
                type="button"
                onClick={() => setOpenPost(null)}
                className="p-1.5 rounded bg-[#2A2C31] text-[#F2EDE2] hover:bg-[#FF9400] hover:text-[#0A0B0D] transition cursor-pointer"
                aria-label="Закрыть"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>
            </div>

            <div className="p-4 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto bg-[#1C1D22]">
              <h3 className="font-manga text-xl sm:text-3xl text-[#FDF6EA] leading-tight">
                {openPost.title}
              </h3>

              <div className="space-y-2.5">
                <div className="relative manga-frame overflow-hidden bg-[#0A0B0D] aspect-[4/3]">
                  <img
                    src={openPost.images[activeImgIdx] || openPost.images[0]}
                    alt={openPost.title}
                    className={`w-full h-full object-cover ${photoClass} ${
                      openPost.images.length === 1 && openPost.isVideo ? 'object-contain' : ''
                    }`}
                  />
                  {mangaFilter && (
                    <div className="pointer-events-none absolute inset-0 manga-screen-overlay-grey opacity-30" />
                  )}

                  {openPost.isVideo && activeImgIdx === 0 && (
                    <a
                      href={openPost.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center bg-black/30"
                    >
                      <span className="manga-btn px-4 py-3 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-xs sm:text-sm flex items-center gap-2">
                        <Play className="w-4 h-4 fill-[#0A0B0D]" />
                        Смотреть видео в Telegram
                      </span>
                    </a>
                  )}

                  {openPost.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImgIdx((i) => (i === 0 ? openPost.images.length - 1 : i - 1))
                        }
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 border border-[#6E6E76] text-white flex items-center justify-center hover:bg-[#FF9400] hover:text-[#0A0B0D] cursor-pointer"
                        aria-label="Назад"
                      >
                        <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveImgIdx((i) => (i + 1) % openPost.images.length)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 border border-[#6E6E76] text-white flex items-center justify-center hover:bg-[#FF9400] hover:text-[#0A0B0D] cursor-pointer"
                        aria-label="Вперёд"
                      >
                        <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 left-3 bg-black/85 border border-[#FF9400] px-3 py-1 text-xs font-black text-[#F2EDE2]">
                    КАДР {activeImgIdx + 1} / {openPost.images.length}
                  </div>
                </div>

                {openPost.images.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="grid grid-cols-4 gap-2 flex-1">
                      {openPost.images.map((img, i) => (
                        <button
                          key={img}
                          type="button"
                          onClick={() => setActiveImgIdx(i)}
                          className={`aspect-[16/10] rounded overflow-hidden border-2 transition cursor-pointer ${
                            i === activeImgIdx
                              ? 'border-[#FF9400]'
                              : 'border-[#3E4046] opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt="" className={`w-full h-full object-cover ${photoClass}`} />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setMangaFilter(!mangaFilter)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#3E4046] bg-[#1D1E23] text-xs font-bold text-[#F2EDE2] hover:border-[#8A8B92] cursor-pointer"
                    >
                      {mangaFilter ? (
                        <Camera className="w-3.5 h-3.5 text-[#FF9400]" />
                      ) : (
                        <Pencil className="w-3.5 h-3.5 text-[#FF9400]" />
                      )}
                      {mangaFilter ? 'Показать цветные фото' : 'Серая манга'}
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#E8E2D8] leading-relaxed font-medium">
                {openPost.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="rounded-lg border border-[#3E4046] overflow-hidden bg-[#1D1E23]">
                <div className="bg-[#FF9400] px-4 py-2 text-xs font-black uppercase text-[#0A0B0D]">
                  Характеристики донора из Telegram
                </div>
                <div className="divide-y divide-[#2C2E33]">
                  {openPost.specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="text-[#9A9389]">{s.label}</span>
                      <span className="font-bold text-[#FDF6EA] text-right">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <blockquote className="bg-[#1D1E23] border-l-2 border-[#FF9400] rounded-r-lg p-4 sm:p-5">
                <div className="flex items-center gap-1.5 text-xs font-black text-[#F2EDE2] mb-2">
                  <Quote className="w-3.5 h-3.5 text-[#FF9400]" />
                  Дословно из @CAR_HUB54:
                </div>
                <pre className="font-sans whitespace-pre-wrap text-xs sm:text-sm text-[#D6D1C7] leading-relaxed">
                  {openPost.quoteFromTelegram}
                </pre>
              </blockquote>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={openPost.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="manga-btn flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-sm"
                >
                  <Send className="w-4 h-4" />
                  Открыть пост в Telegram
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="manga-btn-outline sm:w-auto inline-flex items-center justify-center px-5 py-3.5 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-sm"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
