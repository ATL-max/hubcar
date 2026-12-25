import { useState } from 'react';
import { Check, Copy, Phone, Plus } from 'lucide-react';
import { Photo } from './Photo';
import { dial, phone } from './business';

export function Buyout() {
  const [copyState, setCopyState] = useState<'ready' | 'copied' | 'manual'>('ready');

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(dial.slice(4));
      setCopyState('copied');
      window.setTimeout(() => setCopyState('ready'), 2400);
    } catch {
      setCopyState('manual');
    }
  }

  return (
    <section className="buyout" id="buyout" aria-labelledby="buyout-title">
      <Photo name="buyback" loading="lazy" />
      <div className="wrap relative">
        <div className="buyout-text">
          <h2 className="title" id="buyout-title">Выкуп авто на разбор</h2>
          <p>Для оценки автомобиля назовите марку, модель, год выпуска и пробег. Расскажите о состоянии машины и повреждениях.</p>
          <div className="flex items-center gap-3">
            <a className="button primary" href={dial}><Phone size={19} aria-hidden />{phone}</a>
            <button
              className="button secondary copy-button"
              onClick={copyPhone}
              title="Скопировать номер"
              aria-label="Скопировать номер"
            >
              {copyState === 'copied' ? <Check size={20} /> : <Copy size={19} />}
            </button>
          </div>
          <div className="copy-note" role="status">
            {copyState === 'copied' && 'Номер скопирован'}
            {copyState === 'manual' && <span className="select-all">{phone}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

const answers = [
  {
    title: 'Сколько времени есть на проверку?',
    content: (
      <>
        <p>На установку и проверку двигателя или коробки передач даём <strong>7&nbsp;дней</strong>. Для остальных запчастей срок составляет <strong>3&nbsp;дня</strong>.</p>
        <p>При доставке транспортной компанией срок начинается в день получения запчасти.</p>
      </>
    ),
  },
  {
    title: 'Как вернуть исправную запчасть?',
    content: (
      <>
        <p>Обратитесь к нам в течение срока проверки. Сохраните внешний вид детали и упаковки, комплектность, защитные пломбы и маркировку.</p>
        <p>Не смывайте метки краской и не снимайте идентификационные наклейки при установке. Если метки удалены или повреждены, мы не сможем идентифицировать деталь и принять её к возврату.</p>
        <p>Монтаж, демонтаж и перевозку оплачивает покупатель. Перед покупкой осмотрите деталь: не все дефекты видны на фотографиях или указаны в описании.</p>
      </>
    ),
  },
  {
    title: 'Какие детали не подлежат возврату и обмену?',
    content: (
      <ul>
        <li>Детали и части кузова, отрезанные по вашим размерам.</li>
        <li>Отрезанные участки электропроводки, штекеры, разъёмы и блоки предохранителей.</li>
        <li>Детали, проданные «под восстановление» или «по уценке».</li>
      </ul>
    ),
  },
  {
    title: 'Что делать, если деталь неисправна?',
    content: (
      <>
        <p>Свяжитесь с нами по телефону <a href={dial}>{phone}</a>. Для рассмотрения возврата подготовьте сопроводительные документы из автосервиса:</p>
        <ul>
          <li>Правоустанавливающие документы организации и сертификаты на этот вид работ.</li>
          <li>Заказ-наряд с пробегом автомобиля на момент установки и демонтажа детали.</li>
          <li>Акт дефектовки с заключением о неисправности, результатами проверки, перечнем оборудования и пробегом изделия.</li>
        </ul>
        <p>В заказе-наряде и акте укажите модель автомобиля, VIN, модель двигателя и номер детали.</p>
      </>
    ),
  },
  {
    title: 'Как и когда вернут деньги?',
    content: (
      <>
        <p><strong>Оплата картой.</strong> Возвращаем деньги на карту, которой вы оплатили покупку, в срок до 30 дней. Если карта утрачена, возвращена в банк или её срок истёк, по заявлению можем перечислить деньги на другую карту или банковский счёт того же покупателя.</p>
        <p><strong>Оплата наличными.</strong> Вернём деньги из кассы магазина по письменному заявлению с указанием ФИО. Возьмите с собой паспорт или другой документ, удостоверяющий личность.</p>
      </>
    ),
  },
  {
    title: 'Как забрать заказ или оформить доставку?',
    content: (
      <>
        <p>Заказ можно забрать в Новосибирске по адресу <a href="#contacts">ул. Игарская, 64 к3</a>. Перед поездкой позвоните нам.</p>
        <p>По городу отправляем Яндекс Доставкой. В другие города отправляем через СДЭК, «Энергию» и «Деловые Линии». Стоимость доставки уточните при заказе.</p>
      </>
    ),
  },
];

export function Guarantee() {
  return (
    <section id="guarantee" aria-labelledby="guarantee-title" className="guarantee wrap grid">
      <h2 id="guarantee-title" className="title">Гарантия и возврат</h2>
      <div>
        {answers.map(({ title, content }, index) => (
          <details className="question" key={title} open={index === 0}>
            <summary>{title}<Plus aria-hidden size={23} /></summary>
            <div>{content}</div>
          </details>
        ))}
      </div>
    </section>
  );
}