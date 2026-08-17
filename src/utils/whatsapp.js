import { business } from '../data/business';

/**
 * Creates a direct WhatsApp click-to-chat URL with an optional customized message
 * @param {string} customMessage - Optional message string
 * @returns {string} Fully formatted wa.me link
 */
export function getWhatsAppUrl(customMessage) {
  const number = business.phone.whatsappNumber;
  const message = customMessage || business.actions.primaryCta.message;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Direct phone call link helper
 * @returns {string} tel: link
 */
export function getPhoneCallUrl() {
  return `tel:${business.phone.raw}`;
}
