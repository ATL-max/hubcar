import React, { useState } from 'react';
import { MapPin, PhoneCall, Clock, Navigation, ExternalLink, Map as MapIcon } from 'lucide-react';
import { COMPANY_INFO, MAP_COORDS } from '../data/catalogData';
import { CarHubLogo } from './CarHubLogo';

const YANDEX_WIDGET_SRC = `https://yandex.ru/map-widget/v1/?ll=${MAP_COORDS.lon}%2C${MAP_COORDS.lat}&z=17&pt=${MAP_COORDS.lon}%2C${MAP_COORDS.lat}%2Cpm2rdm`;

export const ContactsMapSection: React.FC = () => {
  const [showLiveMap, setShowLiveMap] = useState(false);

  return (
    <section id="contacts" className="scroll-mt-24 sm:scroll-mt-28 manga-dark border-t border-[#2C2E33] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 manga-panel-dark rounded-lg overflow-hidden">
          {/* Left Info */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-[#3E4046]">
            <div className="space-y-4">
              <span className="inline-block bg-[#FF9400] text-[#0A0B0D] text-xs font-black px-3 py-1 uppercase tracking-widest rounded">
                Точка на карте • Игарская 64 к3, бокс 1113а
              </span>

              <h2 className="font-manga text-2xl sm:text-3xl text-[#FDF6EA] leading-tight">
                Приезжайте. Но позвоните заранее.
              </h2>

              <p className="font-hand text-2xl font-bold text-[#F2EDE2] leading-tight">
                «Мы за взаимное согласие: предварительный звонок — залог горячей встречи».
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FF9400] shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <div className="font-black text-[#FDF6EA] text-base">{COMPANY_INFO.fullAddress}</div>
                    <div className="text-xs text-[#9A9389] mt-0.5">{COMPANY_INFO.landmark}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#FF9400] shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="font-black text-[#FDF6EA] text-xl hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <div className="text-xs text-[#9A9389]">Склад, запчасти и выкуп авто</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#FF9400] shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <div className="font-black text-[#FDF6EA] text-base">{COMPANY_INFO.hours}</div>
                    <div className="text-xs font-black text-[#F2EDE2] mt-0.5">
                      {COMPANY_INFO.hoursNote}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <a
                href={COMPANY_INFO.dgisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn inline-flex items-center justify-center gap-2 py-3 px-3 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-xs"
              >
                <Navigation className="w-3.5 h-3.5" />
                Маршрут в 2ГИС
              </a>
              <a
                href={COMPANY_INFO.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn-outline inline-flex items-center justify-center gap-2 py-3 px-3 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-xs"
              >
                CarHub54.ru
                <ExternalLink className="w-3.5 h-3.5 text-[#FF9400]" />
              </a>
            </div>
          </div>

          {/* Right Map (Grey Siberian Schematic or Live Map) */}
          <div className="lg:col-span-7 relative min-h-[400px] bg-[#191A1D] flex items-center justify-center p-6 pt-16">
            <div className="absolute top-4 left-4 z-10 inline-flex p-1 rounded-md bg-[#1D1E23] border border-[#3E4046]">
              <button
                type="button"
                onClick={() => setShowLiveMap(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-black transition cursor-pointer ${
                  !showLiveMap ? 'bg-[#FF9400] text-[#0A0B0D]' : 'text-[#E8E2D8] hover:text-white'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                Схема
              </button>
              <button
                type="button"
                onClick={() => setShowLiveMap(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-black transition cursor-pointer ${
                  showLiveMap ? 'bg-[#FF9400] text-[#0A0B0D]' : 'text-[#E8E2D8] hover:text-white'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                Живая карта
              </button>
            </div>

            {showLiveMap ? (
              <div className="absolute inset-0 bg-[#191A1D]">
                <iframe
                  src={YANDEX_WIDGET_SRC}
                  title="CarHub54 на карте — Игарская 64 к3, бокс 1113а"
                  className="w-full h-full border-0 grayscale contrast-[0.92] brightness-[0.88]"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            ) : (
              <>
                <svg
                  viewBox="0 0 800 500"
                  className="absolute inset-0 w-full h-full opacity-80 pointer-events-none"
                  fill="none"
                >
                  <rect width="800" height="500" fill="#191A1D" />
                  <path d="M0 95 L800 140" stroke="#2C2E33" strokeWidth="14" />
                  <path d="M140 0 L130 500" stroke="#2C2E33" strokeWidth="18" />
                  <path d="M135 280 L800 325" stroke="#FF9400" strokeOpacity="0.35" strokeWidth="10" />
                  <g fill="#26272B" stroke="#3E4046" strokeWidth="2">
                    <rect x="180" y="60" width="28" height="90" rx="3" transform="rotate(14 180 60)" />
                    <rect x="220" y="70" width="28" height="90" rx="3" transform="rotate(14 220 70)" />
                    <rect x="260" y="80" width="28" height="90" rx="3" transform="rotate(14 260 80)" />
                    <rect x="480" y="150" width="220" height="28" rx="4" transform="rotate(8 480 150)" />
                    <rect x="475" y="192" width="220" height="28" rx="4" transform="rotate(8 475 192)" />
                    <rect x="250" y="340" width="60" height="110" rx="5" />
                    <rect x="560" y="365" width="75" height="95" rx="5" />
                  </g>
                  <text x="610" y="55" fill="#9A9389" fontSize="13" fontWeight="700">ул. Мясниковой</text>
                  <text x="235" y="50" fill="#9A9389" fontSize="12" fontWeight="700">ГСК «Волна»</text>
                  <text x="235" y="200" fill="#9A9389" fontSize="12" fontWeight="700">ГСК «Север-5»</text>
                  <text x="580" y="308" fill="#F2EDE2" fontSize="14" fontWeight="900">ул. Игарская, 64 к3, бокс 1113а</text>
                </svg>

                <div className="relative z-[1] max-w-xs w-full manga-frame-accent p-5 text-center space-y-3 bg-[#1D1E23]/95 backdrop-blur">
                  <div className="mx-auto w-12 h-12 rounded-md bg-[#FF9400] border border-[#4A4C52] text-[#0A0B0D] flex items-center justify-center">
                    <MapPin className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div className="flex justify-center">
                    <CarHubLogo size="sm" showSubtitle={false} />
                  </div>
                  <div className="text-base sm:text-lg font-black text-[#FDF6EA] leading-snug">Игарская улица, 64 к3, бокс 1113а</div>
                  <div className="text-xs font-semibold text-[#9A9389]">Калининский район • Новосибирск</div>
                  <button
                    type="button"
                    onClick={() => setShowLiveMap(true)}
                    className="manga-btn w-full py-2.5 rounded-md bg-[#FF9400] text-[#0A0B0D] text-xs font-black cursor-pointer"
                  >
                    Открыть живую Яндекс Карту
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
