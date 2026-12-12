import { useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import type {
  MenuCategory,
  MenuItem,
  PageRoute,
  RestaurantConfig,
  SpecialOffer,
} from '../types/restaurant';
import {
  BEVERAGE_DESSERT_IMAGE,
  BIRYANI_IMAGE,
  BURGER_IMAGE,
  HERO_FOOD_IMAGE,
  PIZZA_IMAGE,
  SANDWICH_IMAGE,
} from '../data/restaurantConfig';
import { FoodImage } from './FoodImage';

interface OwnerStudioPageProps {
  config: RestaurantConfig;
  onUpdateConfig: (next: RestaurantConfig) => void;
  onResetDefaults: () => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'business' | 'menu' | 'categories' | 'offers';

const PRESET_PHOTOS = [
  { label: 'Burger & Fries', url: BURGER_IMAGE },
  { label: 'Wood-Fired Pizza', url: PIZZA_IMAGE },
  { label: 'Saffron Biryani', url: BIRYANI_IMAGE },
  { label: 'Club Sandwich', url: SANDWICH_IMAGE },
  { label: 'Beverage & Dessert', url: BEVERAGE_DESSERT_IMAGE },
  { label: 'Signature Table Spread', url: HERO_FOOD_IMAGE },
];

export function OwnerStudioPage({
  config,
  onUpdateConfig,
  onResetDefaults,
  onNavigate,
}: OwnerStudioPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('business');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const notifySaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${config.business.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-config.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    notifySaved('Exported restaurant configuration JSON.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as RestaurantConfig;
        if (parsed && parsed.business && Array.isArray(parsed.menuItems)) {
          onUpdateConfig(parsed);
          notifySaved('Imported restaurant configuration.');
        }
      } catch {
        notifySaved('Invalid JSON configuration file.');
      }
    };
    reader.readAsText(file);
  };

  const handlePhotoFileUpload = (itemId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      onUpdateConfig({
        ...config,
        menuItems: config.menuItems.map((m) =>
          m.id === itemId ? { ...m, imageUrl: dataUrl, imageFocusClass: 'object-center' } : m,
        ),
      });
      notifySaved('Updated dish photograph.');
    };
    reader.readAsDataURL(file);
  };

  const handleAddDish = () => {
    const firstCat =
      config.categories.find((c) => c.id !== 'best-sellers')?.id || 'burgers';
    const newItem: MenuItem = {
      id: `dish-${Date.now()}`,
      name: 'New Kitchen Special',
      description: 'Freshly prepared to order with house ingredients.',
      price: 12.0,
      category: firstCat,
      isBestSeller: false,
      imageUrl: BURGER_IMAGE,
      imageFocusClass: 'object-center',
      prepTime: '12–15 mins',
    };
    onUpdateConfig({
      ...config,
      menuItems: [newItem, ...config.menuItems],
    });
    notifySaved('Added new menu item at top of list.');
  };

  const handleAddCategory = () => {
    const newCat: MenuCategory = {
      id: `cat-${Date.now()}`,
      label: 'Chef Specials',
      description: 'Seasonal dishes prepared daily.',
    };
    onUpdateConfig({
      ...config,
      categories: [...config.categories, newCat],
    });
    notifySaved('Added new menu category.');
  };

  const handleAddOffer = () => {
    const newOffer: SpecialOffer = {
      id: `offer-${Date.now()}`,
      title: 'New Combo Special',
      subtitle: 'Pair any signature main with a house beverage.',
      badgeText: 'Limited Offer',
      originalPrice: 22.0,
      offerPrice: 17.5,
      validLabel: 'Daily · Dine-in & Pickup',
      imageUrl: HERO_FOOD_IMAGE,
    };
    onUpdateConfig({
      ...config,
      specialOffers: [newOffer, ...config.specialOffers],
    });
    notifySaved('Added new special offer.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Studio Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#171717]/10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
            Storefront Customizer
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] mb-2">
            Owner Customization Studio
          </h1>
          <p className="text-sm text-[#525252]">
            Edit your business profile, opening hours, food items, prices, photographs, categories,
            and special offers. Changes preview live in this browser and can be exported as JSON.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#171717]/15 text-xs font-semibold text-[#171717] hover:bg-[#171717]/5 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <label className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#171717]/15 text-xs font-semibold text-[#171717] hover:bg-[#171717]/5 cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Import JSON</span>
            <input type="file" accept=".json,application/json" onChange={handleImportJson} className="sr-only" />
          </label>

          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              notifySaved('Restored demonstration defaults.');
            }}
            className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#171717]/15 text-xs font-semibold text-[#C23B2A] hover:bg-[#D94A38]/5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#171717] text-[#FFFFFF] text-xs font-semibold hover:bg-[#2E2E2E] cursor-pointer"
          >
            View Live Menu
          </button>
        </div>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="px-4 py-3 rounded-lg bg-[#171717] text-[#FFF8EF] text-sm font-medium"
        >
          {savedNotice}
        </div>
      )}

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Owner customization sections"
        className="flex items-center gap-2 overflow-x-auto pb-2"
      >
        {(
          [
            { id: 'business', label: 'Business Details & Hours' },
            { id: 'menu', label: `Menu Items (${config.menuItems.length})` },
            { id: 'categories', label: `Categories (${config.categories.length})` },
            { id: 'offers', label: `Special Offers (${config.specialOffers.length})` },
          ] as Array<{ id: StudioTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === tab.id
                ? 'bg-[#D94A38] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border border-[#171717]/15 text-[#404040] hover:border-[#171717]/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Business Details */}
      {activeTab === 'business' && (
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#171717]/10 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="biz-name" className="block text-sm font-medium mb-1">
                Business Name
              </label>
              <input
                id="biz-name"
                type="text"
                value={config.business.name}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: { ...config.business, name: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div>
              <label htmlFor="biz-tagline" className="block text-sm font-medium mb-1">
                Tagline
              </label>
              <input
                id="biz-tagline"
                type="text"
                value={config.business.tagline}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: { ...config.business, tagline: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div>
              <label htmlFor="biz-location" className="block text-sm font-medium mb-1">
                Location Area
              </label>
              <input
                id="biz-location"
                type="text"
                value={config.business.locationLabel}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: { ...config.business, locationLabel: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div>
              <label htmlFor="biz-currency" className="block text-sm font-medium mb-1">
                Currency Symbol
              </label>
              <input
                id="biz-currency"
                type="text"
                value={config.business.currencySymbol}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: { ...config.business, currencySymbol: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div>
              <label htmlFor="biz-phone" className="block text-sm font-medium mb-1">
                Phone Display
              </label>
              <input
                id="biz-phone"
                type="text"
                value={config.business.phoneDisplay}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: {
                      ...config.business,
                      phoneDisplay: e.target.value,
                      phoneHref: `tel:${e.target.value.replace(/[^\d+]/g, '')}`,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div>
              <label htmlFor="biz-wa" className="block text-sm font-medium mb-1">
                WhatsApp Number (with country code)
              </label>
              <input
                id="biz-wa"
                type="text"
                value={config.business.whatsappNumber}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: { ...config.business, whatsappNumber: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="biz-address" className="block text-sm font-medium mb-1">
                Full Street Address
              </label>
              <input
                id="biz-address"
                type="text"
                value={config.business.fullAddress}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: {
                      ...config.business,
                      fullAddress: e.target.value,
                      addressLine1: e.target.value,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="biz-headline" className="block text-sm font-medium mb-1">
                Hero Headline
              </label>
              <input
                id="biz-headline"
                type="text"
                value={config.business.heroHeadline}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    business: { ...config.business, heroHeadline: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171717]/20 text-sm"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#171717]/10 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Opening Hours</h2>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#525252] cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.business.isDemoContent}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      business: { ...config.business, isDemoContent: e.target.checked },
                    })
                  }
                />
                <span>Show demonstration content notice</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.business.openingHours.map((slot, index) => (
                <div key={index} className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    aria-label={`Opening days row ${index + 1}`}
                    value={slot.days}
                    onChange={(e) => {
                      const nextHours = [...config.business.openingHours];
                      nextHours[index] = { ...slot, days: e.target.value };
                      onUpdateConfig({
                        ...config,
                        business: { ...config.business, openingHours: nextHours },
                      });
                    }}
                    className="px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                  />
                  <input
                    type="text"
                    aria-label={`Opening hours row ${index + 1}`}
                    value={slot.hours}
                    onChange={(e) => {
                      const nextHours = [...config.business.openingHours];
                      nextHours[index] = { ...slot, hours: e.target.value };
                      onUpdateConfig({
                        ...config,
                        business: { ...config.business, openingHours: nextHours },
                      });
                    }}
                    className="px-3 py-2 rounded-lg border border-[#171717]/20 text-sm tabular-nums"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Menu Items */}
      {activeTab === 'menu' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAddDish}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add New Dish</span>
            </button>
          </div>

          <div className="space-y-4">
            {config.menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFFFF] rounded-xl border border-[#171717]/10 p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
              >
                <div className="lg:col-span-3 space-y-2">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#F4EDE2]">
                    <FoodImage
                      src={item.imageUrl}
                      alt={item.name}
                      focusClass={item.imageFocusClass || 'object-center'}
                    />
                  </div>
                  <label className="block text-center py-1.5 px-3 rounded-md border border-[#171717]/20 text-xs font-semibold hover:bg-[#171717]/5 cursor-pointer">
                    Upload Real Food Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handlePhotoFileUpload(item.id, f);
                      }}
                    />
                  </label>
                </div>

                <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                      Dish Name
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          menuItems: config.menuItems.map((m) =>
                            m.id === item.id ? { ...m, name: e.target.value } : m,
                          ),
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                        Price ({config.business.currencySymbol})
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        min="0"
                        value={item.price}
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            menuItems: config.menuItems.map((m) =>
                              m.id === item.id
                                ? { ...m, price: Math.max(0, Number(e.target.value) || 0) }
                                : m,
                            ),
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm tabular-nums"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                        Category
                      </label>
                      <select
                        value={item.category}
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            menuItems: config.menuItems.map((m) =>
                              m.id === item.id ? { ...m, category: e.target.value } : m,
                            ),
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                      >
                        {config.categories
                          .filter((c) => c.id !== 'best-sellers')
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          menuItems: config.menuItems.map((m) =>
                            m.id === item.id ? { ...m, description: e.target.value } : m,
                          ),
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                      Photo URL or Preset
                    </label>
                    <select
                      value={item.imageUrl}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          menuItems: config.menuItems.map((m) =>
                            m.id === item.id
                              ? { ...m, imageUrl: e.target.value, imageFocusClass: 'object-center' }
                              : m,
                          ),
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                    >
                      {PRESET_PHOTOS.map((p) => (
                        <option key={p.url} value={p.url}>
                          {p.label}
                        </option>
                      ))}
                      {!PRESET_PHOTOS.some((p) => p.url === item.imageUrl) && (
                        <option value={item.imageUrl}>Custom Uploaded Photo</option>
                      )}
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-5">
                    <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.isBestSeller}
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            menuItems: config.menuItems.map((m) =>
                              m.id === item.id ? { ...m, isBestSeller: e.target.checked } : m,
                            ),
                          })
                        }
                      />
                      <span>Feature as Best Seller</span>
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          menuItems: config.menuItems.filter((m) => m.id !== item.id),
                        })
                      }
                      aria-label={`Delete ${item.name}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C23B2A] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Categories */}
      {activeTab === 'categories' && (
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#171717]/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Menu Categories</h2>
            <button
              type="button"
              onClick={handleAddCategory}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D94A38] text-[#FFFFFF] text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Category</span>
            </button>
          </div>

          <div className="space-y-3">
            {config.categories.map((cat) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl border border-[#171717]/10 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <div className="md:col-span-4">
                  <input
                    type="text"
                    aria-label={`Category name for ${cat.label}`}
                    value={cat.label}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        categories: config.categories.map((c) =>
                          c.id === cat.id ? { ...c, label: e.target.value } : c,
                        ),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm font-semibold"
                  />
                </div>
                <div className="md:col-span-7">
                  <input
                    type="text"
                    aria-label={`Category description for ${cat.label}`}
                    value={cat.description}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        categories: config.categories.map((c) =>
                          c.id === cat.id ? { ...c, description: e.target.value } : c,
                        ),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                  />
                </div>
                <div className="md:col-span-1 text-right">
                  {cat.id !== 'best-sellers' && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          categories: config.categories.filter((c) => c.id !== cat.id),
                        })
                      }
                      aria-label={`Remove category ${cat.label}`}
                      className="p-2 text-[#C23B2A] hover:bg-[#D94A38]/10 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Special Offers */}
      {activeTab === 'offers' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAddOffer}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Special Offer</span>
            </button>
          </div>

          <div className="space-y-4">
            {config.specialOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-[#FFFFFF] rounded-xl border border-[#171717]/10 p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                    Offer Title
                  </label>
                  <input
                    type="text"
                    value={offer.title}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        specialOffers: config.specialOffers.map((o) =>
                          o.id === offer.id ? { ...o, title: e.target.value } : o,
                        ),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                      Offer Price
                    </label>
                    <input
                      type="number"
                      step="0.25"
                      min="0"
                      value={offer.offerPrice}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          specialOffers: config.specialOffers.map((o) =>
                            o.id === offer.id
                              ? { ...o, offerPrice: Math.max(0, Number(e.target.value) || 0) }
                              : o,
                          ),
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                      Label (e.g. Weekend Offer)
                    </label>
                    <input
                      type="text"
                      value={offer.badgeText}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          specialOffers: config.specialOffers.map((o) =>
                            o.id === offer.id ? { ...o, badgeText: e.target.value } : o,
                          ),
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                    Offer Details
                  </label>
                  <input
                    type="text"
                    value={offer.subtitle}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        specialOffers: config.specialOffers.map((o) =>
                          o.id === offer.id ? { ...o, subtitle: e.target.value } : o,
                        ),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6B6661] mb-1">
                    Valid Schedule
                  </label>
                  <input
                    type="text"
                    value={offer.validLabel}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        specialOffers: config.specialOffers.map((o) =>
                          o.id === offer.id ? { ...o, validLabel: e.target.value } : o,
                        ),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#171717]/20 text-sm"
                  />
                </div>

                <div className="flex items-end justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateConfig({
                        ...config,
                        specialOffers: config.specialOffers.filter((o) => o.id !== offer.id),
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C23B2A] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Remove Offer</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
