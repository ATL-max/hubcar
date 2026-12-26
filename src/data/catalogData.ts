export interface PartRow {
  id: string;
  category: 'engine' | 'body' | 'interior' | 'chassis' | 'tires';
  title: string;
  donor: string;
  spec: string;
  price: string;
  statusTag?: string;
  url: string;
}

export const COMPANY_INFO = {
  name: 'CarHub54',
  legalTag: 'CarHubNsk • Авторазбор & Выкуп авто 54',
  city: 'Новосибирск',
  address: 'ул. Игарская, 64 к3, бокс 1113а',
  fullAddress: 'г. Новосибирск, Калининский район, ул. Игарская, 64 к3, бокс 1113а',
  landmark: 'Калининский район • бокс 1113а • Ориентиры: ГСК «Север-5», ГСК «Волна»',
  phoneDisplay: '+7 (913) 797-78-88',
  phoneRaw: '+79137977888',
  hours: 'ПН — ВС: 10:00 – 19:00',
  hoursNote: 'По предварительному звонку',
  siteUrl: 'https://carhub54.ru/',
  telegramUrl: 'https://t.me/CAR_HUB54',
  telegramHandle: '@CAR_HUB54',
  maxUrl: 'https://max.ru/channel_carhub54',
  maxHandle: 'channel_carhub54',
  dgisUrl: 'https://2gis.ru/novosibirsk/firm/70000001076310143',
  dgisReviewUrl: 'https://2gis.ru/novosibirsk/firm/70000001076310143/tab/reviews',
  yandexMapsUrl:
    'https://yandex.ru/maps/65/novosibirsk/?text=CarHub54%20%D0%98%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2064%D0%BA3',
  dgisRating: '4.9',
  dgisVotes: '33 оценки',
};

export const MAP_COORDS = { lat: 55.1033532, lon: 82.9412729 };

export const SERVICE_ITEMS = [
  {
    id: 'parts',
    icon: 'wrench',
    quip: 'Снимаем только живое',
    title: 'Б/у и контрактные запчасти',
    text: 'Проверенные узлы, агрегаты, кузовные детали, электрика и расходники. Маркируем пломбами, указываем OEM и скидываем реальные фото до покупки.',
    linkLabel: 'Полная база CarHub54.ru',
    link: 'https://carhub54.ru/',
    external: true,
  },
  {
    id: 'dismantle',
    icon: 'car',
    quip: 'Полный стриптиз в боксе',
    title: 'Авторазбор доноров',
    text: 'Российская сборка и популярные иномарки: Polo, Rapid, Rio, Almera, Sandero, Aveo и другие. Свежие машины в разборе публикуем в наших каналах.',
    linkLabel: 'Что сейчас в разборе (MAX)',
    link: 'https://max.ru/channel_carhub54',
    external: true,
  },
  {
    id: 'buyout',
    icon: 'banknote',
    quip: 'Деньги сразу, без прелюдий',
    title: 'Выкуп авто на запчасти',
    text: 'Битые, после ДТП, с уставшим двигателем или коробкой, не на ходу. Оценим по фото за 10 минут, приедем своим эвакуатором и оформим ДКП.',
    linkLabel: 'Отправить на кастинг ↓',
    link: '#buyout',
    external: false,
  },
  {
    id: 'delivery',
    icon: 'truck',
    quip: 'Упакуем плотно — отправим честно',
    title: 'Доставка по городу и России',
    text: 'По Новосибирску — Яндекс Доставка. До терминала ТК в Новосибирске — всего 500 ₽: СДЭК, Энергия, Деловые Линии. Гарантия со дня получения в ТК.',
    linkLabel: 'Условия доставки и гарантии ↓',
    link: '#warranty',
    external: false,
  },
] as const;

export const PART_CATEGORIES = [
  { id: 'all', label: 'Все позиции' },
  { id: 'engine', label: 'Сердце (ДВС и КПП)' },
  { id: 'body', label: 'Внешка (Кузов)' },
  { id: 'interior', label: 'Кокпит (Салон и свет)' },
  { id: 'chassis', label: 'Снизу (Ходовка и редукторы)' },
  { id: 'tires', label: 'Тапки (Шины и диски)' },
] as const;

export const GERMAN_TRIO_CODES = [
  { code: 'VW POLO', desc: 'Двери, передок, ходовка и электрика' },
  { code: 'ŠKODA RAPID', desc: 'Кузов в родной краске и ДВС CWVB' },
  { code: 'AUDI A6', desc: 'Редукторы, подвеска, оптика и салон' },
  { code: 'ДВОЕ В БОКСЕ', desc: 'Разбор в две руки: Игарская 64 к3, бокс 1113а' },
];

export const FRESH_PARTS: PartRow[] = [
  {
    id: 'p1',
    category: 'engine',
    title: 'Двигатель K4M под АКПП — из свежего разбора Almera',
    donor: 'Nissan Almera 2014 • 1.6 K4M',
    spec: 'Снят с донора • видео запуска и наличие комплекта — в канале',
    price: '75 000 ₽',
    statusTag: 'Дисконт',
    url: 'https://t.me/CAR_HUB54',
  },
  {
    id: 'p2',
    category: 'engine',
    title: 'Двигатель 6B31 (3.0 V6) 1000C204 — с хоум-видео работы',
    donor: 'Mitsubishi Pajero Sport 2013 • 3.0 V6 6B31',
    spec: 'Пробег 110 тыс. км • ХТС • есть видео запуска до снятия',
    price: '430 000 ₽',
    statusTag: 'VIP',
    url: 'https://carhub54.ru/autopart-product/0100000064afc165ce0fd948/',
  },
  {
    id: 'p3',
    category: 'engine',
    title: 'Стартер — заводится без капризов',
    donor: 'Renault Sandero 2 2016',
    spec: 'Снято с автомобиля • проверено • маркировано',
    price: '4 000 ₽',
    url: 'https://carhub54.ru/',
  },
  {
    id: 'p4',
    category: 'engine',
    title: 'Дроссельная заслонка — дышит ровно',
    donor: 'Renault Sandero 2 2016',
    spec: 'Оригинал • снято с автомобиля • на складе в НСК',
    price: '9 000 ₽',
    url: 'https://carhub54.ru/',
  },
  {
    id: 'p5',
    category: 'body',
    title: 'Бампер задний — упругий задок в наличии',
    donor: 'Renault Sandero 2 2016',
    spec: 'Снято с автомобиля • детальные фото покажем в мессенджере',
    price: '10 000 ₽',
    url: 'https://carhub54.ru/',
  },
  {
    id: 'p6',
    category: 'body',
    title: 'Дверь передняя правая 76004H0000 — честный оригинал',
    donor: 'Kia Rio 4 / X-Line 2019 • G4LC',
    spec: 'ХТС (небольшой скол/вмятина — покажем на фото без прикрас)',
    price: '40 000 ₽',
    statusTag: 'Оригинал',
    url: 'https://carhub54.ru/autopart-product/0100000064afc165ce0fddf9/',
  },
  {
    id: 'p7',
    category: 'body',
    title: 'Стеклоподъёмный механизм передний правый 5713A474',
    donor: 'Mitsubishi L200 5 2015 • 4N15',
    spec: 'OEM 5713A474 • состояние ОТС (отличное техническое состояние)',
    price: '2 000 ₽',
    statusTag: 'ОТС',
    url: 'https://carhub54.ru/autopart-product/0100000064afc165ce0fe34c/',
  },
  {
    id: 'p8',
    category: 'body',
    title: 'Привод передний правый — без люфтов и стуков',
    donor: 'Skoda Rapid 2019 • CWVB',
    spec: 'Снято с автомобиля • шлицы целые • в наличии на складе',
    price: '2 500 ₽',
    url: 'https://carhub54.ru/skoda/',
  },
  {
    id: 'p9',
    category: 'interior',
    title: 'Радиатор охлаждения двигателя — чтобы не кипело от страсти',
    donor: 'Chevrolet Aveo 2 (T300) 2012 • F16D4',
    spec: 'Проверен на герметичность • в наличии в Новосибирске',
    price: '3 500 ₽',
    url: 'https://carhub54.ru/chevrolet/',
  },
  {
    id: 'p10',
    category: 'interior',
    title: 'Подушка безопасности в руль — безопасный контакт',
    donor: 'Chevrolet Aveo 2 (T300) 2012',
    spec: 'Оригинал • снято с автомобиля • маркировка производителя',
    price: '6 000 ₽',
    url: 'https://carhub54.ru/chevrolet/',
  },
  {
    id: 'p11',
    category: 'chassis',
    title: 'Задний редуктор Quattro — для опытных немецких машин',
    donor: 'Audi A8 Quattro',
    spec: 'Оригинал • проверенный узел • 33 позиции Audi в наличии',
    price: '10 000 ₽',
    statusTag: 'Premium',
    url: 'https://carhub54.ru/audi/',
  },
  {
    id: 'p12',
    category: 'chassis',
    title: 'Тормозные суппорта и пружины подвески — крепкая середина',
    donor: 'Volkswagen Polo 5 / Skoda Rapid (113 тыс. км)',
    spec: 'Суппорт 1 000 ₽ • пружина подвески от 500 ₽ • в наличии несколько шт.',
    price: 'от 500 ₽',
    url: 'https://carhub54.ru/skoda/',
  },
  {
    id: 'p13',
    category: 'tires',
    title: 'Шины шипованные Matador MP 30 Sibir Ice (комплект 4 шт.)',
    donor: 'Размер 205/55 R16 • зима',
    spec: 'Комплект 4 штуки • шипы на месте • готов к сибирской зиме',
    price: '12 000 ₽',
    url: 'https://carhub54.ru/shiny-i-diski/shiny/',
  },
  {
    id: 'p14',
    category: 'tires',
    title: 'Колеса Nordman 4 в сборе (комплект 4 шт. на штампах)',
    donor: 'R16 215/65 • 5x114.3 ET50',
    spec: 'Комплект на дисках • б/у • можно ставить и ехать сразу',
    price: '10 000 ₽',
    url: 'https://carhub54.ru/shiny-i-diski/shiny/',
  },
];

export const BRANDS_LIST = [
  { name: 'Volkswagen', url: 'https://carhub54.ru/' },
  { name: 'Skoda', url: 'https://carhub54.ru/skoda/' },
  { name: 'Kia', url: 'https://carhub54.ru/' },
  { name: 'Hyundai', url: 'https://carhub54.ru/' },
  { name: 'Renault', url: 'https://carhub54.ru/' },
  { name: 'Nissan', url: 'https://carhub54.ru/' },
  { name: 'Mitsubishi', url: 'https://carhub54.ru/' },
  { name: 'Chevrolet', url: 'https://carhub54.ru/chevrolet/' },
  { name: 'Audi', url: 'https://carhub54.ru/audi/' },
  { name: 'BMW', url: 'https://carhub54.ru/' },
  { name: 'Mercedes-Benz', url: 'https://carhub54.ru/' },
  { name: 'Ford', url: 'https://carhub54.ru/' },
  { name: 'Opel', url: 'https://carhub54.ru/' },
  { name: 'Peugeot', url: 'https://carhub54.ru/' },
  { name: 'Subaru', url: 'https://carhub54.ru/' },
  { name: 'Chery', url: 'https://carhub54.ru/' },
  { name: 'Changan', url: 'https://carhub54.ru/' },
  { name: 'Лада (ВАЗ)', url: 'https://carhub54.ru/' },
];

export const QUICK_QUIPS = [
  '«Сначала предварительный звонок — потом горячая встреча. Любим порядок и взаимное согласие»',
  '«Никакого силикона и ретуши: показываем каждую вмятинку честно, до покупки»',
  '«Настоящий кайф — когда деталь встаёт с первого раза без кувалды и напильника»',
  '«Любимые подписчики для нас особенные: им скидки — а от нас детали с характером»',
];

export interface CleanReview {
  author: string;
  source: string;
  text: string;
}

export const CLEAN_REVIEWS: CleanReview[] = [
  {
    author: 'Алексей • владелец Skoda Rapid',
    source: 'Отзыв в 2ГИС',
    text: 'Позвонил заранее, приехал на Игарскую — привод и стеклоподъёмник уже были подготовлены. Всё честно, метки на месте, за подписку на Telegram сделали скидку. Встало отлично!',
  },
  {
    author: 'Дмитрий • владелец Renault Sandero',
    source: 'Яндекс Карты',
    text: 'Скинули фото стартера и мотора печки ещё до выезда, ничего не скрыли. Цена ниже магазинной в два раза, всё завелось с пол-оборота.',
  },
  {
    author: 'Сергей • автосервис на Фадеева',
    source: 'Отзыв в 2ГИС',
    text: 'Берём здесь детали для клиентов на Polo, Rio и Aveo. Нравится, что по гарантии сроки понятные — 7 дней на моторы и коробки, 3 на остальное. Работают без сказок.',
  },
];

export const WARRANTY_RULES = {
  returnConditionsGood: [
    'соблюдение срока возврата (7 дней для ДВС и КПП, 3 дня для остальных запчастей);',
    'сохранение внешнего вида товара и упаковки;',
    'сохранение защитных пломб;',
    'сохранение маркировки;',
    'сохранение комплектности.',
  ],
  exceptions: [
    'Детали и части кузова, отрезанные по вашим размерам (отрезные детали) – возврату и обмену не подлежат.',
    'Отрезанные части электропроводки, штекера, разъемы, блоки предохранителей и т.д. возврату и обмену не подлежат.',
    'Детали в состоянии «Под восстановление» и «По уценке» к возврату не принимаются.',
  ],
  paintMarkWarning:
    'На все б/у детали специалисты нашей организации наносят специальные отметки краской и (или) идентификационные стикеры. При установке деталей на автомобиль запрещается смывать, уничтожать, снимать или частично повреждать эти отметки. В противном случае претензии по качеству запасных частей рассматриваться не будут, денежные средства не возвращаются!',
  defectDocs: [
    'Правоустанавливающие документы организации и сертификаты на проведение данного вида работ.',
    'Заказ-наряд на проведение данных работ в автосервисе. В заказ-наряде должны быть указаны: модель автомобиля, VIN-код, модель двигателя, номер устанавливаемой детали, пробег автомобиля на момент установки и демонтажа детали.',
    'Акт дефектовки (заключение автосервиса) о неисправности детали. В заключении должны быть указаны: модель автомобиля, VIN-код, модель двигателя, номер устанавливаемой детали, параметры, по которым определили неисправность детали, оборудование, на котором производилась проверка, пробег изделия.',
  ],
  refundTerms: [
    '2.3.1. Если товар был оплачен банковской картой, возврат средств за товары или услуги, оплаченные банковской картой, производится только на карту клиента, оплатившего товар, и осуществляется в срок до 30 дней.',
    '2.3.2. В случае, если на момент возврата товара карта клиента прекратила свое действие (утрачена / окончился срок действия / возвращена в банк), возврат может быть произведен на другую карту того же клиента, либо на банковский счет по заявлению клиента.',
    '2.3.3. Если товар был оплачен наличными в магазине, деньги выплачиваются из кассы магазина на основании письменного заявления покупателя с указанием фамилии, имени, отчества и только при предъявлении документа, удостоверяющего личность (паспорта или документа, его заменяющего).',
  ],
  importantFootnotes: [
    'Расходы на монтаж, демонтаж, транспортировку осуществляются за счет покупателя!',
    'Во избежание спорных ситуаций, могут присутствовать дефекты, не выявленные при фотографировании либо не указанные в описании!',
  ],
};
