import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLanguage } from '../i18n/useLanguage';

export type PolicyKey = 'privacy' | 'terms' | 'cancellation';

interface PolicyModalProps {
  policy: PolicyKey | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  const config = useSiteConfig();
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  useScrollLock(Boolean(policy));

  useEffect(() => {
    if (!policy) return;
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
  }, [policy, onClose]);

  if (!policy || typeof document === 'undefined') return null;

  const titles: Record<PolicyKey, string> = {
    privacy: t.labels.privacy,
    terms: t.labels.terms,
    cancellation: t.labels.cancellation,
  };

  const bodies: Record<PolicyKey, string[]> = {
    privacy: [
      `This V1 starter template for ${config.identity.name} does not store form submissions on a remote database. Booking requests are formatted locally in your browser and sent directly via WhatsApp (${config.contact.primaryPhone}).`,
      `When V2 online payments (Razorpay + Supabase/PostgreSQL) are enabled for a client tenant, update this policy with data retention, encryption, and India DPDP Act 2023 contact details before going live.`,
    ],
    terms: [
      config.legal.disclaimer,
      `Contact ${config.identity.name} at ${config.contact.email} or ${config.contact.primaryPhone} to confirm appointments, availability, and final pricing.`,
    ],
    cancellation: [
      `Please notify ${config.identity.name} in advance at ${config.contact.primaryPhone} if you need to reschedule or cancel a booking slot.`,
      `No online advance payments are collected in V1. When Razorpay online checkout is added in V2, specify exact refund windows here for Razorpay Live KYC approval.`,
    ],
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[85dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-hairline bg-surface shadow-2xl sm:max-w-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-hairline bg-surface px-6 py-4">
          <h2 className="font-display text-2xl font-semibold text-ink">{titles[policy]}</h2>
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
        <div className="pb-safe-mobile space-y-4 p-6 text-sm leading-relaxed text-body">
          {bodies[policy].map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
