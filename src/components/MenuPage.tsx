import { Search, X } from 'lucide-react';
import type { CartItem, MenuItem, PageRoute, RestaurantConfig } from '../types/restaurant';
import { filterMenuItems } from '../utils/orderUtils';
import { FoodCard } from './FoodCard';

interface MenuPageProps {
  config: RestaurantConfig;
  cart: CartItem[];
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (categoryId: string) => void;
  onSearchChange: (query: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onUpdateCartQuantity: (itemId: string, nextQuantity: number) => void;
  onNavigate: (route: PageRoute) => void;
}

export function MenuPage({
  config,
  cart,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onAddToCart,
  onUpdateCartQuantity,
  onNavigate,
}: MenuPageProps) {
  const { business, categories, menuItems } = config;
  const filteredItems = filterMenuItems(menuItems, selectedCategory, searchQuery);

  const getQtyInCart = (id: string) =>
    cart.find((entry) => entry.item.id === id)?.quantity ?? 0;

  const getCategoryLabel = (catId: string) =>
    categories.find((c) => c.id === catId)?.label ?? catId;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
            Prepared Fresh To Order
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#171717] mb-3">
            Our Food Menu
          </h1>
          <p className="text-base text-[#525252]">
            Filter by kitchen station or search by dish name, spice, or ingredient. Add items to
            build your WhatsApp order enquiry.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full lg:w-80">
          <label htmlFor="menu-search-input" className="sr-only">
            Search food menu
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B6661] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="menu-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search burgers, pizza, biryani..."
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#171717]/15 text-sm text-[#171717] placeholder:text-[#737373] focus:outline-none focus:border-[#D94A38]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear menu search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B6661] hover:text-[#171717] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex items-center gap-2 overflow-x-auto py-5 border-b border-[#171717]/10"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#171717] text-[#FFFFFF]'
              : 'bg-[#FFFFFF] border border-[#171717]/12 text-[#404040] hover:border-[#171717]/40'
          }`}
        >
          All Dishes
        </button>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#D94A38] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border border-[#171717]/12 text-[#404040] hover:border-[#171717]/40'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="py-5 flex items-center justify-between text-xs text-[#6B6661]">
        <span className="tabular-nums">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
        </span>
        {(selectedCategory !== 'all' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
            }}
            className="font-semibold text-[#C23B2A] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Menu Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#171717]/10 rounded-2xl p-12 text-center space-y-3 my-4">
          <h2 className="font-display text-2xl font-semibold text-[#171717]">
            No matching dishes found
          </h2>
          <p className="text-sm text-[#525252] max-w-md mx-auto">
            Try clearing your search term or switching back to all kitchen categories.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
            }}
            className="mt-2 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#171717] text-[#FFFFFF] text-sm font-semibold hover:bg-[#2E2E2E] transition-colors cursor-pointer"
          >
            Show All Dishes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              categoryLabel={getCategoryLabel(item.category)}
              currencySymbol={business.currencySymbol}
              quantityInCart={getQtyInCart(item.id)}
              onAdd={onAddToCart}
              onUpdateQuantity={onUpdateCartQuantity}
            />
          ))}
        </div>
      )}

      {/* Honest Demonstration / Customization Note */}
      {business.isDemoContent && (
        <div className="mt-12 p-5 rounded-xl bg-[#FFFFFF] border border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#525252]">
          <p>
            Sample demonstration dishes, prices, and illustrative photography are shown here.
            Restaurant owners can update every item, price, and photo anytime.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('owner')}
            className="px-4 py-2 rounded-lg border border-[#171717]/20 text-[#171717] font-semibold hover:bg-[#171717]/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Customize Menu
          </button>
        </div>
      )}
    </div>
  );
}
