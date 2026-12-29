import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const CHANNEL_HANDLE = "CAR_HUB54";
const CHANNEL_POST_BASE = "https://t.me/Car_Hub54";
const CHANNEL_WEB_URL = `https://t.me/s/${CHANNEL_HANDLE}`;
const MAX_DONORS = 3;
const MAX_PAGES = 5;

const BRAND_SLUG_MAP = [
  [/volkswagen|\bvw\b|фольксваген|поло|polo|passat|jetta|tiguan|golf/i, "volkswagen", "Volkswagen"],
  [/skoda|шкода|rapid|рапид|octavia|октавия|fabia|kodiaq/i, "skoda", "Skoda"],
  [/audi|ауди/i, "audi", "Audi"],
  [/hyundai|хендай|хёндай|accent|акцент|solaris|солярис|creta|elantra|tucson/i, "hyundai", "Hyundai"],
  [/kia|киа|rio|рио|cerato|ceed|sportage|optima/i, "kia", "Kia"],
  [/nissan|ниссан|almera|альмера|qashqai|x-trail|tiida|note/i, "nissan", "Nissan"],
  [/renault|рено|logan|логан|sandero|сандеро|duster|дастер|kaptur|arkana/i, "renault", "Renault"],
  [/chevrolet|шевроле|aveo|авео|cruze|круз|lacetti|лачетти|cobalt/i, "chevrolet", "Chevrolet"],
  [/mitsubishi|митсубиси|lancer|лансер|outlander|pajero|l200/i, "mitsubishi", "Mitsubishi"],
  [/lada|лада|ваз|vesta|веста|granta|гранта|priora|приора|kalina|largus/i, "lada", "Лада (ВАЗ)"],
  [/bmw|бмв/i, "bmw", "BMW"],
  [/mercedes|мерседес/i, "mercedes-benz", "Mercedes-Benz"],
  [/ford|форд|focus|фокус|mondeo|fiesta|kuga/i, "ford", "Ford"],
  [/mazda|мазда/i, "mazda", "Mazda"],
  [/opel|опель|astra|астра|corsa|mokka/i, "opel", "Opel"],
  [/peugeot|пежо/i, "peugeot", "Peugeot"],
  [/changan|чанган/i, "changan", "Changan"],
  [/chery|чери|tiggo/i, "chery", "Chery"],
  [/exeed|эксид/i, "exeed", "Exeed"],
  [/dacia|дачия/i, "dacia", "Dacia"],
  [/seat|сеат/i, "seat", "Seat"],
  [/subaru|субару/i, "subaru", "Subaru"],
  [/smart|смарт/i, "smart", "Smart"],
];

// Фирменные подписи для уже знакомых постов (при появлении новых постов в канале
// описание, характеристики и тег формируются автоматически из текста Telegram-поста).
const KNOWN_POST_STYLE = {
  24: {
    tag: "ВСЁ СВОЁ",
    hook: "338 980 км опыта. И почти всё натуральное.",
    points: [
      "Родная краска, кроме капота и заднего крыла",
      "Мотор 1.6 и механика. Любит, когда руками",
    ],
  },
  16: {
    tag: "МОТОР 75 000 ₽",
    hook: "Сколько их было до нас? В анкете честно: «бесконечность».",
    points: [
      "Пробег не знаем, зато мотор K4M под автомат отдаём за 75 000 ₽",
      "Родная краска, кроме бамперов, крыльев и крышки багажника",
    ],
  },
  5: {
    tag: "БЕЗ ВСЕГО",
    hook: "163 468 км стеснялась. На подъёмнике разделась до лонжеронов.",
    points: [
      "Детали на Rapid от 500 ₽",
      "Ходовка, электрика, обвес. Снимали вдвоём",
    ],
  },
};

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function cleanText(htmlFrag) {
  const withBreaks = htmlFrag.replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n");
  const withoutTags = withBreaks.replace(/<[^>]+>/g, "");
  return decodeEntities(withoutTags)
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stripEmojiSurrogates(s) {
  return s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").replace(/\s{2,}/g, " ").trim();
}

function parseTelegramHtml(html) {
  const parts = html.split('data-post="').slice(1);
  const posts = [];

  for (const part of parts) {
    const postRef = part.split('"', 1)[0]; // e.g. Car_Hub54/24
    const idMatch = postRef.match(/\/(\d+)$/);
    if (!idMatch) continue;
    const postId = Number(idMatch[1]);

    const dateMatch = part.match(/datetime="([^"]+)"/);
    const publishedAt = dateMatch ? dateMatch[1] : "";

    // Фотографии поста (исключаем аватар автора)
    const photos = [];
    const photoRegex = /class="[^"]*tgme_widget_message_photo_wrap[^"]*"[^>]*style="[^"]*background-image:url\('([^']+)'\)/g;
    let m;
    while ((m = photoRegex.exec(part)) !== null) {
      if (!photos.includes(m[1])) photos.push(m[1]);
    }
    if (photos.length === 0) {
      const videoThumbRegex = /class="[^"]*tgme_widget_message_video_thumb[^"]*"[^>]*style="[^"]*background-image:url\('([^']+)'\)/g;
      while ((m = videoThumbRegex.exec(part)) !== null) {
        if (!photos.includes(m[1])) photos.push(m[1]);
      }
    }

    const textMatch = part.match(/class="tgme_widget_message_text js-message_text"[^>]*>([\s\S]*?)<\/div>/);
    const text = textMatch ? cleanText(textMatch[1]) : "";

    posts.push({ postId, postUrl: `${CHANNEL_POST_BASE}/${postId}`, publishedAt, photos, text });
  }

  return posts;
}

function isCarDismantlePost(post) {
  if (!post.photos.length || !post.text) return false;
  if (/оцените|спасибо|отогрев/i.test(post.text)) return false;
  const hasKeyword = /в\s+полный\s+разбор/i.test(post.text);
  const hasCarField = /(?:^|\n)\s*авто\s*:/i.test(post.text);
  return hasCarField || (hasKeyword && post.photos.length >= 2);
}

function detectBrand(text) {
  for (const [re, slug, label] of BRAND_SLUG_MAP) {
    if (re.test(text)) return { slug, label };
  }
  return { slug: "", label: "" };
}

function formatNumber(raw) {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return raw.trim();
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function buildDonorFromPost(post) {
  const lines = post.text.split("\n").map((l) => l.trim()).filter(Boolean);
  const fields = {};
  const bodyLines = [];

  for (const line of lines) {
    const kv = line.match(/^(авто|год|двс|трансмиссия|кпп|пробег)\s*:\s*(.+)$/i);
    if (kv) {
      const key = kv[1].toLowerCase();
      fields[key] = stripEmojiSurrogates(kv[2]);
    } else if (
      !/^в\s+полный\s+разбор!?$/i.test(line) &&
      !/^актуальный\s+список/i.test(line) &&
      !/^постоянным\s+покупателям/i.test(line) &&
      !/^подписчикам\s+канала/i.test(line) &&
      !/^#/.test(line)
    ) {
      const cleaned = stripEmojiSurrogates(line);
      if (cleaned) bodyLines.push(cleaned);
    }
  }

  const title = fields["авто"] || bodyLines[0] || "Автомобиль в разборе";
  const year = fields["год"] || "";
  const engine = fields["двс"] || "";
  const rawGear = fields["трансмиссия"] || fields["кпп"] || "";
  const gear = rawGear.replace(/^мкпп$/i, "МКПП").replace(/^акпп/i, "АКПП");
  const mileageRaw = fields["пробег"] || "";

  const specsLine = [year, engine, gear].filter(Boolean).join(" • ") || "В разборе в боксе 1113а";

  const brand = detectBrand(title + " " + post.text);
  const partsUrl = brand.slug ? `https://carhub54.ru/${brand.slug}/` : "https://carhub54.ru/avtodonory/";
  const partsLabel = brand.label ? `Запчасти ${brand.label.replace(" (ВАЗ)", "")}` : "Смотреть запчасти";

  const custom = KNOWN_POST_STYLE[post.postId];
  let tag = custom?.tag;
  if (!tag) {
    const priceMatch = post.text.match(/(\d[\d\s]{1,6})\s*(?:т\.?\s*р(?:уб)?|тыс\.?|₽)/i);
    if (priceMatch) {
      const num = Number(priceMatch[1].replace(/\s/g, ""));
      const rub = num < 1000 && /т\.?\s*р|тыс/i.test(priceMatch[0]) ? num * 1000 : num;
      tag = `ОТ ${formatNumber(String(rub))} ₽`;
    } else if (/родной\s+краске/i.test(post.text)) {
      tag = "РОДНАЯ КРАСКА";
    } else {
      tag = "СВЕЖИЙ РАЗБОР";
    }
  }

  const mileageNice = mileageRaw
    ? /^\d[\d\s]+$/.test(mileageRaw)
      ? `${formatNumber(mileageRaw)} км`
      : mileageRaw
    : "";

  const hook =
    custom?.hook ||
    (mileageNice
      ? `Пробег ${mileageNice}. Уже разделась на подъёмнике в боксе 1113а.`
      : bodyLines[0] || "Свежий донор в боксе 1113а — детали уже снимаем.");

  const points =
    custom?.points ||
    (bodyLines.length > 0
      ? bodyLines.slice(0, 2)
      : ["Детали снимаются в две руки и с проверкой", "Скидка 5% подписчикам канала"]);

  return {
    id: `tg-${post.postId}`,
    postId: post.postId,
    publishedAt: post.publishedAt,
    tag,
    title,
    specsLine,
    hook,
    points,
    image: `images/donors/donor-${post.postId}.jpg`,
    imageAlt: `${title}${year ? ` ${year}` : ""} — фото из Telegram @${CHANNEL_HANDLE}`,
    gallery: post.photos.slice(0, 6),
    partsUrl,
    partsLabel,
    postUrl: post.postUrl,
  };
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; CarHub54-Sync/1.0)",
      "Accept-Language": "ru-RU,ru;q=0.9",
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

async function downloadPhoto(url, destPath) {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; CarHub54-Sync/1.0)" },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Photo HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500) throw new Error(`Photo too small (${buf.length} bytes)`);
  fs.writeFileSync(destPath, buf);
}

async function main() {
  const allPosts = new Map();
  let url = CHANNEL_WEB_URL;

  for (let page = 0; page < MAX_PAGES; page++) {
    const html = await fetchText(url);
    const parsed = parseTelegramHtml(html);
    if (parsed.length === 0) break;

    for (const post of parsed) {
      allPosts.set(post.postId, post);
    }

    const carPosts = [...allPosts.values()].filter(isCarDismantlePost);
    if (carPosts.length >= MAX_DONORS) break;

    const minId = Math.min(...parsed.map((p) => p.postId));
    if (minId <= 1) break;
    url = `${CHANNEL_WEB_URL}?before=${minId}`;
  }

  // Новые посты первыми — при выходе нового поста в канале он сразу становится первой карточкой
  const selected = [...allPosts.values()]
    .filter(isCarDismantlePost)
    .sort((a, b) => b.postId - a.postId)
    .slice(0, MAX_DONORS);

  if (selected.length === 0) {
    throw new Error("Не удалось найти посты с автомобилями в канале");
  }

  const donorsDir = path.join(ROOT, "public", "images", "donors");
  fs.mkdirSync(donorsDir, { recursive: true });

  const keepFiles = new Set();
  const donors = [];

  for (const post of selected) {
    const donor = buildDonorFromPost(post);
    const fileName = `donor-${post.postId}.jpg`;
    const filePath = path.join(donorsDir, fileName);
    await downloadPhoto(post.photos[0], filePath);
    keepFiles.add(fileName);
    donors.push(donor);
  }

  // Удаляем фото устаревших доноров, которые вышли из тройки
  for (const existing of fs.readdirSync(donorsDir)) {
    if (!keepFiles.has(existing)) {
      fs.unlinkSync(path.join(donorsDir, existing));
    }
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    channel: `@${CHANNEL_HANDLE}`,
    donors,
  };

  fs.writeFileSync(path.join(ROOT, "src", "data", "donors.json"), JSON.stringify(donors, null, 2) + "\n");
  fs.writeFileSync(path.join(ROOT, "public", "donors.json"), JSON.stringify(payload, null, 2) + "\n");

  console.log(`Synced ${donors.length} donors from @${CHANNEL_HANDLE}:`);
  for (const d of donors) {
    console.log(` - #${d.postId} ${d.title} (${d.specsLine}) -> ${d.gallery.length} фото`);
  }
}

main().catch((err) => {
  console.error("Telegram sync failed:", err.message);
  process.exit(1);
});
