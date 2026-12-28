import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { GATE } from "../data/site";

const KEY = "carhub54-gate";

function shouldShow() {
  // По прямой ссылке на раздел (#buyout и т. п.) не задерживаем
  if (!GATE.enabled || window.location.hash.length > 1) return false;
  try {
    return localStorage.getItem(KEY) !== "ok";
  } catch {
    return true;
  }
}

export default function AgeGate() {
  const [open, setOpen] = useState(shouldShow);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const enter = () => {
    try {
      localStorage.setItem(KEY, "ok");
    } catch {
      // Хранилище недоступно: просто пускаем
    }
    ref.current?.close();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      onClose={enter}
      aria-labelledby="gate-title"
      className="m-auto w-[calc(100%-2rem)] max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border-2 border-accent bg-ink p-6 sm:p-9 text-cream backdrop:bg-deep/60 backdrop:backdrop-blur-xl"
    >
      <Logo size="md" />
      <h2 id="gate-title" className="font-display text-[30px] sm:text-[40px] leading-[1.1] mt-7 text-balance">
        {GATE.title}
      </h2>
      <p className="text-sand text-base sm:text-lg font-medium leading-relaxed mt-4">{GATE.text}</p>
      <div className="flex flex-col sm:flex-row gap-3 mt-7">
        <button
          type="button"
          onClick={enter}
          autoFocus
          className="manga-btn flex-1 px-5 py-4 rounded-xl bg-accent text-deep font-black text-base border-2 border-deep cursor-pointer"
        >
          {GATE.yes}
        </button>
        <button
          type="button"
          onClick={enter}
          className="flex-1 px-3 py-4 rounded-xl sm:whitespace-nowrap bg-panel text-cream font-bold text-base border-2 border-line2 hover:border-cream transition cursor-pointer"
        >
          {GATE.maybe}
        </button>
      </div>
    </dialog>
  );
}
