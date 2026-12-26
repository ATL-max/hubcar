import { useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, CarFront, ChevronDown, Phone, Search, X } from 'lucide-react';
import { catalog, dial, phone } from './business';
import { Modal } from './Modal';
import { Wordmark } from './Wordmark';
import { Photo } from './Photo';
import parts from './parts.json';

const categories = {
  engine: 'Двигатели',
  transmission: 'КПП и привод',
  suspension: 'Подвеска',
  headlight: 'Оптика',
  door: 'Кузовщина',
  alternator: 'Электрика',
  wheel: 'Салон',
  brake: 'Тормоза',
};
type Category = keyof typeof categories;
type Filter = Category | '';

const categoryIds = Object.keys(categories) as Category[];
const makes = [
  'Audi', 'BMW', 'Changan', 'Chery', 'Chevrolet', 'Chrysler', 'Dacia', 'Exeed',
  'Ford', 'Hyundai', 'Kia', 'Maybach', 'Mazda', 'Mercedes-Benz', 'Mitsubishi',
  'Nissan', 'Opel', 'Peugeot', 'Renault', 'Seat', 'Skoda', 'Smart', 'Subaru', 'Volkswagen', 'Лада',
];
const synonyms: Record<string, string> = {
  dvigatel: 'двс мотор движок двигатели',
  akpp: 'кпп коробка передач автомат',
  mkpp: 'кпп коробка передач механика',
  variator: 'кпп коробка передач cvt',
  fara: 'фары передняя оптика',
  'fara-protivotumannaya': 'птф противотуманки',
  'fonar-zadniy': 'фонари задняя фара',
  'dver-bokovaya': 'двери',
  'golovka-bloka-cilindrov': 'гбц',
  'blok-upravleniya-dvigatelem': 'эбу',
  sidene: 'сидения сиденья кресло',
};

function normalize(text: string) {
  return text.toLowerCase().replace(/ё/g, 'е').replace(/[-.,]/g, ' ').trim();
}

// The local index contains part types and car makes, not prices or stock.
const index = categoryIds.flatMap((category) =>
  Object.entries(parts[category]).map(([slug, { name, makes }], order) => ({
    category, slug, name, makes, order,
    keywords: normalize([
      categories[category], category === 'transmission' ? 'трансмиссия' : '', name, synonyms[slug], slug,
    ].join(' ')),
  })),
).sort((a, b) => a.order - b.order);

function SearchDialog({ initial, close }: { initial: Filter; close: () => void }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [make, setMake] = useState('vse-marki');
  const [query, setQuery] = useState('');
  const firstResult = useRef<HTMLAnchorElement>(null);
  const words = normalize(query).split(/\s+/);
  const matches = index.filter(({ category, keywords, makes }) =>
    (!filter || category === filter) &&
    (make === 'vse-marki' || makes.includes(make)) &&
    words.every((word) => keywords.includes(word)),
  );
  const makeUrl = `${catalog}/${make}/`;

  return (
    <Modal title="Поиск запчастей" onDismiss={close}>
      <div className="field search-field">
        <Search aria-hidden size={21} />
        <input
          data-initial-focus={initial ? undefined : ''}
          className="min-w-0 flex-1 outline-none"
          name="part"
          placeholder="Например, фара или АКПП"
          aria-label="Название запчасти"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && query.trim()) {
              firstResult.current?.click();
            } else if (event.key === 'ArrowDown') {
              event.preventDefault();
              firstResult.current?.focus();
            }
          }}
        />
        {query && (
          <button onClick={() => setQuery('')} aria-label="Очистить поиск" className="text-gray hover:text-white">
            <X size={18} />
          </button>
        )}
      </div>
      <div className="mt-3 mb-5 grid grid-cols-2 gap-3">
        <div className="field">
          <select aria-label="Категория" value={filter} onChange={(event) => setFilter(event.target.value as Filter)}>
            <option value="">Все категории</option>
            {categoryIds.map((key) => <option value={key} key={key}>{categories[key]}</option>)}
          </select>
          <ChevronDown aria-hidden size={17} />
        </div>
        <div className="field">
          <select aria-label="Марка автомобиля" value={make} onChange={(event) => setMake(event.target.value)}>
            <option value="vse-marki">Все марки</option>
            {makes.map((name) => (
              <option key={name} value={name === 'Лада' ? 'lada' : name.toLowerCase()}>{name}</option>
            ))}
          </select>
          <ChevronDown aria-hidden size={17} />
        </div>
      </div>
      <p className="text-gray mb-4 text-sm">Выберите деталь, чтобы увидеть фото и цены на <a className="underline hover:text-white" href={makeUrl} target="_blank" rel="noopener noreferrer">carhub54.ru</a></p>
      <span className="sr-only" role="status">Результатов: {matches.length}</span>
      <div className="part-results" key={`${query}:${filter}:${make}`}>
        {matches.length ? matches.map(({ slug, name }, position) => (
          <a
            className="result-row"
            href={`${makeUrl}vse-modeli/${slug}/`}
            key={slug}
            target="_blank"
            rel="noopener noreferrer"
            ref={position === 0 ? firstResult : undefined}
          >
            {name} <ArrowUpRight aria-hidden size={18} />
          </a>
        )) : (
          <div role="status" className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <p>Не нашли деталь? Позвоните, проверим на складе.</p>
            <a className="inline-flex items-center gap-2 font-bold" href={dial}><Phone size={18} />{phone}</a>
            <button className="text-orange text-sm" onClick={() => { setQuery(''); setFilter(''); setMake('vse-marki'); }}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}

export function PartsFinder() {
  const [active, setActive] = useState<Filter | null>(null);

  function openSearch(event: MouseEvent<HTMLButtonElement>, filter: Filter) {
    // Without native dialogs the form still opens the live catalog.
    if (!window.HTMLDialogElement?.prototype.showModal) return;
    event.preventDefault();
    setActive(filter);
  }

  return (
    <>
      <section className="hero" id="home" aria-labelledby="title">
        <Photo className="hero-image" name="workshop" fetchPriority="high" />
        <div className="wrap hero-content">
          <h1 id="title">
            <Wordmark className="hero-logo text-orange" tagline />
            <span>Знаем толк в <em>разборках.</em></span>
          </h1>
          <p>Авторазбор в Новосибирске. <span className="whitespace-nowrap">Б/у</span> запчасти с&nbsp;гарантией. Разбираем быстро, говорим честно, отправляем по России.</p>
          <div className="hero-actions flex items-center">
            <button className="button primary" form="parts-search" aria-haspopup="dialog" onClick={(event) => openSearch(event, '')}>
              <Search size={21} aria-hidden /> Найти запчасть
            </button>
            <a className="button secondary" href="#buyout"><CarFront size={22} aria-hidden />Продать авто</a>
          </div>
        </div>
      </section>
      <section className="catalog wrap" id="parts" aria-labelledby="catalog-title">
        <div className="catalog-heading flex items-center justify-between gap-2">
          <h2 className="title" id="catalog-title">Запчасти с разбора</h2>
          <a className="text-link" href={`${catalog}/vse-marki/`} target="_blank" rel="noopener noreferrer">
            Весь каталог <ArrowUpRight size={20} aria-hidden />
          </a>
        </div>
        <form id="parts-search" action={`${catalog}/vse-marki/`} className="parts-grid grid grid-cols-2 lg:grid-cols-4">
          {categoryIds.map((category) => (
            <button
              className={`category ${category}`}
              key={category}
              formAction={`${catalog}/vse-marki/vse-modeli/${Object.keys(parts[category])[0]}/`}
              onClick={(event) => openSearch(event, category)}
              aria-haspopup="dialog"
            >
              <span>{categories[category]}</span>
              <ArrowRight size={24} aria-hidden />
              <Photo name={`parts/${category}`} loading="lazy" />
            </button>
          ))}
        </form>
      </section>
      {active !== null && <SearchDialog initial={active} close={() => setActive(null)} />}
    </>
  );
}