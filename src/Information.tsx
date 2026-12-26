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
          <h2 className="title" id="buyout-title">«Она у меня уже разваливается. Куда её девать?»</h2>
          <p><strong>В разбор. И мы знаем, как с этим жить.</strong></p>
          <p>«Пробег: бесконечность»? Такие разбираем в первую очередь. Позвоните, назовите марку, модель и год выпуска — расскажите, на ходу ли машина и что с кузовом. Чем честнее сразу — тем быстрее и дороже выкупим.</p>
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
    title: 'Гарантия на б/у запчасти',
    content: (
      <>
        <p>На установку и проверку двигателя или КПП даём <strong>7&nbsp;дней</strong>. Для остальных запчастей срок составляет <strong>3&nbsp;дня</strong>.</p>
        <p>При доставке транспортной компанией срок начинается в день получения запчасти.</p>
      </>
    ),
  },
  {
    title: 'Возврат исправной запчасти',
    content: (
      <>
        <p>Обратитесь к нам до конца срока проверки. Сохраните внешний вид детали и упаковки, комплектность, защитные пломбы и маркировку.</p>
        <p>Мы отмечаем детали краской или наклейками. Если метки удалены или повреждены, мы не сможем опознать деталь и принять её обратно.</p>
        <p>Монтаж, демонтаж и перевозку оплачивает покупатель. Перед покупкой осмотрите деталь: не все дефекты видны на фотографиях или указаны в описании.</p>
      </>
    ),
  },
  {
    title: 'Что не подлежит возврату и обмену',
    content: (
      <ul>
        <li>Детали и части кузова, отрезанные по вашим размерам.</li>
        <li>Отрезанные участки электропроводки, штекеры, разъёмы и блоки предохранителей.</li>
        <li>Детали, проданные «под восстановление» или «по уценке».</li>
      </ul>
    ),
  },
  {
    title: 'Возврат неисправной запчасти',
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
    title: 'Сроки и условия возврата денег',
    content: (
      <>
        <p><strong>Оплата картой.</strong> Возвращаем деньги на карту, которой вы оплатили покупку, в срок до 30 дней. Если карта утрачена, возвращена в банк или её срок истёк, по заявлению можем перечислить деньги на другую карту или банковский счёт того же покупателя.</p>
        <p><strong>Оплата наличными.</strong> Вернём деньги из кассы магазина по письменному заявлению с указанием ФИО. Возьмите с собой паспорт или другой документ, удостоверяющий личность.</p>
      </>
    ),
  },
  {
    title: 'Самовывоз и доставка',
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
      <div className="guarantee-intro">
        <h2 id="guarantee-title" className="title">Гарантия и возврат — без «сами виноваты»</h2>
        <p><strong>Уважаемые покупатели!</strong> При установке детали не смывайте метки и не снимайте защитные наклейки. Так мы опознаем деталь, а не выясняем «это ваша или с рынка».</p>
      </div>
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