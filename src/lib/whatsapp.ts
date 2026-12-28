/**
 * Builds a properly encoded WhatsApp click-to-chat URL (`https://wa.me/`).
 *
 * Strips any non-digit formatting from the phone number and URL-encodes the
 * prefilled message when provided.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const sanitizedPhone = phone.replace(/\D/g, "");
  const trimmedMessage = message.trim();

  if (!trimmedMessage) {
    return `https://wa.me/${sanitizedPhone}`;
  }

  const encodedMessage = encodeURIComponent(trimmedMessage);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}
