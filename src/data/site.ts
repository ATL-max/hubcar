import { assetUrl } from "../utils/assetUrl";

export const CONTACTS = {
  phoneDisplay: "+7 (913) 797-78-88",
  phoneRaw: "+79137977888",
  address: "ул. Игарская, 64 к3, бокс 1113а",
  fullAddress: "Новосибирск, Калининский район, ул. Игарская, 64 к3, бокс 1113а",
  landmark: "Ориентиры: ГСК «Север-5» и ГСК «Волна»",
  hours: "Пн — Вс: 10:00 – 19:00",
  hoursNote: "по предварительному звонку",
  rating: "4.9",
  votes: "33 оценки",
  siteUrl: "https://carhub54.ru/",
  donorsPageUrl: "https://carhub54.ru/avtodonory/",
  returnsUrl: "https://carhub54.ru/rezerv-i-vozvrat/",
  telegramUrl: "https://t.me/CAR_HUB54",
  telegramHandle: "@CAR_HUB54",
  maxUrl: "https://max.ru/channel_carhub54",
  dgisUrl: "https://2gis.ru/novosibirsk/firm/70000001076310143",
  dgisReviewsUrl: "https://2gis.ru/novosibirsk/firm/70000001076310143/tab/reviews",
  yandexMapsUrl:
    "https://yandex.ru/maps/65/novosibirsk/?text=CarHub54%20%D0%98%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B0%D1%8F%2064%D0%BA3",
};

/** Ссылка, которая открывает SMS менеджеру с готовым текстом (iOS и Android) */
export const smsLink = (text: string) =>
  `sms:${CONTACTS.phoneRaw}?&body=${encodeURIComponent(text)}`;

// Экран «18+» при первом заходе. Чтобы убрать его, поставьте enabled: false
export const GATE = {
  enabled: true,
  title: "Тут всё голое. Слабо зайти?",
  text: "Раздеваем догола, снимаем крупным планом, отдаём за деньги. Тебе точно есть 18?",
  yes: "Есть. Показывай",
  maybe: "Есть только ключ на 18",
};

export type Brand = { name: string; slug: string; url: string };

const brandBase = "https://carhub54.ru";

// Проверенные живые разделы каталога CarHub54.ru (отдают 200 OK)
export const BRANDS: Brand[] = [
  { name: "Volkswagen", slug: "volkswagen", url: `${brandBase}/volkswagen/` },
  { name: "Skoda", slug: "skoda", url: `${brandBase}/skoda/` },
  { name: "Audi", slug: "audi", url: `${brandBase}/audi/` },
  { name: "Hyundai", slug: "hyundai", url: `${brandBase}/hyundai/` },
  { name: "Kia", slug: "kia", url: `${brandBase}/kia/` },
  { name: "Nissan", slug: "nissan", url: `${brandBase}/nissan/` },
  { name: "Renault", slug: "renault", url: `${brandBase}/renault/` },
  { name: "Chevrolet", slug: "chevrolet", url: `${brandBase}/chevrolet/` },
  { name: "Mitsubishi", slug: "mitsubishi", url: `${brandBase}/mitsubishi/` },
  { name: "Лада (ВАЗ)", slug: "lada", url: `${brandBase}/lada/` },
  { name: "BMW", slug: "bmw", url: `${brandBase}/bmw/` },
  { name: "Mercedes-Benz", slug: "mercedes-benz", url: `${brandBase}/mercedes-benz/` },
  { name: "Ford", slug: "ford", url: `${brandBase}/ford/` },
  { name: "Mazda", slug: "mazda", url: `${brandBase}/mazda/` },
  { name: "Opel", slug: "opel", url: `${brandBase}/opel/` },
  { name: "Peugeot", slug: "peugeot", url: `${brandBase}/peugeot/` },
  { name: "Changan", slug: "changan", url: `${brandBase}/changan/` },
  { name: "Chery", slug: "chery", url: `${brandBase}/chery/` },
  { name: "Exeed", slug: "exeed", url: `${brandBase}/exeed/` },
  { name: "Dacia", slug: "dacia", url: `${brandBase}/dacia/` },
  { name: "Seat", slug: "seat", url: `${brandBase}/seat/` },
  { name: "Subaru", slug: "subaru", url: `${brandBase}/subaru/` },
  { name: "Smart", slug: "smart", url: `${brandBase}/smart/` },
];

export const POPULAR_BRAND_SLUGS = ["volkswagen", "skoda", "audi", "hyundai", "kia", "renault"];

export const POPULAR_BRANDS: Brand[] = POPULAR_BRAND_SLUGS.map(
  (slug) => BRANDS.find((b) => b.slug === slug)!,
);

export const PART_SUGGESTIONS = ["Двигатель", "Дверь", "Фара", "Бампер", "Коробка", "Суппорт / тормоза"];

export type PartFilterId = "all" | "chassis" | "body" | "engine";

export const PART_FILTERS: { id: PartFilterId; label: string }[] = [
  { id: "all", label: "Все сразу" },
  { id: "chassis", label: "Снизу: ходовка" },
  { id: "body", label: "Снаружи: кузов" },
  { id: "engine", label: "Глубже: мотор" },
];

export type PartItem = {
  id: string;
  cat: Exclude<PartFilterId, "all">;
  title: string;
  car: string;
  price: string;
  badge: string;
  quip: string;
  note?: string;
  image: string;
  imageAlt: string;
  url: string;
};

export const PARTS: PartItem[] = [
  {
    id: "supp",
    cat: "chassis",
    title: "Суппорт тормозной передний",
    car: "Chevrolet Aveo 2 • 2012",
    price: "500 ₽",
    badge: "Крепкий",
    quip: "Сжимает крепко, отпускает вовремя.",
    image: assetUrl("images/parts/supp.jpg"),
    imageAlt: "Тормозной суппорт Chevrolet Aveo на столе разбора",
    url: "https://carhub54.ru/autopart-product/0100000064afc165ce0ffb0b/",
  },
  {
    id: "spring",
    cat: "chassis",
    title: "Пружина подвески задняя",
    car: "Volkswagen Polo 5 • 2014",
    price: "500 ₽",
    badge: "Упругая",
    quip: "Сколько на ней ни прыгай, форму держит.",
    image: assetUrl("images/parts/spring.jpg"),
    imageAlt: "Задняя пружина подвески Volkswagen Polo",
    url: "https://carhub54.ru/autopart-product/0100000064afc165ce0ff569/",
  },
  {
    id: "rad",
    cat: "engine",
    title: "Радиатор охлаждения ДВС",
    car: "Chevrolet Aveo 2 • 2012",
    price: "3 500 ₽",
    badge: "Для горячих",
    quip: "Остудит, даже если ты уже кипишь.",
    image: assetUrl("images/parts/rad.jpg"),
    imageAlt: "Радиатор охлаждения Chevrolet Aveo 2",
    url: "https://carhub54.ru/autopart-product/0100000064afc165ce0ffb31/",
  },
  {
    id: "coil",
    cat: "engine",
    title: "Катушка зажигания",
    car: "Audi A8 • оригинал",
    price: "800 ₽",
    badge: "С искрой",
    quip: "Вставь до щелчка. Дальше она сама заведётся.",
    image: assetUrl("images/parts/coil.jpg"),
    imageAlt: "Катушка зажигания Audi A8",
    url: "https://carhub54.ru/autopart-product/0100000064afc165ce0fd94e/",
  },
  {
    id: "window",
    cat: "body",
    title: "Стеклоподъёмник правый передний",
    car: "Mitsubishi L200 5 • 2015",
    price: "2 000 ₽",
    badge: "ОТС • OEM 5713A474",
    quip: "Вверх-вниз, вверх-вниз. И так годами.",
    image: assetUrl("images/parts/window.jpg"),
    imageAlt: "Стеклоподъёмный механизм Mitsubishi L200",
    url: "https://carhub54.ru/autopart-product/0100000064afc165ce0fe34c/",
  },
  {
    id: "door",
    cat: "body",
    title: "Дверь передняя правая",
    car: "Kia Rio 4 • 2019 • 76004H0000",
    price: "40 000 ₽",
    badge: "С опытом",
    quip: "Работала в такси. Скольких впустила, не считает.",
    note: "Оригинал. Есть скол и вмятина, на фото всё видно",
    image: assetUrl("images/parts/door.jpg"),
    imageAlt: "Дверь передняя правая Kia Rio 4 оригинал",
    url: "https://carhub54.ru/autopart-product/0100000064afc165ce0fddf9/",
  },
];

export const QUICK_BRAND_LINKS: Brand[] = BRANDS.slice(0, 8);

export type Donor = {
  id: string;
  tag: string;
  title: string;
  specsLine: string;
  hook: string;
  points: string[];
  image: string;
  imageAlt: string;
  partsUrl: string;
  partsLabel: string;
  postUrl: string;
};

export const DONORS: Donor[] = [
  {
    id: "almera",
    tag: "МОТОР 75 000 ₽",
    title: "Nissan Almera G15",
    specsLine: "2014 • K4M 1.6 • АКПП",
    hook: "Сколько их было до нас? В анкете честно: «бесконечность».",
    points: [
      "Пробег не знаем, зато мотор K4M под автомат отдаём за 75 000 ₽",
      "Родная краска, кроме бамперов, крыльев и крышки багажника",
    ],
    image: assetUrl("images/blog-almera.jpg"),
    imageAlt: "Белая Nissan Almera с инеем на капоте зимой",
    partsUrl: "https://carhub54.ru/nissan/",
    partsLabel: "Запчасти Nissan",
    postUrl: "https://t.me/Car_Hub54/16",
  },
  {
    id: "rapid",
    tag: "БЕЗ ВСЕГО",
    title: "Skoda Rapid",
    specsLine: "2017 • CWV 1.6 • АКПП 6 ст.",
    hook: "163 468 км стеснялась. На подъёмнике разделась до лонжеронов.",
    points: [
      "Детали на Rapid от 500 ₽",
      "Ходовка, электрика, обвес. Снимали вдвоём",
    ],
    image: assetUrl("images/blog-rapid.jpg"),
    imageAlt: "Кузов Skoda Rapid на подъёмнике в боксе разбора",
    partsUrl: "https://carhub54.ru/skoda/",
    partsLabel: "Запчасти Skoda",
    postUrl: "https://t.me/Car_Hub54/5",
  },
  {
    id: "accent",
    tag: "ВСЁ СВОЁ",
    title: "Hyundai Accent",
    specsLine: "2008 • 1.6 • МКПП",
    hook: "338 980 км опыта. И почти всё натуральное.",
    points: [
      "Родная краска, кроме капота и заднего крыла",
      "Мотор 1.6 и механика. Любит, когда руками",
    ],
    image: assetUrl("images/blog-accent.jpg"),
    imageAlt: "Hyundai Accent в разборе в гараже, снятая дверь и мотор рядом",
    partsUrl: "https://carhub54.ru/hyundai/",
    partsLabel: "Запчасти Hyundai",
    postUrl: "https://t.me/Car_Hub54/24",
  },
];

// Правило: каждая шутка буквально про железо, остальное читатель додумывает сам
export const JOKES: { text: string; note: string }[] = [
  { note: "Про доверие", text: "Жена спросила, что я смотрю ночью. Сказал, что порно. Признаться про радиатор за 3 500 не смог." },
  { note: "Про прелюдию", text: "Сначала брызни вэдэшкой и подожди. Кто лезет сразу, тот срывает резьбу." },
  { note: "Про размер", text: "Размер имеет значение. Особенно если взял ключ на 13, а там 14." },
  { note: "Про совместимость", text: "Не лезет? Не надо сильнее. Надо проверить артикул." },
  { note: "Про звуки", text: "Стонет только на холодную? Это ремень. Не льсти себе." },
  { note: "Про скорость", text: "Закончил за пять минут? Если это тормозные колодки, то ты бог." },
  { note: "Про смазку", text: "Смазка решает всё. Спроси любой болт." },
  { note: "Про возраст", text: "После двухсот тысяч внешность уже не главное. Главное, чтобы была компрессия." },
];

export const PERKS = [
  { title: "Гарантия 7 / 3 дня", text: "Мотор и коробка — 7 дней, остальное — 3. Это не на одну ночь" },
  { title: "Пломбы и OEM", text: "Сорвал пломбу — женись. Назад уже не примем" },
  { title: "Фото до покупки", text: "Крупный план, все сколы и царапины. Без фильтров" },
  { title: "Доставка", text: "По городу Яндекс, до ТК 500 ₽. Соседям не скажем, что внутри" },
];
