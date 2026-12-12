import { Minus, Plus } from 'lucide-react';
import type { MenuItem } from '../types/restaurant';
import { formatCurrency } from '../utils/orderUtils';
import { FoodImage } from './FoodImage';

interface FoodCardProps {
  item: MenuItem;
  categoryLabel: string;
  currencySymbol: string;
  quantityInCart: number;
  onAdd: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, nextQuantity: number) => void;
}

export function FoodCard({
  item,
  categoryLabel,
  currencySymbol,
  quantityInCart,
  onAdd,
  onUpdateQuantity,
}: FoodCardProps) {
  return (
    <article className="group flex flex-col bg-[#FFFFFF] rounded-xl border border-[#171717]/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EFE6]">
        <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]">
          <FoodImage
            src={item.imageUrl}
            alt={item.name}
            focusClass={item.imageFocusClass || 'object-center'}
          />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-[#6B6661] mb-2">
          <span>{categoryLabel}</span>
          {item.isBestSeller && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#C23B2A]">Best Seller</span>
            </>
          )}
          {item.prepTime && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.prepTime}</span>
            </>
          )}
        </div>

        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-lg font-semibold text-[#171717] leading-snug">
            {item.name}
          </h3>
          <span className="text-base font-bold text-[#171717] tabular-nums shrink-0">
            {formatCurrency(item.price, currencySymbol)}
          </span>
        </div>

        <p className="text-sm text-[#525252] leading-relaxed mb-5 flex-1">
          {item.description}
        </p>

        <div className="pt-3 border-t border-[#171717]/8 flex items-center justify-between gap-3">
          {quantityInCart === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(item)}
              aria-label={`Add ${item.name} to order`}
              className="w-full min-h-[42px] px-4 py-2 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              Add to Order
            </button>
          ) : (
            <div className="w-full flex items-center justify-between gap-2 bg-[#FFF8EF] border border-[#171717]/15 rounded-lg p-1">
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, quantityInCart - 1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="w-10 h-9 inline-flex items-center justify-center rounded-md bg-[#FFFFFF] border border-[#171717]/10 text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-sm font-semibold text-[#171717] tabular-nums">
                {quantityInCart} in order
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, quantityInCart + 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="w-10 h-9 inline-flex items-center justify-center rounded-md bg-[#171717] text-[#FFFFFF] hover:bg-[#2E2E2E] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
