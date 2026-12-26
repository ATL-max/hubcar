import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { links } from './business';

const reviews = [
  {
    text: 'Искал кузовщину на Рено, практически всё нашёл здесь. Рекомендую!',
    author: 'Александр А.',
    source: links.yandex,
  },
  {
    text: 'Хороший разбор, уже давно с ними работаю…',
    author: 'Николай Нск',
    source: links.gis,
  },
  {
    text: 'Сотрудники молодцы, всё объяснили и показали.',
    author: 'Алексей Черников',
    source: links.yandex,
  },
];

export function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  function move(step: number) {
    const list = track.current;
    if (!list) return;
    const next = (current + step + reviews.length) % reviews.length;
    list.scrollTo({ left: next * list.clientWidth });
  }

  return (
    <section
      className="reviews wrap"
      id="reviews"
      aria-labelledby="reviews-title"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <h2 className="title" id="reviews-title">Покупатели говорят как есть</h2>
      <div
        className="review-track"
        ref={track}
        id="review-list"
        onScroll={({ currentTarget: list }) => {
          const index = Math.round(list.scrollLeft / list.clientWidth);
          setCurrent(Math.max(0, Math.min(index, reviews.length - 1)));
        }}
      >
        {reviews.map(({ author, source, text }) => (
          <figure key={author} className="review">
            <blockquote cite={source.url}><span>«</span>{text}<span>»</span></blockquote>
            <figcaption>
              {author}
              <a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={`Отзыв: ${author}, ${source.label}`}>
                {source.label}<ArrowUpRight size={16} aria-hidden />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="review-controls">
        <button type="button" aria-label="Предыдущий отзыв" aria-controls="review-list" onClick={() => move(-1)}>
          <ArrowLeft size={20} aria-hidden />
        </button>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          Отзыв {current + 1} из {reviews.length}. {reviews[current].author}: {reviews[current].text}
        </span>
        <span aria-hidden>{String(current + 1).padStart(2, '0')} <span className="review-total">/ {String(reviews.length).padStart(2, '0')}</span></span>
        <button type="button" aria-label="Следующий отзыв" aria-controls="review-list" onClick={() => move(1)}>
          <ArrowRight size={20} aria-hidden />
        </button>
      </div>
    </section>
  );
}