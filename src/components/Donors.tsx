import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { CONTACTS, DONORS, normalizeDonors, type Donor } from "../data/site";
import { assetUrl } from "../utils/assetUrl";

function DonorCard({ d }: { d: Donor }) {
  const photos = d.gallery && d.gallery.length > 0 ? d.gallery : [d.image];
  const [photoIdx, setPhotoIdx] = useState(0);
  const [fallbackLocal, setFallbackLocal] = useState(false);

  const safeIdx = photoIdx % photos.length;
  const currentSrc = fallbackLocal ? d.image : photos[safeIdx] || d.image;

  const step = (dir: 1 | -1, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFallbackLocal(false);
    setPhotoIdx((i) => (i + dir + photos.length) % photos.length);
  };

  return (
    <article className="manga-panel manga-card-hover bg-panel border-2 border-line2 rounded-2xl overflow-hidden flex flex-col group">
      <div className="relative bg-deep overflow-hidden">
        <a
          href={d.postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative"
          title="Смотреть оригинальный пост в Telegram"
        >
          <img
            src={currentSrc}
            alt={d.imageAlt}
            loading="lazy"
            onError={() => {
              if (!fallbackLocal && currentSrc !== d.image) setFallbackLocal(true);
            }}
            className="w-full aspect-[4/3] object-cover group-hover:scale-[1.03] transition duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-3 left-3 bg-accent text-deep text-[11px] font-black tracking-wide px-2.5 py-1 rounded-md border border-deep">
            {d.tag}
          </span>
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-cream text-[11px] font-bold bg-deep/85 px-2.5 py-1 rounded-md">
            <Send className="w-3 h-3 text-accent" /> Смотреть в Telegram
          </span>
        </a>

        {photos.length > 1 && !fallbackLocal && (
          <div className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 bg-deep/90 border border-line2 rounded-lg px-1.5 py-1">
            <button
              type="button"
              onClick={(e) => step(-1, e)}
              aria-label="Предыдущее фото из поста"
              className="w-6 h-6 inline-flex items-center justify-center rounded text-cream hover:bg-panel hover:text-accent transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-extrabold text-cream px-1 tabular-nums">
              {safeIdx + 1}/{photos.length}
            </span>
            <button
              type="button"
              onClick={(e) => step(1, e)}
              aria-label="Следующее фото из поста"
              className="w-6 h-6 inline-flex items-center justify-center rounded text-cream hover:bg-panel hover:text-accent transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-extrabold text-accent tracking-wide">{d.specsLine}</p>
        <h3 className="font-display text-cream text-xl mt-1">{d.title}</h3>
        <p className="text-sand text-sm font-bold leading-snug mt-2">{d.hook}</p>

        <ul className="mt-3 space-y-1.5 mb-5">
          {d.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-xs sm:text-[13px] text-fog font-medium leading-snug">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2">
          <a
            href={d.partsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="manga-btn inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-panel text-cream font-black text-sm border-2 border-line2 hover:border-accent hover:text-accent"
          >
            {d.partsLabel}
            <ArrowRight className="w-4 h-4 text-accent" />
          </a>
          <a
            href={d.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-[11px] font-bold text-ash hover:text-accent transition py-1"
          >
            Что сняли и в каком она состоянии — в посте
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Donors() {
  const [donors, setDonors] = useState<Donor[]>(DONORS);

  useEffect(() => {
    let active = true;
    const feedUrl = `${assetUrl("donors.json")}?t=${Math.floor(Date.now() / 60000)}`;
    fetch(feedUrl, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.donors) || data.donors.length === 0) return;
        setDonors(normalizeDonors(data.donors));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="donors" className="scroll-mt-24 veil py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="inline-block font-display text-accent text-[11px] tracking-[0.2em] uppercase bg-deep border border-line2 px-2.5 py-1 rounded-sm">
              Разделись полностью
            </span>
            <h2 className="font-display text-cream text-2xl sm:text-4xl leading-tight mt-3">
              Сняли с них всё. И засняли
            </h2>
            <p className="text-fog text-sm sm:text-base font-medium mt-2">
              Реальные фото из{" "}
              <a
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline decoration-dotted hover:text-cream transition"
              >
                {CONTACTS.telegramHandle}
              </a>
              . Новая машина в канале — сразу появляется здесь.
            </p>
          </div>
          <span className="font-hand text-accent text-2xl font-bold rotate-[-2deg] sm:text-right">
            листай кадры прямо тут, остальное — в канале
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {donors.map((d) => (
            <DonorCard key={d.id} d={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
