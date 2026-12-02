export const LABUK_WHATSAPP_NUMBER = '2348060551016';

/**
 * Builds a wa.me URL for a plain-text WhatsApp message.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${LABUK_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats the customer's cart items and optional contact details into a pre-filled WhatsApp order URL.
 * @param {Array} cart
 * @param {number} totalNGN
 * @param {(val: number) => string} formatPrice
 * @param {Object} [customer]
 * @returns {string}
 */
export function buildCartOrderWhatsAppUrl(cart = [], totalNGN = 0, formatPrice = (v) => `₦${Number(v || 0).toLocaleString('en-NG')}`, customer = null) {
  if (!cart || cart.length === 0) {
    return buildWhatsAppUrl(
      "Hello Labuk Agro Ltd, I would like to place an order. Please assist me with product availability and payment details."
    );
  }

  const lines = [
    'Hello Labuk Agro Ltd, I would like to place an order via WhatsApp:',
    ''
  ];

  cart.forEach((item, index) => {
    const lineTotal = (item.variant?.priceNGN || 0) * (item.quantity || 1);
    lines.push(
      `${index + 1}. ${item.product?.name} (${item.variant?.size}) x ${item.quantity} — ${formatPrice(lineTotal)}`
    );
  });

  lines.push('');
  lines.push(`Total Amount: ${formatPrice(totalNGN)}`);
  lines.push('Collection: Customer Self-Arranged Pick-Up (TIC, Ado-Ekiti)');

  if (customer && (customer.fullName || customer.phone || customer.city)) {
    lines.push('');
    if (customer.fullName) lines.push(`Name: ${customer.fullName}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.email) lines.push(`Email: ${customer.email}`);
    if (customer.city || customer.state) {
      lines.push(`Location: ${[customer.city, customer.state].filter(Boolean).join(', ')}`);
    }
    if (customer.notes) lines.push(`Courier Notes: ${customer.notes}`);
  }

  lines.push('');
  lines.push('Please share payment details to confirm this order.');

  return buildWhatsAppUrl(lines.join('\n'));
}
