import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  onDismiss: () => void;
  children: ReactNode;
  compact?: boolean;
}

export function Modal({ title, onDismiss, children, compact }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={compact ? 'popup popup-small' : 'popup'}
      aria-labelledby="dialog-title"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className="popup-inner">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 id="dialog-title" className="text-[25px] leading-tight font-bold tracking-tight">{title}</h2>
          <button className="icon-button -mr-1" onClick={onDismiss} aria-label="Закрыть">
            <X size={21} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}