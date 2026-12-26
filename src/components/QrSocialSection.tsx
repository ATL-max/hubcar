import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowUpRight, X, Share2, Maximize2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalogData';
import { safeCopyText, safeGetShareUrl } from '../utils/safeBrowser';
import { CarHubLogo } from './CarHubLogo';
import { ChapterHeader, SpeechBubble } from './MangaDecor';

interface QrTile {
  id: string;
  tag: string;
  title: string;
  handle: string;
  note: string;
  url: string;
  actionLabel: string;
  ratingBadge?: string;
}

interface QrSocialSectionProps {
  externalShareOpen?: boolean;
  onCloseExternalShare?: () => void;
}

export const QrSocialSection: React.FC<QrSocialSectionProps> = ({
  externalShareOpen = false,
  onCloseExternalShare,
}) => {
  const [zoomTile, setZoomTile] = useState<QrTile | null>(null);
  const [siteShareOpen, setSiteShareOpen] = useState(false);
  const [siteUrl, setSiteUrl] = useState(COMPANY_INFO.siteUrl);

  useEffect(() => {
    setSiteUrl(safeGetShareUrl(COMPANY_INFO.siteUrl));
  }, []);

  // Esc закрывает любые открытые QR-окна
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomTile(null);
        setSiteShareOpen(false);
        onCloseExternalShare?.();
      }
    };
    if (zoomTile || siteShareOpen || externalShareOpen) {
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
  }, [zoomTile, siteShareOpen, externalShareOpen, onCloseExternalShare]);

  const tiles: QrTile[] = [
    {
      id: 'tg',
      tag: 'ПОДПИСАТЬСЯ',
      title: 'Telegram',
      handle: COMPANY_INFO.telegramHandle,
      note: 'Свежие завозы, немецкая тройка и скидки',
      url: COMPANY_INFO.telegramUrl,
      actionLabel: 'Вступить в канал',
    },
    {
      id: 'max',
      tag: 'ПОДПИСАТЬСЯ',
      title: 'MAX',
      handle: 'CarHub54',
      note: 'Лента разбора и акции в MAX',
      url: COMPANY_INFO.maxUrl,
      actionLabel: 'Подписаться в MAX',
    },
    {
      id: 'dgis',
      tag: 'ОТЗЫВ',
      title: '2ГИС',
      handle: 'CarHub54',
      note: `Игарская, 64 к3, бокс 1113а • ${COMPANY_INFO.dgisVotes}`,
      url: COMPANY_INFO.dgisReviewUrl,
      actionLabel: 'Оставить отзыв',
      ratingBadge: `${COMPANY_INFO.dgisRating} ★`,
    },
    {
      id: 'ya',
      tag: 'ОТЗЫВ',
      title: 'Яндекс Карты',
      handle: 'CarHub54',
      note: 'Оцените наш сибирский бокс',
      url: COMPANY_INFO.yandexMapsUrl,
      actionLabel: 'Открыть в Яндексе',
      ratingBadge: '★★★★★',
    },
  ];

  const shareVisible = siteShareOpen || !!externalShareOpen;
  const closeShare = () => {
    setSiteShareOpen(false);
    onCloseExternalShare?.();
  };

  return (
    <section id="discounts" className="scroll-mt-24 sm:scroll-mt-28 manga-dark border-b border-[#2C2E33] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="flex-1">
            <ChapterHeader
              chapter="ГЛАВА 6"
              jpSub="CLUB CARHUB • СКИДКИ КЛУБА"
              title="Подписчикам — персональные скидки"
              note="Условия нашего клуба CarHub: подпишись на Telegram или MAX — и получишь приятную скидку. А отзыв на картах согревает бокс не хуже печки в сибирский мороз!"
              sfx="ДААА!"
              subSfx="VIP CLUB"
            />
          </div>
          <div className="hidden md:block md:max-w-xs mb-8">
            <SpeechBubble tailSide="right" variant="grey">
              <p className="font-hand text-2xl font-bold leading-tight text-[#0A0B0D]">
                «Скидка — как любовь: приятнее всего, когда взаимная!»
              </p>
            </SpeechBubble>
          </div>
        </div>

        <div className="flex justify-end mb-5">
          <button
            type="button"
            onClick={() => setSiteShareOpen(true)}
            className="manga-btn-outline inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1D1E23] text-xs font-extrabold text-[#FDF6EA] cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#FF9400]" />
            QR-визитка этого сайта
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiles.map((t) => (
            <div
              key={t.id}
              className="manga-panel-dark rounded-lg p-5 flex flex-col justify-between hover:border-[#8A8B92] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-[#26272B] border border-[#3E4046] text-[#F2EDE2] px-2 py-1 rounded">
                    {t.tag}
                  </span>
                  {t.ratingBadge && (
                    <span className="text-xs font-black text-[#F2EDE2]">{t.ratingBadge}</span>
                  )}
                </div>

                <div className="text-xl font-black text-[#FDF6EA]">{t.title}</div>
                <div className="text-xs font-bold text-[#D6D1C7] mb-1">{t.handle}</div>
                <p className="text-xs text-[#9A9389] leading-snug">{t.note}</p>
              </div>

              <div className="mt-5 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setZoomTile(t)}
                  className="relative group p-2.5 bg-white rounded-md border border-[#4A4C52] shadow-[0_2px_12px_rgba(0,0,0,0.3)] hover:scale-[1.03] transition cursor-pointer"
                  title="Развернуть QR-код на весь экран"
                >
                  <QRCodeSVG value={t.url} size={132} level="M" />
                  <span className="absolute -bottom-2 -right-2 w-6 h-6 rounded bg-[#FF9400] text-[#0A0B0D] flex items-center justify-center border border-[#4A4C52]">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </button>

                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-[#26272B] hover:bg-[#FF9400] text-[#FDF6EA] hover:text-[#0A0B0D] text-xs font-black border border-[#3E4046] hover:border-[#4A4C52] transition"
                >
                  {t.actionLabel}
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grey QR Zoom */}
      {zoomTile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/88 backdrop-blur-sm"
          onClick={() => setZoomTile(null)}
        >
          <div
            className="relative w-full max-w-sm manga-frame-accent"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomTile(null)}
              className="absolute top-3 right-3 p-2 rounded bg-[#2A2C31] text-[#F2EDE2] hover:bg-[#FF9400] hover:text-[#0A0B0D] cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
            <div className="flex justify-center mb-2 bg-[#1D1E23] pt-5">
              <CarHubLogo size="sm" showSubtitle={false} />
            </div>
            <div className="font-manga text-xl text-[#FDF6EA] text-center">{zoomTile.title}</div>
            <div className="text-xs font-bold text-[#C9C3B9] text-center mb-4">
              {zoomTile.handle}
            </div>
            <div className="flex justify-center px-6">
              <div className="p-4 bg-white rounded-md">
                <QRCodeSVG value={zoomTile.url} size={210} level="M" />
              </div>
            </div>
            <div className="px-6 pb-6 pt-4">
              <a
                href={zoomTile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn block w-full py-3 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-sm text-center"
              >
                {zoomTile.actionLabel}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Site Share QR */}
      {shareVisible && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/88 backdrop-blur-sm"
          onClick={closeShare}
        >
          <div
            className="relative w-full max-w-sm manga-frame-accent"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeShare}
              className="absolute top-3 right-3 p-2 rounded bg-[#2A2C31] text-[#F2EDE2] hover:bg-[#FF9400] hover:text-[#0A0B0D] cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
            <div className="flex justify-center mb-3 bg-[#1D1E23] pt-6">
              <CarHubLogo size="md" />
            </div>
            <div className="flex justify-center px-6">
              <div className="p-4 bg-white rounded-md">
                <QRCodeSVG value={siteUrl} size={210} level="M" />
              </div>
            </div>
            <div className="px-6 pb-6 pt-4">
              <button
                type="button"
                onClick={() => safeCopyText(siteUrl)}
                className="manga-btn w-full py-3 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-sm cursor-pointer text-center"
              >
                Скопировать ссылку
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
