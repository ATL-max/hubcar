export const phone = '+7 (913) 797-78-88';
export const dial = 'tel:+79137977888';
export const address = 'Новосибирск, ул.\u00a0Игарская, 64\u00a0к3';
export const mapUrl = 'https://2gis.ru/novosibirsk/firm/70000001076310143';
export const catalog = 'https://carhub54.ru';

export const links = {
  telegram: {
    label: 'Telegram',
    caption: '@CAR_HUB54',
    url: 'https://t.me/car_hub54',
  },
  max: {
    label: 'MAX',
    caption: '@channel_carhub54',
    url: 'https://max.ru/channel_carhub54',
  },
  yandex: {
    label: 'Яндекс Карты',
    caption: 'Оставить отзыв в Яндекс Картах',
    url: 'https://yandex.ru/maps/org/54/22681346853/reviews/',
  },
  gis: {
    label: '2ГИС',
    caption: 'Оставить отзыв в 2ГИС',
    url: `${mapUrl}/tab/reviews`,
  },
};

export type Platform = keyof typeof links;