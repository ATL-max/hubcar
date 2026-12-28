import Logo from "./Logo";
import { CONTACTS } from "../data/site";

export default function Footer() {
  return (
    <footer className="veil-strip py-8 sm:py-10 pb-28 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col items-start gap-2">
          <Logo size="md" />
          <p className="font-hand text-fog text-xl font-bold mt-1">
            Это был авторазбор. А ты что подумал?
          </p>
        </div>
        <div className="text-xs font-semibold text-ash sm:text-right space-y-1.5">
          <a href={`tel:${CONTACTS.phoneRaw}`} className="block text-cream font-extrabold text-sm hover:text-accent transition">
            {CONTACTS.phoneDisplay}
          </a>
          <p>{CONTACTS.fullAddress}</p>
          <p>
            © {new Date().getFullYear()} CarHub54 •{" "}
            <a href={CONTACTS.siteUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-cream transition">
              carhub54.ru
            </a>
          </p>
          <p>
            <a href="#privacy" className="text-accent hover:text-cream transition">
              Согласие на обработку персональных данных
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
