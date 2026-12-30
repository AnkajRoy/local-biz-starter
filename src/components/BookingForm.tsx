import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';
import { LANGUAGE_OPTIONS } from '../i18n/types';
import {
  formatReadableDate,
  getBookingProvider,
  getTodayIsoDate,
  type BookingRequest,
  type BookingSubmissionResult,
} from '../services/booking';

interface BookingFormProps {
  initialItem?: string;
  initialModeId?: string;
}

export function BookingForm({ initialItem, initialModeId }: BookingFormProps) {
  const config = useSiteConfig();
  const { lang, t } = useLanguage();
  const uid = useId();
  const confirmRef = useRef<HTMLDivElement>(null);

  const selectableItems = useMemo(() => {
    const items: string[] = [];
    for (const cat of config.catalogCategories) {
      for (const item of cat.items) items.push(item.name);
    }
    for (const tier of config.pricingTiers) {
      items.push(`${tier.name} (₹${tier.priceInr.toLocaleString('en-IN')})`);
    }
    if (!items.includes(config.bookingOptions.defaultServicePlaceholder)) {
      items.push(config.bookingOptions.defaultServicePlaceholder);
    }
    return items;
  }, [config]);

  const defaultMode = initialModeId || config.bookingOptions.visitModes[0].id;
  const siteLangName = LANGUAGE_OPTIONS.find((o) => o.code === lang)?.bookingName ?? 'English';

  const [modeId, setModeId] = useState(defaultMode);
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [manualLang, setManualLang] = useState<'English' | 'Hindi' | 'Bengali' | null>(null);
  const preferredLanguage = manualLang ?? siteLangName;
  const [selectedItem, setSelectedItem] = useState(
    initialItem && selectableItems.includes(initialItem) ? initialItem : selectableItems[0],
  );
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate());
  const availableWindows = useMemo(
    () => config.bookingOptions.timeWindows.filter((w) => w.modes.includes(modeId)),
    [config.bookingOptions.timeWindows, modeId],
  );
  const [timeWindow, setTimeWindow] = useState(availableWindows[0]?.label ?? '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof BookingRequest, string>>>({});
  const [submission, setSubmission] = useState<BookingSubmissionResult | null>(null);

  function handleModeChange(nextId: string) {
    setModeId(nextId);
    const nextWindows = config.bookingOptions.timeWindows.filter((w) => w.modes.includes(nextId));
    if (!nextWindows.some((w) => w.label === timeWindow)) {
      setTimeWindow(nextWindows[0]?.label ?? '');
    }
    setSubmission(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof BookingRequest, string>> = {};
    if (customerName.trim().length < 2) nextErrors.customerName = t.booking.errName;
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) nextErrors.mobileNumber = t.booking.errMobile;
    if (!preferredDate) nextErrors.preferredDate = t.booking.errDateMissing;
    else if (preferredDate < getTodayIsoDate()) nextErrors.preferredDate = t.booking.errDatePast;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmission(null);
      return;
    }

    const modeObj = config.bookingOptions.visitModes.find((m) => m.id === modeId);
    const provider = getBookingProvider(config.bookingOptions.provider);
    const res = await provider.submit(
      {
        customerName,
        mobileNumber,
        visitModeId: modeId,
        visitModeLabel: modeObj?.label ?? modeId,
        preferredLanguage,
        selectedItem,
        preferredDate,
        timeWindow,
        notes,
      },
      config,
    );

    setErrors({});
    setSubmission(res);
    requestAnimationFrame(() => {
      confirmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {config.bookingOptions.visitModes.map((mode) => {
          const active = mode.id === modeId;
          return (
            <button
              key={mode.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleModeChange(mode.id)}
              className={`themed-input cursor-pointer border px-4 py-3 text-left transition-colors ${
                active
                  ? 'border-accent bg-accent-soft text-ink'
                  : 'border-hairline bg-canvas text-body hover:border-hairline-strong'
              }`}
            >
              <p className="text-sm font-semibold text-ink">{mode.label}</p>
              <p className="font-mono-data text-[11px] text-muted">{mode.sublabel}</p>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-medium text-ink">
            {t.booking.nameLabel} <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            placeholder={t.booking.namePlaceholder}
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              setErrors((p) => ({ ...p, customerName: undefined }));
              setSubmission(null);
            }}
            className="themed-input min-h-[44px] w-full border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs font-medium text-red-500">{errors.customerName}</p>
          )}
        </div>
        <div className="min-w-0">
          <label htmlFor={`${uid}-mobile`} className="mb-1.5 block text-sm font-medium text-ink">
            {t.booking.mobileLabel} <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-mobile`}
            type="tel"
            inputMode="tel"
            placeholder="+91 XXXXX XXXXX"
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              setErrors((p) => ({ ...p, mobileNumber: undefined }));
              setSubmission(null);
            }}
            className="themed-input min-h-[44px] w-full border border-hairline bg-canvas px-3.5 py-2.5 font-mono-data text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs font-medium text-red-500">{errors.mobileNumber}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-lang`} className="mb-1.5 block text-sm font-medium text-ink">
            {t.booking.languageLabel}
          </label>
          <select
            id={`${uid}-lang`}
            value={preferredLanguage}
            onChange={(e) => {
              setManualLang(e.target.value as 'English' | 'Hindi' | 'Bengali');
              setSubmission(null);
            }}
            className="themed-input min-h-[44px] w-full border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
          >
            {config.identity.languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-item`} className="mb-1.5 block text-sm font-medium text-ink">
            {t.booking.itemLabel}
          </label>
          <select
            id={`${uid}-item`}
            value={selectedItem}
            onChange={(e) => {
              setSelectedItem(e.target.value);
              setSubmission(null);
            }}
            className="themed-input min-h-[44px] w-full border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
          >
            {selectableItems.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-medium text-ink">
            {t.booking.dateLabel} <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-date`}
            type="date"
            min={getTodayIsoDate()}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              setErrors((p) => ({ ...p, preferredDate: undefined }));
              setSubmission(null);
            }}
            className="themed-input min-h-[44px] w-full border border-hairline bg-canvas px-3.5 py-2.5 font-mono-data text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs font-medium text-red-500">{errors.preferredDate}</p>
          )}
        </div>
        <div className="min-w-0">
          <label htmlFor={`${uid}-window`} className="mb-1.5 block text-sm font-medium text-ink">
            {t.booking.timeWindowLabel}
          </label>
          <select
            id={`${uid}-window`}
            value={timeWindow}
            onChange={(e) => {
              setTimeWindow(e.target.value);
              setSubmission(null);
            }}
            className="themed-input min-h-[44px] w-full border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
          >
            {availableWindows.map((w) => (
              <option key={w.id} value={w.label}>
                {w.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor={`${uid}-notes`} className="mb-1.5 block text-sm font-medium text-ink">
          {t.booking.notesLabel}{' '}
          <span className="text-xs font-normal text-muted">{t.booking.optional}</span>
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={2}
          placeholder={config.bookingOptions.notesPlaceholder}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            setSubmission(null);
          }}
          className="themed-input w-full resize-none border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink focus:border-accent focus:bg-surface sm:text-sm"
        />
      </div>

      {!submission ? (
        <div className="rounded-2xl border border-hairline bg-tint p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span className="font-mono-data uppercase tracking-[0.06em]">
              {t.booking.summaryTitle}
            </span>
            <span className="font-mono-data text-ink">
              {selectedItem} · {formatReadableDate(preferredDate)}
            </span>
          </div>
          <button
            type="submit"
            className="themed-btn mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {config.bookingOptions.submitLabel}
          </button>
          <p className="mt-2 text-center text-[11px] text-muted">{t.booking.noPaymentNotice}</p>
        </div>
      ) : (
        <div
          ref={confirmRef}
          role="status"
          className="rounded-2xl border border-accent/35 bg-accent-soft p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-display text-lg font-semibold text-ink">{t.booking.readyTitle}</p>
              <p className="text-sm text-body">{t.booking.readyBody}</p>
            </div>
          </div>
          <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl border border-hairline bg-surface p-3 font-mono-data text-[11px] text-body">
            {submission.formattedMessage}
          </pre>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            {submission.actionUrl && (
              <a
                href={submission.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="themed-btn inline-flex flex-1 items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.booking.sendWhatsApp}
              </a>
            )}
            <button
              type="button"
              onClick={() => setSubmission(null)}
              className="themed-btn inline-flex cursor-pointer items-center justify-center gap-1.5 border border-hairline-strong bg-surface px-4 py-3 text-sm font-medium text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t.booking.edit}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
