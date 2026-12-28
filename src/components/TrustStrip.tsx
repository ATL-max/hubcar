import { Camera, Clock3, ShieldCheck, Truck } from "lucide-react";
import { PERKS } from "../data/site";

const ICONS = [Clock3, ShieldCheck, Camera, Truck];

export default function TrustStrip() {
  return (
    <section aria-label="Почему покупать у нас" className="veil-strip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PERKS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <div key={p.title} className="flex items-start gap-3">
                <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-ink border border-line2 text-accent">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-cream font-extrabold text-xs sm:text-sm leading-tight">{p.title}</h2>
                  <p className="text-fog text-[11px] sm:text-xs font-medium leading-snug mt-1">{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
