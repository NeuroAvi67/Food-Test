export type PageRoute = 'home' | 'menu' | 'about' | 'contact' | 'owner';

export type MenuCategoryId =
  | 'best-sellers'
  | 'burgers'
  | 'pizza'
  | 'indian-food'
  | 'snacks'
  | 'beverages'
  | 'desserts';

export interface MenuCategory {
  id: string;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isBestSeller: boolean;
  imageUrl: string;
  imageFocusClass?: string;
  prepTime?: string;
  dietaryNote?: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  originalPrice?: number;
  offerPrice: number;
  validLabel: string;
  imageUrl: string;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorContext: string;
  quote: string;
  orderedDish: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  locationLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  currencySymbol: string;
  openingHours: OpeningHourRow[];
  isDemoContent: boolean;
}

export interface RestaurantConfig {
  business: BusinessInfo;
  categories: MenuCategory[];
  menuItems: MenuItem[];
  specialOffers: SpecialOffer[];
  testimonials: Testimonial[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type FulfillmentType = 'pickup' | 'delivery';

export interface OrderDraft {
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentType;
  deliveryAddress: string;
  notes: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ValidationResult<T extends string> {
  isValid: boolean;
  errors: Partial<Record<T, string>>;
}
