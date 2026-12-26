import { useEffect, useRef, useState } from 'react';
import { ArrowUp, MapPin, Menu, Phone, X } from 'lucide-react';
import { address, dial, phone } from './business';
import { Channels, Contacts } from './ContactLinks';
import { Buyout, Guarantee } from './Information';
import { PartsFinder } from './PartsFinder';
import { PromoBanner } from './PromoBanner';
import { Reviews } from './Reviews';
import { Wordmark } from './Wordmark';

const navigation = [
  ['parts', 'Запчасти'],
  ['buyout', 'Выкуп авто'],
  ['guarantee', 'Гарантия и возврат'],
  ['reviews', 'Отзывы'],
  ['contacts', 'Контакты'],
];

function Header() {
  const [isOpen, setOpen] = useState(false);
  const [showBrand, setShowBrand] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const logo = document.querySelector('.hero-logo');
    if (!logo || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowBrand(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    }, { rootMargin: '-64px 0px 0px' });
    observer.observe(logo);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.querySelector<HTMLElement>('#navigation a')?.focus({ preventScroll: true });
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [isOpen]);

  return (
    <header
      className={`site-header ${isOpen ? 'is-open' : ''}`}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex h-full items-center justify-between">
        <a
          href={showBrand ? '#home' : '#contacts'}
          aria-label={showBrand ? 'CarHub54, на главную' : 'Новосибирск, контакты'}
          title={showBrand ? 'На главную' : address}
          className={`location ${showBrand ? 'has-logo' : ''}`}
          onClick={() => setOpen(false)}
        >
          <span className="flex items-center gap-2"><MapPin size={20} aria-hidden /> Новосибирск</span>
          <Wordmark className="nav-logo" />
        </a>
        <nav className="navigation" aria-label="Основная навигация" id="navigation" onClick={() => setOpen(false)}>
          {navigation.map(([section, label]) => <a href={`#${section}`} key={section}>{label}</a>)}
          <Channels />
        </nav>
        <div className="header-contact flex items-center">
          <a href={dial} className="phone inline-flex items-center" aria-label={`Позвонить: ${phone}`}>
            <Phone size={19} aria-hidden /><span>{phone}</span>
          </a>
          <Channels />
          <button
            type="button"
            ref={menuButton}
            className="menu-toggle icon-button"
            onClick={() => setOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="navigation"
            aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {isOpen && <div className="menu-backdrop" aria-hidden onClick={() => setOpen(false)} />}
    </header>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <PartsFinder />
        <PromoBanner />
        <Buyout />
        <Guarantee />
        <Reviews />
        <Contacts />
      </main>
      <footer>
        <div className="wrap flex items-center justify-between">
          <a href="#home" className="text-orange" aria-label="CarHub54, на главную">
            <Wordmark className="w-32" />
          </a>
          <span>&copy; {new Date().getFullYear()} CarHub54</span>
          <a href="#home" className="to-top inline-flex items-center gap-2" aria-label="Наверх">
            <span>Наверх</span> <ArrowUp size={19} />
          </a>
        </div>
      </footer>
    </>
  );
}