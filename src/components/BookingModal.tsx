import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLanguage } from '../i18n/useLanguage';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  open: boolean;
  initialItem?: string;
  initialModeId?: string;
  onClose: () => void;
}

export function BookingModal({ open, initialItem, initialModeId, onClose }: BookingModalProps) {
  const { identity } = useSiteConfig();
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    prevFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus.current?.focus();
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-hairline bg-surface shadow-2xl sm:max-w-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-surface px-6 py-4">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
              {identity.name}
            </p>
            <h2 id="booking-modal-title" className="font-display text-2xl font-semibold text-ink">
              {t.booking.modalTitle}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.labels.close}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="pb-safe-mobile px-5 py-5 sm:p-6">
          <BookingForm
            key={`${initialModeId ?? 'default'}-${initialItem ?? 'default'}`}
            initialItem={initialItem}
            initialModeId={initialModeId}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
