import { useEffect, useState } from "react";
import { ArrowLeft, FileText } from "lucide-react";
import { CONSENT_TEXT, CONSENT_TITLE, POLICY_SECTIONS } from "../data/legal";
import Logo from "./Logo";

export default function PrivacyPolicy() {
  const [open, setOpen] = useState(() => window.location.hash === "#privacy");

  useEffect(() => {
    const onHash = () => setOpen(window.location.hash === "#privacy");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const close = () => {
    window.location.hash = "top";
  };

  return (
    <div className="fixed inset-0 z-[80] bg-ink/95 backdrop-blur-sm overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="privacy-title">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <button
          type="button"
          onClick={close}
          className="inline-flex items-center gap-2 text-sm font-bold text-cream hover:text-accent transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Вернуться на сайт
        </button>

        <div className="mt-8 bg-panel border-2 border-line2 rounded-2xl p-5 sm:p-8">
          <div className="flex items-center gap-3 text-accent">
            <FileText className="w-6 h-6" />
            <span className="text-xs font-black uppercase tracking-[0.18em]">Документы</span>
          </div>
          <h1 id="privacy-title" className="font-display text-cream text-2xl sm:text-4xl leading-tight mt-4">
            {CONSENT_TITLE}
          </h1>
          <p className="text-fog text-sm font-medium mt-3">
            Полный текст согласия и краткая Политика конфиденциальности CarHub54.
          </p>

          <div className="mt-8 border-t border-line2 pt-6">
            <h2 className="font-display text-cream text-xl">Полный текст согласия</h2>
            <div className="mt-4 space-y-4 text-sm sm:text-[15px] leading-relaxed text-sand">
              {CONSENT_TEXT.split("\n\n").map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-line2 pt-6">
            <h2 className="font-display text-cream text-xl">Политика конфиденциальности</h2>
            <div className="mt-5 space-y-6">
              {POLICY_SECTIONS.map((section) => (
                <section key={section.title}>
                  <h3 className="text-cream font-extrabold text-base">{section.title}</h3>
                  <p className="text-fog text-sm leading-relaxed mt-2">{section.text}</p>
                </section>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-line2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Logo size="md" />
            <button
              type="button"
              onClick={close}
              className="manga-btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-deep font-black text-sm border-2 border-deep cursor-pointer"
            >
              Понятно, вернуться на сайт
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
