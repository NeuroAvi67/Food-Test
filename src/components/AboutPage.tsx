import { useEffect, useState } from 'react';
import { ArrowRight, Flame, Leaf, ShieldCheck, X } from 'lucide-react';
import type { PageRoute, RestaurantConfig } from '../types/restaurant';
import {
  BEVERAGE_DESSERT_IMAGE,
  BIRYANI_IMAGE,
  BURGER_IMAGE,
  HERO_FOOD_IMAGE,
  PIZZA_IMAGE,
  SANDWICH_IMAGE,
} from '../data/restaurantConfig';
import { FoodImage } from './FoodImage';

interface AboutPageProps {
  config: RestaurantConfig;
  onNavigate: (route: PageRoute) => void;
}

const GALLERY_IMAGES = [
  {
    src: HERO_FOOD_IMAGE,
    caption: 'Signature sharing table with wood-fired pizza, burger, and saffron biryani',
  },
  {
    src: PIZZA_IMAGE,
    caption: '48-hour fermented sourdough crusts baked in our high-heat hearth oven',
  },
  {
    src: BIRYANI_IMAGE,
    caption: 'Traditional copper handi biryani sealed with saffron and fresh herbs',
  },
  {
    src: BURGER_IMAGE,
    caption: 'Double seared smash burgers served hot with seasoned fries',
  },
  {
    src: SANDWICH_IMAGE,
    caption: 'Toasted sourdough club sandwiches layered to order',
  },
  {
    src: BEVERAGE_DESSERT_IMAGE,
    caption: 'House mango lassi coolers and warm dark chocolate molten cake',
  },
];

export function AboutPage({ config, onNavigate }: AboutPageProps) {
  const { business } = config;
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null,
  );

  useEffect(() => {
    if (!lightboxImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxImage]);

  return (
    <div>
      {/* Story Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-b border-[#171717]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A]">
              About {business.name}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#171717] leading-[1.1] text-balance">
              Honest Cooking, Warm Hospitality, Every Single Day.
            </h1>
            <p className="text-base text-[#525252] leading-relaxed">
              {business.name} was built around a simple kitchen promise: cook every dish fresh when
              it is ordered, respect classic flavour traditions, and welcome every neighbourhood
              guest like family.
            </p>
            <p className="text-base text-[#525252] leading-relaxed">
              From hand-stretched sourdough pizzas and seared brioche burgers to slow-steamed
              saffron biryani and cooling house beverages, our kitchen brings comforting favourites
              together under one roof in {business.locationLabel}.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#171717]/15 hover:border-[#171717]/40 text-[#171717] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Visit &amp; Hours</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#171717]/10 bg-[#F4EDE2]">
              <FoodImage
                src={BIRYANI_IMAGE}
                alt={`Freshly prepared saffron biryani and garlic naan at ${business.name}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Food Preparation Philosophy */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
              Our Kitchen Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717]">
              Why Guests Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#FFF8EF] border border-[#171717]/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#171717] text-[#F4B942] flex items-center justify-center">
                <Leaf className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#171717]">
                Fresh Daily Prep
              </h3>
              <p className="text-sm text-[#525252] leading-relaxed">
                Vegetables are sliced each morning, sauces are whisked in-house, and dough is
                fermented slowly so every bite tastes vibrant and balanced.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FFF8EF] border border-[#171717]/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#171717] text-[#F4B942] flex items-center justify-center">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#171717]">
                Cooked To Order
              </h3>
              <p className="text-sm text-[#525252] leading-relaxed">
                Burgers are seared on the flat-top when your ticket arrives, pizzas bake crisp in a
                blistering hearth, and biryani stays sealed until service.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FFF8EF] border border-[#171717]/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#171717] text-[#F4B942] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#171717]">
                Clean &amp; Consistent Care
              </h3>
              <p className="text-sm text-[#525252] leading-relaxed">
                Careful packaging keeps hot dishes hot and cold drinks chilled for pickup and local
                delivery, with transparent communication via phone and WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
            Kitchen Gallery
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] mb-2">
            From Our Kitchen Table
          </h2>
          <p className="text-sm text-[#525252]">
            Select any photograph to inspect a larger view. Illustrative photography shown until
            replaced with your kitchen&apos;s own photographs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_IMAGES.map((photo) => (
            <button
              key={photo.caption}
              type="button"
              onClick={() => setLightboxImage(photo)}
              aria-label={`View larger photo: ${photo.caption}`}
              className="group text-left rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#171717]/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A38]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EDE2]">
                <FoodImage
                  src={photo.src}
                  alt={photo.caption}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="p-3.5 text-xs text-[#525252] leading-snug">{photo.caption}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          className="fixed inset-0 z-50 bg-[#171717]/85 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#171717] rounded-2xl overflow-hidden border border-[#FFFFFF]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#171717]/80 text-[#FFFFFF] hover:bg-[#171717] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="aspect-[16/10] w-full bg-[#171717]">
              <FoodImage src={lightboxImage.src} alt={lightboxImage.caption} />
            </div>
            <p className="p-4 text-sm text-[#FFF8EF]">{lightboxImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
