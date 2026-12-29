import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const CHANNEL_URL = "https://max.ru/channel_carhub54";
const MAX_DONORS = 3;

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

// Фирменные подписи для уже знакомых моделей; для новых авто описание собирается автоматически из текста поста в MAX.
const KNOWN_STYLE_BY_CAR = [
  {
    match: /hyundai\s+accent/i,
    tag: "ВСЁ СВОЁ",
    hook: "338 980 км опыта. И почти всё натуральное.",
    points: [
      "Родная краска, кроме капота и заднего крыла",
      "Мотор 1.6 и механика. Любит, когда руками",
    ],
  },
  {
    match: /nissan\s+almera/i,
    tag: "МОТОР 75 000 ₽",
    hook: "Сколько их было до нас? В анкете честно: «бесконечность».",
    points: [
      "Пробег не знаем, зато мотор K4M под автомат отдаём за 75 000 ₽",
      "Родная краска, кроме бамперов, крыльев и крышки багажника",
    ],
  },
  {
    match: /skoda\s+rapid/i,
    tag: "БЕЗ ВСЕГО",
    hook: "163 468 км стеснялась. На подъёмнике разделась до лонжеронов.",
    points: [
      "Детали на Rapid от 500 ₽",
      "Ходовка, электрика, обвес. Снимали вдвоём",
    ],
  },
];

function stripEmoji(s) {
  return s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").replace(/\s{2,}/g, " ").trim();
}

function extractPostsArray(html) {
  const marker = "posts:[{";
  const idx = html.indexOf(marker);
  if (idx === -1) return [];
  const start = idx + "posts:".length;
  let depth = 0;
  let inStr = false;
  let quote = "";
  let esc = false;

  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === quote) inStr = false;
    } else {
      if (ch === '"' || ch === "'" || ch === "`") {
        inStr = true;
        quote = ch;
      } else if (ch === "[") {
        depth++;
      } else if (ch === "]" && --depth === 0) {
        const expr = html.slice(start, i + 1);
        return Function(`return (${expr})`)();
      }
    }
  }
  return [];
}

function isCarDismantlePost(post) {
  const text = (post.text || "").trim();
  const photos = (post.attachment || []).filter((a) => a.attachmentType === "PHOTO" && a.url);
  if (!text || photos.length === 0) return false;
  if (/оцените|спасибо|отогрев/i.test(text)) return false;
  return /(?:^|\n)\s*авто\s*:/i.test(text) || (/в\s+полный\s+разбор/i.test(text) && photos.length >= 2);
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

function buildDonor(post) {
  const text = (post.text || "").trim();
  const photos = (post.attachment || [])
    .filter((a) => a.attachmentType === "PHOTO" && a.url)
    .map((a) => a.url);

  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const fields = {};
  const bodyLines = [];

  for (const line of lines) {
    const kv = line.match(/^(авто|год|двс|трансмиссия|кпп|пробег)\s*:\s*(.+)$/i);
    if (kv) {
      fields[kv[1].toLowerCase()] = stripEmoji(kv[2]);
    } else if (
      !/^в\s+полный\s+разбор!?$/i.test(line) &&
      !/^актуальный\s+список/i.test(line) &&
      !/^постоянным\s+покупателям/i.test(line) &&
      !/^подписчикам\s+канала/i.test(line) &&
      !/^#/.test(line)
    ) {
      const cleaned = stripEmoji(line);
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
  const brand = detectBrand(`${title} ${text}`);
  const partsUrl = brand.slug ? `https://carhub54.ru/${brand.slug}/` : "https://carhub54.ru/avtodonory/";
  const partsLabel = brand.label ? `Запчасти ${brand.label.replace(" (ВАЗ)", "")}` : "Смотреть запчасти";

  const custom = KNOWN_STYLE_BY_CAR.find((item) => item.match.test(title));

  let tag = custom?.tag;
  if (!tag) {
    const priceMatch = text.match(/(\d[\d\s]{1,6})\s*(?:т\.?\s*р(?:уб)?|тыс\.?|₽)/i);
    if (priceMatch) {
      const num = Number(priceMatch[1].replace(/\s/g, ""));
      const rub = num < 1000 && /т\.?\s*р|тыс/i.test(priceMatch[0]) ? num * 1000 : num;
      tag = `ОТ ${formatNumber(String(rub))} ₽`;
    } else if (/родной\s+краске/i.test(text)) {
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

  const shortId = String(post.id);

  return {
    id: `max-${shortId}`,
    postId: post.id,
    publishedAt: post.createdAt || "",
    tag,
    title,
    specsLine,
    hook,
    points,
    image: `images/donors/max-${shortId}.jpg`,
    imageAlt: `${title}${year ? ` ${year}` : ""} — фото из MAX CarHub54`,
    gallery: photos.slice(0, 10),
    partsUrl,
    partsLabel,
    postUrl: post.link || CHANNEL_URL,
  };
}

async function main() {
  const res = await fetch(CHANNEL_URL, {
    headers: {
      // MAX отдаёт полный SSR-список постов при запросе без браузерного User-Agent
      "User-Agent": "CarHub54-Sync/1.0",
      "Accept-Language": "ru-RU,ru;q=0.9",
    },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${CHANNEL_URL}`);
  const html = await res.text();
  const posts = extractPostsArray(html);
  if (!posts.length) throw new Error("Не удалось получить список постов из MAX");

  const selected = posts
    .filter(isCarDismantlePost)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, MAX_DONORS);

  if (!selected.length) throw new Error("В ленте MAX не найдено постов с авто на разбор");

  const donorsDir = path.join(ROOT, "public", "images", "donors");
  fs.mkdirSync(donorsDir, { recursive: true });

  const keepFiles = new Set();
  const donors = [];

  for (const post of selected) {
    const donor = buildDonor(post);
    const fileName = `max-${post.id}.jpg`;
    const filePath = path.join(donorsDir, fileName);
    const photoRes = await fetch(donor.gallery[0], { signal: AbortSignal.timeout(20000) });
    if (!photoRes.ok) throw new Error(`Photo HTTP ${photoRes.status} for ${donor.gallery[0]}`);
    const buf = Buffer.from(await photoRes.arrayBuffer());
    if (buf.length < 1500) throw new Error(`Photo too small (${buf.length} bytes)`);
    fs.writeFileSync(filePath, buf);
    keepFiles.add(fileName);
    donors.push(donor);
  }

  for (const existing of fs.readdirSync(donorsDir)) {
    if (!keepFiles.has(existing)) {
      fs.unlinkSync(path.join(donorsDir, existing));
    }
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    source: "MAX",
    channelUrl: CHANNEL_URL,
    donors,
  };

  fs.writeFileSync(path.join(ROOT, "src", "data", "donors.json"), JSON.stringify(donors, null, 2) + "\n");
  fs.writeFileSync(path.join(ROOT, "public", "donors.json"), JSON.stringify(payload, null, 2) + "\n");

  console.log(`Synced ${donors.length} donors from MAX (${CHANNEL_URL}):`);
  for (const d of donors) {
    console.log(` - ${d.title} (${d.specsLine}) -> ${d.gallery.length} фото | ${d.postUrl}`);
  }
}

main().catch((err) => {
  console.error("MAX sync failed:", err.message);
  process.exit(1);
});
