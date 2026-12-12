import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { BusinessInfo, CartItem, OrderDraft } from '../types/restaurant';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateCartSubtotal,
  formatCurrency,
  validateOrderDraft,
} from '../utils/orderUtils';
import { FoodImage } from './FoodImage';

interface CartDrawerProps {
  isOpen: boolean;
  business: BusinessInfo;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, nextQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

export function CartDrawer({
  isOpen,
  business,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [draft, setDraft] = useState<OrderDraft>({
    customerName: '',
    customerPhone: '',
    fulfillment: 'pickup',
    deliveryAddress: '',
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<'customerName' | 'deliveryAddress' | 'cart', string>>
  >({});
  const [generatedEnquiry, setGeneratedEnquiry] = useState<{
    message: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setGeneratedEnquiry(null);
  }, [items, draft]);

  if (!isOpen) return null;

  const subtotal = calculateCartSubtotal(items);

  const handlePrepareWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateOrderDraft(draft, items);
    setErrors(validation.errors);
    if (!validation.isValid) {
      return;
    }

    const message = buildWhatsAppOrderMessage(
      business.name,
      items,
      draft,
      business.currencySymbol,
    );
    const url = buildWhatsAppOrderUrl(business.whatsappNumber, message);
    setGeneratedEnquiry({ message, url });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#171717]/60 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
        className="relative z-10 w-full max-w-md bg-[#FFF8EF] text-[#171717] h-full flex flex-col shadow-2xl border-l border-[#171717]/15"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FFFFFF] border-b border-[#171717]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D94A38]" aria-hidden="true" />
            <h2 id="order-drawer-title" className="font-display text-xl font-semibold">
              Your Order Summary
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#525252] hover:text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F4EDE2] flex items-center justify-center text-[#D94A38]">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold">Your order list is empty</h3>
                <p className="text-sm text-[#525252]">
                  Add freshly cooked dishes from our menu to prepare your WhatsApp order enquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMenu();
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Item list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#6B6661]">
                    Selected Dishes ({items.reduce((s, e) => s + e.quantity, 0)})
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-[#C23B2A] hover:underline cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>

                <ul className="space-y-3">
                  {items.map(({ item, quantity }) => (
                    <li
                      key={item.id}
                      className="flex gap-3 bg-[#FFFFFF] p-3 rounded-xl border border-[#171717]/10"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#F4EDE2]">
                        <FoodImage
                          src={item.imageUrl}
                          alt={item.name}
                          focusClass={item.imageFocusClass || 'object-center'}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#171717] leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#737373] hover:text-[#C23B2A] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#171717]/15 rounded-md bg-[#FFF8EF]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#171717]/5 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#171717]/5 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#171717] tabular-nums">
                            {formatCurrency(item.price * quantity, business.currencySymbol)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Totals Breakdown */}
              <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[#171717]/10 space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#525252]">
                  <span>Estimated Subtotal</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(subtotal, business.currencySymbol)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#525252]">
                  <span>Fulfillment</span>
                  <span className="font-medium">
                    {draft.fulfillment === 'delivery' ? 'Local Delivery' : 'Self Pickup'}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#171717]/10 flex items-center justify-between text-base font-bold text-[#171717]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">
                    {formatCurrency(subtotal, business.currencySymbol)}
                  </span>
                </div>
              </div>

              {/* Customer Details Form */}
              <form id="whatsapp-order-form" onSubmit={handlePrepareWhatsAppOrder} className="space-y-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-[#6B6661] mb-2">
                    Order Preference
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#FFFFFF] rounded-lg border border-[#171717]/15">
                    <button
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, fulfillment: 'pickup' }))}
                      className={`py-2 px-3 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                        draft.fulfillment === 'pickup'
                          ? 'bg-[#171717] text-[#FFFFFF]'
                          : 'text-[#525252] hover:text-[#171717]'
                      }`}
                    >
                      Self Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, fulfillment: 'delivery' }))}
                      className={`py-2 px-3 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                        draft.fulfillment === 'delivery'
                          ? 'bg-[#171717] text-[#FFFFFF]'
                          : 'text-[#525252] hover:text-[#171717]'
                      }`}
                    >
                      Delivery
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="order-customer-name" className="block text-sm font-medium mb-1">
                    Your Name <span className="text-[#C23B2A]">*</span>
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    value={draft.customerName}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, customerName: e.target.value }));
                      if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }}
                    placeholder="e.g. Jordan Lee"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-[#C23B2A]">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-customer-phone" className="block text-sm font-medium mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="order-customer-phone"
                    type="tel"
                    value={draft.customerPhone}
                    onChange={(e) => setDraft((prev) => ({ ...prev, customerPhone: e.target.value }))}
                    placeholder="e.g. (555) 123-4567"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                  />
                </div>

                {draft.fulfillment === 'delivery' && (
                  <div>
                    <label
                      htmlFor="order-delivery-address"
                      className="block text-sm font-medium mb-1"
                    >
                      Delivery Address <span className="text-[#C23B2A]">*</span>
                    </label>
                    <input
                      id="order-delivery-address"
                      type="text"
                      value={draft.deliveryAddress}
                      onChange={(e) => {
                        setDraft((prev) => ({ ...prev, deliveryAddress: e.target.value }));
                        if (errors.deliveryAddress)
                          setErrors((prev) => ({ ...prev, deliveryAddress: undefined }));
                      }}
                      placeholder="Street address, apartment or suite"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                    />
                    {errors.deliveryAddress && (
                      <p className="mt-1 text-xs text-[#C23B2A]">{errors.deliveryAddress}</p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-sm font-medium mb-1">
                    Spice Level / Kitchen Notes
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={draft.notes}
                    onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Allergies, extra sauce, or preferred pickup time"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Generate WhatsApp Order Enquiry</span>
                </button>
              </form>

              {/* Honest WhatsApp Enquiry Result */}
              {generatedEnquiry && (
                <div
                  role="status"
                  className="bg-[#FFFFFF] border border-[#171717]/20 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs text-[#525252] leading-relaxed">
                      <p className="font-semibold text-[#171717] text-sm mb-1">
                        WhatsApp Enquiry Ready
                      </p>
                      <p>
                        Submitting this sends an order enquiry on WhatsApp. Your order is not
                        confirmed or paid until our kitchen replies.
                      </p>
                    </div>
                  </div>

                  <pre className="p-3 rounded-lg bg-[#FFF8EF] border border-[#171717]/10 text-xs text-[#171717] whitespace-pre-wrap font-sans leading-relaxed">
                    {generatedEnquiry.message}
                  </pre>

                  <a
                    href={generatedEnquiry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#171717] hover:bg-[#2E2E2E] text-[#FFFFFF] text-sm font-semibold transition-colors"
                  >
                    <span>Open WhatsApp to Send</span>
                    <ExternalLink className="w-4 h-4 text-[#F4B942]" aria-hidden="true" />
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
