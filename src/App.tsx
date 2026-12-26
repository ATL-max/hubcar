import { useState } from 'react';
import { Send, Menu, X, MapPin, PhoneCall, ArrowRight } from 'lucide-react';
import { CarHubLogo } from './components/CarHubLogo';
import { CleanHero } from './components/CleanHero';
import { MechanicsSketchStrip } from './components/MechanicsSketchStrip';
import { ServicesSection } from './components/ServicesSection';
import { PartsPriceList } from './components/PartsPriceList';
import { TelegramBlogSection } from './components/TelegramBlogSection';
import { QuotesWall } from './components/QuotesWall';
import { CastingBuyoutSection } from './components/CastingBuyoutSection';
import { QrSocialSection } from './components/QrSocialSection';
import { CleanReviews } from './components/CleanReviews';
import { WarrantySection } from './components/WarrantySection';
import { ContactsMapSection } from './components/ContactsMapSection';
import { MangaSvgDefs, TsurikawaIcon } from './components/MangaDecor';
import { COMPANY_INFO } from './data/catalogData';

const NAV_LINKS = [
  { href: '#night-shift', label: 'Как разбираем' },
  { href: '#services', label: 'Услуги' },
  { href: '#catalog', label: 'Склад' },
  { href: '#blog', label: 'Блог TG' },
  { href: '#quotes', label: 'Цитаты 18+' },
  { href: '#buyout', label: 'Выкуп авто' },
  { href: '#discounts', label: 'Скидки' },
  { href: '#contacts', label: 'Контакты' },
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen manga-dark text-[#F2EDE2]">
      <MangaSvgDefs />

      {/* Серая верхняя полоса — сибирские будни */}
      <div className="bg-[#0F1012] text-[#C9C3B9] text-[11px] sm:text-xs border-b border-[#26272B]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-bold text-[#E8E2D8] min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#FF9400] shrink-0" />
            <span className="truncate">НСК, Игарская 64 к3 • бокс 1113а</span>
          </div>
          <div className="hidden md:flex items-center gap-3 text-[11px] font-semibold shrink-0">
            <span>{COMPANY_INFO.hours} ({COMPANY_INFO.hoursNote.toLowerCase()})</span>
            <span className="text-[#3E4046]">•</span>
            <span className="text-[#F2EDE2] font-black tracking-widest">СЕРЫЕ БУДНИ СИБИРИ • РАЗБОР 18+</span>
          </div>
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="font-black text-[#F2EDE2] hover:text-white hover:underline shrink-0 whitespace-nowrap"
          >
            {COMPANY_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Тёмная sticky-шапка */}
      <header className="sticky top-0 z-40 bg-[#191A1D]/95 backdrop-blur-md border-b border-[#2C2E33]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-[72px] sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            aria-label="CarHub54 — на главную"
            className="shrink-0"
          >
            <CarHubLogo size="header" />
          </a>

          <nav className="hidden lg:flex items-center gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs xl:text-[13px] font-extrabold text-[#E8E2D8] hover:text-white transition whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={COMPANY_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="manga-btn hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FF9400] text-[#0A0B0D] text-xs font-black"
            >
              <Send className="w-3.5 h-3.5" />
              Telegram
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-md bg-[#1D1E23] border border-[#3E4046] text-[#FDF6EA] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-[#2C2E33] bg-[#191A1D] px-4 sm:px-6 py-4 grid grid-cols-2 gap-2.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-3 rounded-md border border-[#3E4046] text-xs font-black text-[#FDF6EA] bg-[#1D1E23]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={COMPANY_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 flex items-center justify-center gap-2 w-full py-3 rounded-md bg-[#FF9400] border border-[#4A4C52] text-[#0A0B0D] text-xs font-black"
            >
              <Send className="w-3.5 h-3.5" />
              Telegram @CAR_HUB54
            </a>
          </nav>
        )}
      </header>

      {/* Основной контент — главы серой манги */}
      <main>
        <CleanHero />

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <MechanicsSketchStrip />
        </div>

        <div id="services" className="scroll-mt-24 sm:scroll-mt-28 manga-dark border-b border-[#2C2E33]">
          <ServicesSection />
        </div>

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <PartsPriceList />
        </div>

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <TelegramBlogSection />
        </div>

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <QuotesWall />
        </div>

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <CastingBuyoutSection />
        </div>

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <QrSocialSection />
        </div>

        <div className="manga-surface">
          <CleanReviews />

          <div className="scroll-mt-24 sm:scroll-mt-28">
            <WarrantySection />
          </div>
        </div>

        <div className="scroll-mt-24 sm:scroll-mt-28">
          <ContactsMapSection />
        </div>

        {/* Классический финал манги */}
        <section className="manga-dark pb-14 sm:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="relative overflow-hidden bg-[#1C1D22] rounded-lg border border-[#4A4C52] p-7 sm:p-11 text-center shadow-[0_4px_20px_rgba(0,0,0,0.35)]">
              <div className="halftone-dark h-3 w-full absolute top-0 inset-x-0 opacity-60" />
              <div className="flex items-center justify-center gap-2 mb-2 text-[#FF9400]">
                <TsurikawaIcon className="w-6 h-6" />
                <span className="font-hand text-2xl sm:text-3xl font-bold">
                  За окном — снег, в боксе — работа. Ночью на подъёмник заедет ещё одна…
                </span>
              </div>
              <h3 className="font-manga text-3xl sm:text-5xl text-[#FDF6EA] tracking-wider">
                ПРОДОЛЖЕНИЕ СЛЕДУЕТ…
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-[#C9C3B9] max-w-xl mx-auto font-medium">
                Все свежие доноры (немецкая тройка, JDM, Корея и ВАЗ), цены и наши сибирские будни
                выходят первыми в канале{' '}
                <strong className="text-[#F2EDE2]">@CAR_HUB54</strong>. Подписывайся — продолжение
                каждый день!
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={COMPANY_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="manga-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-sm"
                >
                  <Send className="w-4 h-4" />
                  Читать продолжение в Telegram
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="manga-btn-outline inline-flex items-center gap-2 px-5 py-3.5 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-sm"
                >
                  <PhoneCall className="w-4 h-4 text-[#FF9400]" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Серый футер */}
      <footer className="bg-[#0F1012] border-t border-[#26272B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CarHubLogo size="sm" />
            <div className="text-xs font-semibold text-[#9A9389]">
              © {new Date().getFullYear()} CarHub54 • г. Новосибирск, Калининский район, ул. Игарская, 64 к3, бокс 1113а • РАЗБОР & Б/У ЗАПЧАСТИ
            </div>
            <div className="font-hand text-xl font-bold text-[#FF9400]">
              «Здесь раздевают только автомобили» (18+)
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
