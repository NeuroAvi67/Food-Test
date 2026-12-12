import { ArrowRight, Clock, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import type {
  CartItem,
  MenuItem,
  PageRoute,
  RestaurantConfig,
  SpecialOffer,
} from '../types/restaurant';
import { formatCurrency, sanitizeWhatsAppDigits } from '../utils/orderUtils';
import { HERO_FOOD_IMAGE } from '../data/restaurantConfig';
import { FoodCard } from './FoodCard';
import { FoodImage } from './FoodImage';

interface HomePageProps {
  config: RestaurantConfig;
  cart: CartItem[];
  onNavigate: (route: PageRoute, categoryId?: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onUpdateCartQuantity: (itemId: string, nextQuantity: number) => void;
  onAddOfferToCart: (offer: SpecialOffer) => void;
}

export function HomePage({
  config,
  cart,
  onNavigate,
  onAddToCart,
  onUpdateCartQuantity,
  onAddOfferToCart,
}: HomePageProps) {
  const { business, categories, menuItems, specialOffers, testimonials } = config;
  const featuredItems = menuItems.filter((item) => item.isBestSeller).slice(0, 6);
  const browseCategories = categories.filter((c) => c.id !== 'best-sellers');

  const whatsappDirectUrl = `https://wa.me/${sanitizeWhatsAppDigits(
    business.whatsappNumber,
  )}?text=${encodeURIComponent(
    `Hello ${business.name}, I would like to place a food order enquiry.`,
  )}`;

  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    business.fullAddress,
  )}`;

  const getQtyInCart = (id: string) =>
    cart.find((entry) => entry.item.id === id)?.quantity ?? 0;

  const getCategoryLabel = (catId: string) =>
    categories.find((c) => c.id === catId)?.label ?? catId;

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-[#171717] text-[#FFF8EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#F4B942] tracking-wide">
                {business.locationLabel} · {business.tagline}
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF] text-balance">
                {business.heroHeadline}
              </h1>

              <p className="text-sm sm:text-lg text-[#D6D3CE] leading-relaxed max-w-xl">
                {business.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm sm:text-base font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/18 border border-[#FFFFFF]/20 text-[#FFFFFF] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4B942]" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#FFFFFF]/12 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#D6D3CE]">
                <div>
                  <span className="block text-[#A8A29E]">Open Today</span>
                  <span className="font-semibold text-[#FFFFFF] tabular-nums">
                    {business.openingHours[0]?.hours ?? '11:00 AM – 10:30 PM'}
                  </span>
                </div>
                <div>
                  <span className="block text-[#A8A29E]">Call Kitchen</span>
                  <a
                    href={business.phoneHref}
                    className="font-semibold text-[#FFFFFF] tabular-nums hover:text-[#F4B942] transition-colors"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[#A8A29E]">Fulfillment</span>
                  <span className="font-semibold text-[#FFFFFF]">Dine-in · Pickup · Delivery</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#FFFFFF]/12 bg-[#262626]">
                <FoodImage
                  src={HERO_FOOD_IMAGE}
                  alt={`${business.name} signature dining table with wood-fired pizza, double smash burger, saffron biryani, and crispy fries`}
                  priority
                  className="lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#171717]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
              Browse By Kitchen Station
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717]">
              Popular Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu', 'all')}
            className="text-sm font-semibold text-[#171717] hover:text-[#C23B2A] inline-flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View full menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {browseCategories.map((category) => {
            const count = menuItems.filter((item) => item.category === category.id).length;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onNavigate('menu', category.id)}
                className="text-left p-4 rounded-xl bg-[#FFFFFF] border border-[#171717]/10 hover:border-[#D94A38] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer group"
              >
                <span className="block font-display text-lg font-semibold text-[#171717] group-hover:text-[#C23B2A] transition-colors">
                  {category.label}
                </span>
                <span className="block text-xs text-[#6B6661] mt-1 tabular-nums">
                  {count} {count === 1 ? 'dish' : 'dishes'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#171717]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
              Fresh From The Pass
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717]">
              Featured Dishes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu', 'best-sellers')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#C23B2A] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>See all best sellers</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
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
      </section>

      {/* 4. Special Offers */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
              Combos &amp; Seasonal Value
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] mb-2">
              Special Offers
            </h2>
            <p className="text-base text-[#525252]">
              Chef-curated meal pairings designed for weekday lunches, weekend family tables, and
              evening cravings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {specialOffers.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col rounded-xl bg-[#FFF8EF] border border-[#171717]/12 overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EDE2]">
                  <FoodImage src={offer.imageUrl} alt={offer.title} />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs text-[#6B6661] mb-2">
                    <span className="font-semibold text-[#C23B2A]">{offer.badgeText}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{offer.validLabel}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#171717] mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed mb-5 flex-1">
                    {offer.subtitle}
                  </p>

                  <div className="pt-4 border-t border-[#171717]/10 flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-xl font-bold text-[#171717]">
                        {formatCurrency(offer.offerPrice, business.currencySymbol)}
                      </span>
                      {offer.originalPrice && offer.originalPrice > offer.offerPrice && (
                        <span className="text-sm text-[#737373] line-through">
                          {formatCurrency(offer.originalPrice, business.currencySymbol)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddOfferToCart(offer)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171717] hover:bg-[#2E2E2E] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" aria-hidden="true" />
                      <span>Add Combo</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials + Location & Hours */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
            Guest Notes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717]">
            Loved by Our Neighbourhood Guests
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-[#FFFFFF] border border-[#171717]/10"
            >
              <p className="text-sm sm:text-base text-[#292524] leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="pt-4 border-t border-[#171717]/8">
                <div className="font-semibold text-sm text-[#171717]">{t.authorName}</div>
                <div className="text-xs text-[#6B6661] mt-0.5">
                  {t.authorContext} · Ordered {t.orderedDish}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Location & Opening Hours Strip */}
        <div className="rounded-2xl bg-[#171717] text-[#FFF8EF] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFFFF]">
              Visit {business.name} Today
            </h2>
            <p className="text-sm sm:text-base text-[#D6D3CE] max-w-xl">
              Walk in for warm table service, call ahead for quick counter pickup, or send your
              order list directly via WhatsApp.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4B942] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#FFFFFF]">Address</div>
                  <div className="text-[#D6D3CE]">{business.fullAddress}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F4B942] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#FFFFFF]">Opening Hours</div>
                  {business.openingHours.map((slot) => (
                    <div key={slot.days} className="text-[#D6D3CE] tabular-nums">
                      {slot.days}: {slot.hours}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <a
              href={business.phoneHref}
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#FFF8EF] text-[#171717] text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D94A38]" aria-hidden="true" />
              <span>Call {business.phoneDisplay}</span>
            </a>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
