import type { BusinessConfig } from '../config/schema';

export type BookingProviderId = 'whatsapp' | 'razorpay-api';

export interface BookingRequest {
  customerName: string;
  mobileNumber: string;
  visitModeId: string;
  visitModeLabel: string;
  preferredLanguage: 'English' | 'Hindi' | 'Bengali';
  selectedItem: string;
  preferredDate: string;
  timeWindow: string;
  notes?: string;
}

export interface BookingSubmissionResult {
  provider: BookingProviderId;
  formattedMessage: string;
  actionUrl?: string;
  razorpayOrderId?: string;
}

export interface BookingProvider {
  id: BookingProviderId;
  submit(request: BookingRequest, config: BusinessConfig): Promise<BookingSubmissionResult>;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().split('T')[0];
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatWhatsAppBookingMessage(
  request: BookingRequest,
  config: BusinessConfig,
): string {
  const lines = [
    `Hello ${config.identity.name},`,
    '',
    'I would like to make a booking request:',
    `• Name: ${request.customerName.trim()}`,
    `• Mobile: ${request.mobileNumber.trim()}`,
    `• Type: ${request.visitModeLabel}`,
    `• Preferred Language: ${request.preferredLanguage}`,
    `• Service / Plan: ${request.selectedItem}`,
    `• Date: ${formatReadableDate(request.preferredDate)}`,
    `• Time Window: ${request.timeWindow}`,
  ];

  if (request.notes && request.notes.trim()) {
    lines.push(`• Notes: ${request.notes.trim()}`);
  }

  lines.push('', 'Please confirm availability. Thank you.');
  return lines.join('\n');
}

/**
 * V1 Active Provider — zero-backend WhatsApp handoff.
 */
export const whatsAppBookingProvider: BookingProvider = {
  id: 'whatsapp',
  async submit(request, config) {
    const formattedMessage = formatWhatsAppBookingMessage(request, config);
    const actionUrl = `https://wa.me/${config.contact.whatsappDigits}?text=${encodeURIComponent(
      formattedMessage,
    )}`;
    return {
      provider: 'whatsapp',
      formattedMessage,
      actionUrl,
    };
  },
};

/**
 * V2 Typed Stub — Multi-tenant Razorpay Orders / Route backend adapter.
 * No API secrets belong in client code. Implement a server endpoint
 * (e.g. Supabase Edge Function or Next.js API Route) that reads per-tenant
 * Razorpay keys or connected Route account ID (`razorpayTenantId`).
 */
export interface RazorpayOrderCreatePayload {
  tenantId: string;
  amountInPaise: number;
  currency: 'INR';
  receiptId: string;
  booking: BookingRequest;
}

export const razorpayApiBookingProvider: BookingProvider = {
  id: 'razorpay-api',
  async submit(_request, _config) {
    throw new Error(
      'razorpay-api provider is a V2 integration stub. Enable a backend Orders + Webhook endpoint before switching bookingOptions.provider to "razorpay-api".',
    );
  },
};

export function getBookingProvider(providerId: BookingProviderId): BookingProvider {
  if (providerId === 'razorpay-api') {
    return razorpayApiBookingProvider;
  }
  return whatsAppBookingProvider;
}
