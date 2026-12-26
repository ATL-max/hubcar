import React from 'react';

interface CarHubLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'header';
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Фирменный логотип CarHub54 — векторная отрисовка по оригинальным контурам:
 *  1) оранжевый силуэт кузова с колёсными арками и белыми бликами (сверху слева);
 *  2) «Car» белым жирным шрифтом, «hub» тёмным на оранжевой плашке;
 *  3) «54» в белом круге у правого верхнего угла плашки;
 *  4) подпись «выкуп авто • запчасти» под «Car».
 * Силуэт посажен абсолютно и масштабируется пропорционально текстовой строке,
 * поэтому лого выглядит одинаково во всех размерах.
 */
export const CarHubLogo: React.FC<CarHubLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const sizeStyles = {
    header: {
      carText: 'text-[31px] sm:text-[41px]',
      hubText: 'text-[31px] sm:text-[41px] px-3 sm:px-[18px] py-1 sm:py-[9px] rounded-[13px] sm:rounded-[18px]',
      badge: 'w-[17px] h-[17px] sm:w-[27px] sm:h-[27px] text-[9px] sm:text-[13px] -top-2 -right-2.5 sm:-top-[13px] sm:-right-[15px]',
      subtitle: 'text-[10px] sm:text-[13.5px] mt-[3px] sm:mt-[6px]',
    },
    sm: {
      carText: 'text-[23px] sm:text-[28px]',
      hubText: 'text-[23px] sm:text-[28px] px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-[11px] sm:rounded-[13px]',
      badge: 'w-[13px] h-[13px] sm:w-4 sm:h-4 text-[7px] sm:text-[9px] -top-1.5 -right-2 sm:-top-2 sm:-right-2.5',
      subtitle: 'text-[8px] sm:text-[10px] mt-[2px] sm:mt-[3px]',
    },
    md: {
      carText: 'text-[47px]',
      hubText: 'text-[47px] px-[19px] py-[11px] rounded-[21px]',
      badge: 'w-8 h-8 text-[15px] -top-[14px] -right-[19px]',
      subtitle: 'text-[17px] mt-[8px]',
    },
    lg: {
      carText: 'text-[56px]',
      hubText: 'text-[56px] px-[23px] py-[13px] rounded-[25px]',
      badge: 'w-11 h-11 text-[19px] -top-[17px] -right-[23px]',
      subtitle: 'text-xl mt-[10px]',
    },
    xl: {
      carText: 'text-[67px]',
      hubText: 'text-[67px] px-[27px] py-[15px] rounded-[30px]',
      badge: 'w-[52px] h-[52px] text-[23px] -top-[20px] -right-[27px]',
      subtitle: 'text-2xl mt-[12px]',
    },
  }[size];

  return (
    <div className={`relative inline-flex flex-col select-none ${className}`}>
      {/* Оранжевый силуэт кузова: капот → крыша → колёсные арки + хвост вправо */}
      <svg
        viewBox="147 92 1073 275"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute left-[-2.5%] top-0 block h-auto w-[48%]"
        aria-hidden="true"
      >
        {/* корпус: капот, крыша, порог и колёсные арки */}
        <path
          d="M154 217l88-26C448 112 581 92 807 162c-150-31-293-34-424 2 7 12 21 20 44 25-31 0-60 4-87 10l123 63h-84c-20-40-46-59-89-59-37 0-65 16-82 46h-44z"
          fill="#FF9400"
        />
        {/* длинный хвост, уходящий вправо за плашку */}
        <path
          d="M644 176c176-6 425 32 486 85h-49c-52-39-228-74-437-85"
          fill="#FF9400"
        />
        {/* белые блики: лобовое стекло, крыша и порог */}
        <path
          d="M265 226c43-16 79-1 96 30h-18c-14-25-38-35-78-30m155-20c122-13 244-16 395 7-102-5-263-3-347 7 15 15 44 28 70 34-60 0-94-13-118-48m470 20c42-16 86-2 105 30h-16c-16-26-42-35-89-30"
          fill="#FDF6EA"
        />
      </svg>

      {/* Текстовая часть — рисуется поверх силуэта */}
      <div className="relative z-10 -mt-[0.8%]">
        <div className="flex items-end gap-[6px] sm:gap-[9px] leading-none">
          <span
            className={`${sizeStyles.carText} text-[#FDF6EA] font-black tracking-tight leading-none`}
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Car
          </span>

          <div className="relative inline-flex items-center">
            <span
              className={`${sizeStyles.hubText} bg-[#FF9400] text-[#141518] font-black tracking-tight leading-none inline-flex items-center`}
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              hub
            </span>
            <span
              className={`absolute z-20 ${sizeStyles.badge} rounded-full bg-[#141518] border-2 border-[#FDF6EA] text-[#FDF6EA] font-extrabold flex items-center justify-center leading-none`}
            >
              54
            </span>
          </div>
        </div>
      </div>

      {showSubtitle && (
        <span
          className={`${sizeStyles.subtitle} text-[#FDF6EA] font-bold leading-tight pl-[3px] inline-flex items-center gap-[7px]`}
        >
          <span>выкуп авто</span>
          <span className="text-[#FF9400] text-[1.3em] leading-none">•</span>
          <span>запчасти</span>
        </span>
      )}
    </div>
  );
};
