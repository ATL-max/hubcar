import React from 'react';

export const MangaSvgDefs: React.FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      <filter id="pencil-rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="11" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

/* Т-образное кольцо цурикава — знак JDM-культуры */
export const TsurikawaIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 36 42" fill="none" className={className} aria-hidden="true">
    <rect x="14" y="2" width="8" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.5" />
    <path d="M18 12V17" stroke="#FF9400" strokeWidth="3" strokeLinecap="round" />
    <circle cx="18" cy="28" r="10" stroke="#FF9400" strokeWidth="3.2" />
    <circle cx="18" cy="28" r="4" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
  </svg>
);

export const WakabaMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 4L4 9.5V20L12 15.5V4Z" fill="#FF9400" stroke="#0A0B0D" strokeWidth="1.5" />
    <path d="M12 4L20 9.5V20L12 15.5V4Z" fill="#7A5320" stroke="#0A0B0D" strokeWidth="1.5" />
  </svg>
);

/* Vector manga "ゴゴゴ" rumble marks — всегда читается, никогда не превращается в tofu */
export const MangaGogogoSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-5' }) => (
  <svg viewBox="0 0 110 34" fill="none" className={className} aria-hidden="true">
    <g stroke="currentColor" strokeWidth="4.2" strokeLinecap="square" strokeLinejoin="miter">
      <path d="M6 8H24V24H6" />
      <path d="M27 5V11M32 5V11" />
      <path d="M42 8H60V24H42" />
      <path d="M63 5V11M68 5V11" />
      <path d="M78 8H96V24H78" />
      <path d="M99 5V11M104 5V11" />
    </g>
  </svg>
);

interface GermanTrioPlateProps {
  className?: string;
}

export const GermanTrioPlate: React.FC<GermanTrioPlateProps> = ({ className = '' }) => (
  <div
    className={`inline-flex flex-col items-center px-3 py-1.5 rounded-md bg-[#1D1E23] border border-[#42434B] select-none ${className}`}
  >
    <div className="text-[9px] font-black tracking-[0.16em] text-[#FF9400] leading-none">
      НСК • ГЕРМАНСКАЯ ТРОЙКА
    </div>
    <div className="font-manga text-sm sm:text-base tracking-wider text-[#F2EDE2] leading-tight mt-0.5">
      POLO • RAPID • A6
    </div>
  </div>
);

interface ChapterHeaderProps {
  chapter: string;
  title: React.ReactNode;
  note?: string;
  sfx?: string;
  subSfx?: string;
  jpSub?: string;
}

export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  chapter,
  title,
  note,
  sfx,
  subSfx,
  jpSub = 'СИБИРСКИЙ РАЗБОР • ТОМ 54',
}) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-block -rotate-1 bg-[#FF9400] text-[#0A0B0D] border border-[#5A3C10] px-3.5 py-1 text-xs font-black tracking-[0.16em] uppercase shadow-[0_2px_10px_rgba(255,148,0,0.18)]">
          {chapter}
        </span>
        <span className="text-[11px] font-extrabold text-[#9A9389] uppercase tracking-wider">
          {jpSub}
        </span>
      </div>

      <h2 className="font-manga text-2xl sm:text-3xl md:text-4xl text-[#FDF6EA] leading-tight tracking-tight">
        {title}
      </h2>

      {note && (
        <p className="text-sm sm:text-base text-[#C9C3B9] leading-relaxed max-w-2xl font-medium">
          {note}
        </p>
      )}
    </div>

    {sfx && (
      <div className="self-start md:self-auto shrink-0 hidden sm:block select-none">
        <div className="relative inline-block rotate-[7deg]">
          <svg viewBox="0 0 210 116" className="w-36 h-[78px] md:w-44 md:h-[92px] drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
            <polygon
              points="105,3 121,23 150,9 153,31 190,23 175,47 204,58 175,70 190,99 151,88 145,112 116,93 100,113 84,91 47,108 53,83 10,91 30,66 3,52 32,42 18,15 59,27 69,4"
              fill="#FF9400"
              stroke="#0A0B0D"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none pt-1">
            {subSfx && (
              <span className="text-[9px] font-black text-[#0A0B0D]/70 tracking-widest uppercase mb-0.5">
                {subSfx}
              </span>
            )}
            <span className="font-manga text-base sm:text-lg text-[#0A0B0D] tracking-wider">
              {sfx}
            </span>
          </div>
        </div>
      </div>
    )}
  </div>
);

interface SpeechBubbleProps {
  children: React.ReactNode;
  className?: string;
  tailSide?: 'left' | 'center' | 'right';
  variant?: 'dark' | 'grey';
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  children,
  className = '',
  tailSide = 'left',
  variant = 'dark',
}) => {
  const isAmber = variant === 'grey';
  const fillBg = isAmber ? '#FF9400' : '#1D1E23';
  const borderCol = isAmber ? '#5A3C10' : '#42434B';

  const tailPosClass =
    tailSide === 'left'
      ? 'left-8'
      : tailSide === 'right'
        ? 'right-8'
        : 'left-1/2 -translate-x-1/2';

  const innerTailPos =
    tailSide === 'left'
      ? 'left-[35px]'
      : tailSide === 'right'
        ? 'right-[31px]'
        : 'left-1/2 -translate-x-1/2';

  return (
    <div className={`relative mb-4 ${className}`}>
      <div
        className={`relative border rounded-[20px] p-5 pb-5 shadow-[0_2px_14px_rgba(0,0,0,0.3)] ${
          tailSide === 'left' ? 'rounded-bl-[6px]' : tailSide === 'right' ? 'rounded-br-[6px]' : ''
        }`}
        style={{ backgroundColor: fillBg, borderColor: borderCol }}
      >
        {children}
      </div>
      <div
        className={`absolute -bottom-[15px] ${tailPosClass} w-0 h-0 border-l-[16px] border-r-[7px] border-t-[15px] border-l-transparent border-r-transparent`}
        style={{ borderTopColor: borderCol }}
      />
      <div
        className={`absolute -bottom-[11px] ${innerTailPos} w-0 h-0 border-l-[12px] border-r-[5px] border-t-[13px] border-l-transparent border-r-transparent`}
        style={{ borderTopColor: fillBg }}
      />
    </div>
  );
};
