import { useEffect, useState } from 'react';
import { DEFAULT_RESTAURANT_CONFIG } from './data/restaurantConfig';
import type {
  CartItem,
  MenuItem,
  PageRoute,
  RestaurantConfig,
  SpecialOffer,
} from './types/restaurant';
import {
  addCartItem,
  calculateCartCount,
  updateCartItemQuantity,
  removeCartItem,
} from './utils/orderUtils';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { OwnerStudioPage } from './components/OwnerStudioPage';
import { CartDrawer } from './components/CartDrawer';

const CONFIG_STORAGE_KEY = 'saffron_hearth_config_v1';
const CART_STORAGE_KEY = 'saffron_hearth_cart_v1';

function loadStoredConfig(): RestaurantConfig {
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_RESTAURANT_CONFIG;
    const parsed = JSON.parse(raw) as RestaurantConfig;
    if (parsed && parsed.business && Array.isArray(parsed.menuItems)) {
      return parsed;
    }
  } catch {
    // Fallback to default config
  }
  return DEFAULT_RESTAURANT_CONFIG;
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [config, setConfig] = useState<RestaurantConfig>(loadStoredConfig);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const routeTitles: Record<PageRoute, string> = {
      home: `${config.business.name} — ${config.business.tagline}`,
      menu: `Menu | ${config.business.name}`,
      about: `About Us | ${config.business.name}`,
      contact: `Contact & Directions | ${config.business.name}`,
      owner: `Owner Studio | ${config.business.name}`,
    };
    document.title = routeTitles[activeRoute];
  }, [activeRoute, config.business.name, config.business.tagline]);

  const handleNavigate = (route: PageRoute, categoryId?: string) => {
    if (categoryId) {
      setSelectedCategory(categoryId);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => addCartItem(prev, item));
  };

  const handleUpdateCartQuantity = (itemId: string, nextQuantity: number) => {
    setCart((prev) => updateCartItemQuantity(prev, itemId, nextQuantity));
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart((prev) => removeCartItem(prev, itemId));
  };

  const handleAddOfferToCart = (offer: SpecialOffer) => {
    const comboItem: MenuItem = {
      id: `offer-${offer.id}`,
      name: offer.title,
      description: offer.subtitle,
      price: offer.offerPrice,
      category: 'special-offers',
      isBestSeller: false,
      imageUrl: offer.imageUrl,
    };
    setCart((prev) => addCartItem(prev, comboItem));
    setIsCartOpen(true);
  };

  const handleResetDefaults = () => {
    setConfig(DEFAULT_RESTAURANT_CONFIG);
    try {
      window.localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const cartCount = calculateCartCount(cart);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EF] text-[#171717]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        brandName={config.business.name}
        activeRoute={activeRoute}
        cartCount={cartCount}
        onNavigate={(route) => handleNavigate(route)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            config={config}
            cart={cart}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onAddOfferToCart={handleAddOfferToCart}
          />
        )}

        {activeRoute === 'menu' && (
          <MenuPage
            config={config}
            cart={cart}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onSelectCategory={setSelectedCategory}
            onSearchChange={setSearchQuery}
            onAddToCart={handleAddToCart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onNavigate={(route) => handleNavigate(route)}
          />
        )}

        {activeRoute === 'about' && (
          <AboutPage config={config} onNavigate={(route) => handleNavigate(route)} />
        )}

        {activeRoute === 'contact' && (
          <ContactPage config={config} quotaExceeded={quotaExceeded} />
        )}

        {activeRoute === 'owner' && (
          <OwnerStudioPage
            config={config}
            onUpdateConfig={setConfig}
            onResetDefaults={handleResetDefaults}
            onNavigate={(route) => handleNavigate(route)}
          />
        )}
      </main>

      <Footer business={config.business} onNavigate={(route) => handleNavigate(route)} />

      <CartDrawer
        isOpen={isCartOpen}
        business={config.business}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onBrowseMenu={() => handleNavigate('menu')}
      />
    </div>
  );
}
