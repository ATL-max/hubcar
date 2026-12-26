import { Sparkles } from 'lucide-react';

export function PromoBanner() {
  return (
    <section className="promo-banner" aria-label="Специальное предложение">
      <div className="wrap promo-inner">
        <div className="promo-tag">
          <Sparkles size={18} aria-hidden />
          <span>УВАЖАЕМЫЕ ПОКУПАТЕЛИ!</span>
        </div>
        <h2 className="promo-title">
          СКИДКИ ПОДПИСЧИКАМ. <em>БЕЗ ТОРГА И БОЛТОВНИ.</em>
        </h2>
        <p className="promo-desc">
          Подпишись на Telegram или MAX, покажи подписку у кассы — и получи скидку. Просто. Честно. По-мужски.
        </p>
        <div className="promo-actions">
          <a href="https://t.me/car_hub54" target="_blank" rel="noopener noreferrer" className="button primary">
            Вступить в группу Telegram
          </a>
          <a href="https://max.ru/channel_carhub54" target="_blank" rel="noopener noreferrer" className="button secondary">
            Канал в MAX
          </a>
        </div>
      </div>
    </section>
  );
}
