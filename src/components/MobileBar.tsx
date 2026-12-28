import { Phone, Search } from "lucide-react";
import { CONTACTS } from "../data/site";

export default function MobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-deep/95 backdrop-blur border-t-2 border-line px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href="#pick"
          className="manga-btn flex items-center justify-center gap-2 py-3 rounded-xl bg-panel text-cream font-black text-sm border-2 border-line2"
        >
          <Search className="w-4 h-4 text-accent" />
          Подобрать деталь
        </a>
        <a
          href={`tel:${CONTACTS.phoneRaw}`}
          className="manga-btn flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-deep font-black text-sm border-2 border-deep"
        >
          <Phone className="w-4 h-4" />
          Позвонить
        </a>
      </div>
    </div>
  );
}
