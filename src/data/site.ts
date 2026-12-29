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
  // Вход в бокс 1113а (Игарская ул., 64, корп. 3) — точка взята из карточки CarHub54 в 2ГИС.
  // Гаражный массив 64 к3 тянется почти на 500 м, поэтому маршрут строим именно ко входу, а не к центру массива.
  mapLat: 55.103512,
  mapLon: 82.940437,
  yandexMapsUrl:
    "https://yandex.ru/maps/65/novosibirsk/?ll=82.940437%2C55.103512&z=18&pt=82.940437%2C55.103512%2Cpm2orm",
};

/** Маршрут в Яндекс Картах от текущего местоположения прямо ко входу в бокс 1113а */
export const yandexRouteUrl = `https://yandex.ru/maps/65/novosibirsk/?ll=${CONTACTS.mapLon}%2C${CONTACTS.mapLat}&mode=routes&rtext=~${CONTACTS.mapLat}%2C${CONTACTS.mapLon}&rtt=auto&z=17`;

/** Ссылка, которая открывает SMS менеджеру с готовым текстом (iOS и Android) */
export const smsLink = (text: string) =>
  `sms:${CONTACTS.phoneRaw}?&body=${encodeURIComponent(text)}`;

// Кому уходят анкеты на выкуп (личные контакты, не каналы)
export const BUYOUT_MAX_URL =
  "https://max.ru/u/f9LHodD0cOKBu6ZBQjW3hY4u2ZPMFUexAL_l1ftLuSNXKzEgEfEJCmh-93w";

/** Открывает личный чат @keld008 с уже вставленным текстом заявки */
export const buyoutTelegramLink = (text: string) =>
  `https://t.me/keld008?text=${encodeURIComponent(text)}`;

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
