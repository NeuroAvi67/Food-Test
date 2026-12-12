import type {
  CartItem,
  ContactFormValues,
  MenuItem,
  OrderDraft,
  ValidationResult,
} from '../types/restaurant';

export function formatCurrency(amount: number, symbol = '$'): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return `${symbol}${safe.toFixed(2)}`;
}

export function calculateCartCount(items: CartItem[]): number {
  return items.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
}

export function calculateCartSubtotal(items: CartItem[]): number {
  const total = items.reduce(
    (sum, entry) => sum + entry.item.price * Math.max(0, entry.quantity),
    0,
  );
  return Math.round(total * 100) / 100;
}

export function addCartItem(items: CartItem[], menuItem: MenuItem): CartItem[] {
  const existingIndex = items.findIndex((entry) => entry.item.id === menuItem.id);
  if (existingIndex === -1) {
    return [...items, { item: menuItem, quantity: 1 }];
  }
  return items.map((entry, idx) =>
    idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry,
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  itemId: string,
  nextQuantity: number,
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter((entry) => entry.item.id !== itemId);
  }
  return items.map((entry) =>
    entry.item.id === itemId ? { ...entry, quantity: nextQuantity } : entry,
  );
}

export function removeCartItem(items: CartItem[], itemId: string): CartItem[] {
  return items.filter((entry) => entry.item.id !== itemId);
}

export function filterMenuItems(
  items: MenuItem[],
  categoryId: string,
  searchQuery: string,
): MenuItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory =
      categoryId === 'all'
        ? true
        : categoryId === 'best-sellers'
          ? item.isBestSeller
          : item.category === categoryId;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function sanitizeWhatsAppDigits(rawPhone: string): string {
  return rawPhone.replace(/[^\d]/g, '');
}

export function buildWhatsAppOrderMessage(
  businessName: string,
  items: CartItem[],
  draft: OrderDraft,
  currencySymbol = '$',
): string {
  const subtotal = calculateCartSubtotal(items);
  const lines: string[] = [
    `Hello ${businessName}, I would like to submit a food order enquiry:`,
    '',
    '*Order Summary*',
  ];

  for (const entry of items) {
    const lineTotal = formatCurrency(entry.item.price * entry.quantity, currencySymbol);
    lines.push(`- ${entry.quantity}x ${entry.item.name} (${lineTotal})`);
  }

  lines.push('');
  lines.push(`*Estimated Total:* ${formatCurrency(subtotal, currencySymbol)}`);
  lines.push(`*Customer Name:* ${draft.customerName.trim()}`);

  if (draft.customerPhone.trim()) {
    lines.push(`*Phone:* ${draft.customerPhone.trim()}`);
  }

  lines.push(
    `*Preference:* ${draft.fulfillment === 'delivery' ? 'Local Delivery' : 'Self Pickup'}`,
  );

  if (draft.fulfillment === 'delivery' && draft.deliveryAddress.trim()) {
    lines.push(`*Delivery Address:* ${draft.deliveryAddress.trim()}`);
  }

  if (draft.notes.trim()) {
    lines.push(`*Notes:* ${draft.notes.trim()}`);
  }

  lines.push('');
  lines.push('Please let me know if this order is available and confirm the preparation time.');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  whatsappNumber: string,
  message: string,
): string {
  const digits = sanitizeWhatsAppDigits(whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function validateOrderDraft(
  draft: OrderDraft,
  items: CartItem[],
): ValidationResult<'customerName' | 'deliveryAddress' | 'cart'> {
  const errors: Partial<Record<'customerName' | 'deliveryAddress' | 'cart', string>> = {};

  if (items.length === 0) {
    errors.cart = 'Please add at least one item to your order before sending an enquiry.';
  }

  if (draft.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name so the kitchen knows who is ordering.';
  }

  if (draft.fulfillment === 'delivery' && draft.deliveryAddress.trim().length < 6) {
    errors.deliveryAddress = 'Please enter a complete street address for local delivery.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(
  values: ContactFormValues,
): ValidationResult<'name' | 'email' | 'phone' | 'message'> {
  const errors: Partial<Record<'name' | 'email' | 'phone' | 'message', string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/[^\d]/g, '');
  if (values.phone.trim() && digits.length < 7) {
    errors.phone = 'Please enter a valid phone number or leave it blank.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
