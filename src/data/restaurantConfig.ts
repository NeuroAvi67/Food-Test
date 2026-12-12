import type { RestaurantConfig } from '../types/restaurant';

import heroFoodImage from '../assets/images/hero_restaurant_spread_1797038296809.jpg';
import burgerImage from '../assets/images/dish_smash_burger_1797038298072.jpg';
import pizzaImage from '../assets/images/dish_woodfired_pizza_1797038297720.jpg';
import biryaniImage from '../assets/images/dish_indian_biryani_1797038298493.jpg';
import sandwichImage from '../assets/images/dish_club_sandwich_1797038299115.jpg';
import beverageDessertImage from '../assets/images/dish_beverage_dessert_1797038299274.jpg';

export const HERO_FOOD_IMAGE = heroFoodImage;
export const BURGER_IMAGE = burgerImage;
export const PIZZA_IMAGE = pizzaImage;
export const BIRYANI_IMAGE = biryaniImage;
export const SANDWICH_IMAGE = sandwichImage;
export const BEVERAGE_DESSERT_IMAGE = beverageDessertImage;

/**
 * Editable Restaurant Storefront Configuration.
 * Replace demonstration business details, menu items, prices, and food photos
 * directly here or via the built-in Owner Studio.
 */
export const DEFAULT_RESTAURANT_CONFIG: RestaurantConfig = {
  business: {
    name: 'Saffron & Hearth',
    tagline: 'Fresh Food, Unforgettable Taste.',
    heroHeadline: 'Great Food. Fresh Ingredients. Unforgettable Moments.',
    heroSubheadline:
      'Discover delicious flavours, freshly prepared dishes and the perfect food for every occasion.',
    locationLabel: 'Downtown Market District, Austin',
    phoneDisplay: '+1 (555) 234-8910',
    phoneHref: 'tel:+15552348910',
    whatsappNumber: '+15552348910',
    email: 'hello@saffronandhearth.example',
    addressLine1: '418 Market Street, Suite 102',
    addressLine2: 'Austin, TX 78701',
    fullAddress: '418 Market Street, Suite 102, Austin, TX 78701',
    coordinates: {
      lat: 30.2672,
      lng: -97.7431,
    },
    currencySymbol: '$',
    openingHours: [
      { days: 'Monday – Friday', hours: '11:00 AM – 10:30 PM' },
      { days: 'Saturday – Sunday', hours: '10:30 AM – 11:00 PM' },
    ],
    isDemoContent: true,
  },
  categories: [
    {
      id: 'best-sellers',
      label: 'Best Sellers',
      description: 'Guest favourites ordered most often for dine-in and takeaway.',
    },
    {
      id: 'burgers',
      label: 'Burgers',
      description: 'Seared patties on toasted brioche buns with house sauces.',
    },
    {
      id: 'pizza',
      label: 'Pizza',
      description: 'Wood-fired sourdough crusts with San Marzano tomato and mozzarella.',
    },
    {
      id: 'indian-food',
      label: 'Indian Food',
      description: 'Slow-cooked saffron biryani, tandoor naan, and warming spices.',
    },
    {
      id: 'snacks',
      label: 'Snacks',
      description: 'Crisp sandwiches, seasoned fries, and savoury kitchen plates.',
    },
    {
      id: 'beverages',
      label: 'Beverages',
      description: 'Chilled fruit lassis, spiced teas, and house-crafted coolers.',
    },
    {
      id: 'desserts',
      label: 'Desserts',
      description: 'Warm chocolate bakes and sweet finales made fresh daily.',
    },
  ],
  menuItems: [
    {
      id: 'double-smash-burger',
      name: 'Classic Double Smash Burger',
      description:
        'Two seared beef patties layered with aged cheddar, caramelized onions, crisp butter lettuce, and house sauce on toasted brioche with seasoned fries.',
      price: 15.5,
      category: 'burgers',
      isBestSeller: true,
      imageUrl: BURGER_IMAGE,
      imageFocusClass: 'object-center',
      prepTime: '12–15 mins',
      dietaryNote: 'Sample Menu Item',
    },
    {
      id: 'woodfired-pepperoni-pizza',
      name: 'Wood-Fired Pepperoni & Basil Pizza',
      description:
        'Blistered 48-hour fermented sourdough crust topped with San Marzano tomato sauce, torn buffalo mozzarella, crisp pepperoni, and fresh basil.',
      price: 18.0,
      category: 'pizza',
      isBestSeller: true,
      imageUrl: PIZZA_IMAGE,
      imageFocusClass: 'object-center',
      prepTime: '14–18 mins',
      dietaryNote: 'Sample Menu Item',
    },
    {
      id: 'hyderabadi-saffron-biryani',
      name: 'Hyderabadi Saffron Chicken Biryani',
      description:
        'Fragrant aged basmati rice layered with marinated chicken, saffron milk, crispy onions, toasted cashews, fresh mint, garlic naan, and cucumber raita.',
      price: 17.5,
      category: 'indian-food',
      isBestSeller: true,
      imageUrl: BIRYANI_IMAGE,
      imageFocusClass: 'object-center',
      prepTime: '15–20 mins',
      dietaryNote: 'Sample Menu Item',
    },
    {
      id: 'sourdough-club-sandwich',
      name: 'Toasted Sourdough Club & Herb Fries',
      description:
        'Char-grilled chicken breast, heirloom tomato, crisp greens, and herb aioli stacked on thick-cut toasted sourdough with a side of sea-salt fries.',
      price: 14.0,
      category: 'snacks',
      isBestSeller: true,
      imageUrl: SANDWICH_IMAGE,
      imageFocusClass: 'object-center',
      prepTime: '10–14 mins',
      dietaryNote: 'Sample Menu Item',
    },
    {
      id: 'burrata-margherita-pizza',
      name: 'Heirloom Margherita Sourdough Pizza',
      description:
        'Wood-fired crust with crushed plum tomatoes, creamy mozzarella, sweet cherry tomatoes, extra-virgin olive oil, and whole basil leaves.',
      price: 16.5,
      category: 'pizza',
      isBestSeller: false,
      imageUrl: HERO_FOOD_IMAGE,
      imageFocusClass: 'object-left origin-[26%_64%] scale-[1.35]',
      prepTime: '14–16 mins',
      dietaryNote: 'Vegetarian · Sample',
    },
    {
      id: 'charred-garlic-naan-platter',
      name: 'Tandoor Garlic Naan & Raita Bowl',
      description:
        'Hand-stretched hearth-baked flatbread brushed with roasted garlic butter and coriander, paired with cool minted cucumber yogurt raita.',
      price: 8.5,
      category: 'indian-food',
      isBestSeller: false,
      imageUrl: BIRYANI_IMAGE,
      imageFocusClass: 'origin-[10%_56%] scale-[1.75]',
      prepTime: '8–10 mins',
      dietaryNote: 'Vegetarian · Sample',
    },
    {
      id: 'rosemary-sea-salt-fries',
      name: 'Rosemary Sea-Salt Crisp Fries',
      description:
        'Golden hand-cut potatoes tossed with flaky sea salt, cracked black pepper, and fresh rosemary sprigs alongside smoky house dipping sauce.',
      price: 6.75,
      category: 'snacks',
      isBestSeller: false,
      imageUrl: HERO_FOOD_IMAGE,
      imageFocusClass: 'object-right origin-[84%_45%] scale-[1.45]',
      prepTime: '8–10 mins',
      dietaryNote: 'Vegetarian · Sample',
    },
    {
      id: 'pistachio-mango-lassi',
      name: 'Chilled Pistachio Mango Lassi',
      description:
        'Ripe Alphonso mango blended with creamy strained yogurt, a hint of green cardamom, crushed roasted pistachios, and fresh garden mint.',
      price: 6.25,
      category: 'beverages',
      isBestSeller: true,
      imageUrl: BEVERAGE_DESSERT_IMAGE,
      imageFocusClass: 'origin-[28%_56%] scale-[1.55]',
      prepTime: '5 mins',
      dietaryNote: 'Vegetarian · Sample',
    },
    {
      id: 'molten-chocolate-lava-cake',
      name: 'Warm Molten Dark Chocolate Cake',
      description:
        'Baked-to-order dark cocoa sponge with a warm liquid chocolate centre, dusted with confectioners sugar and served with fresh seasonal berries.',
      price: 8.75,
      category: 'desserts',
      isBestSeller: true,
      imageUrl: BEVERAGE_DESSERT_IMAGE,
      imageFocusClass: 'origin-[78%_80%] scale-[1.8]',
      prepTime: '10–12 mins',
      dietaryNote: 'Vegetarian · Sample',
    },
  ],
  specialOffers: [
    {
      id: 'weekday-burger-combo',
      title: 'Weekday Burger & Fries Combo',
      subtitle:
        'Classic Double Smash Burger paired with Rosemary Sea-Salt Fries and a Chilled Mango Lassi.',
      badgeText: 'Combo Meal',
      originalPrice: 28.5,
      offerPrice: 22.0,
      validLabel: 'Mon–Fri · 11:00 AM – 3:00 PM',
      imageUrl: BURGER_IMAGE,
    },
    {
      id: 'weekend-table-feast',
      title: 'Weekend Family Feast Platter',
      subtitle:
        'One Wood-Fired Pizza, one Saffron Chicken Biryani Handi, crispy fries, and two house beverages.',
      badgeText: 'Weekend Offer',
      originalPrice: 54.75,
      offerPrice: 44.0,
      validLabel: 'Sat–Sun · Dine-in & Pickup',
      imageUrl: HERO_FOOD_IMAGE,
    },
    {
      id: 'evening-chai-dessert',
      title: 'Evening Sweet & Cooler Pairing',
      subtitle:
        'Warm Molten Dark Chocolate Cake paired with any chilled house beverage after 6 PM.',
      badgeText: 'Seasonal Special',
      originalPrice: 15.0,
      offerPrice: 12.0,
      validLabel: 'Daily · 6:00 PM – Close',
      imageUrl: BEVERAGE_DESSERT_IMAGE,
    },
  ],
  testimonials: [
    {
      id: 't1',
      authorName: 'Ananya Deshmukh',
      authorContext: 'Local Regular · Downtown District',
      quote:
        'We switched our Friday team lunch here last month—the saffron biryani arrives steaming hot in its pot and the garlic naan stays crisp even on pickup.',
      orderedDish: 'Hyderabadi Saffron Chicken Biryani',
    },
    {
      id: 't2',
      authorName: 'Marcus Vance',
      authorContext: 'Neighbourhood Diner · Market Street',
      quote:
        'Ordering ahead on WhatsApp takes thirty seconds, and the wood-fired pepperoni pizza consistently has that blistered sourdough crust we look for.',
      orderedDish: 'Wood-Fired Pepperoni & Basil Pizza',
    },
    {
      id: 't3',
      authorName: 'Elena Rostova',
      authorContext: 'Weekend Guest · East Side',
      quote:
        'Our family tried the smash burger alongside the mango lassi and molten chocolate cake—everything tasted freshly cooked to order with warm service.',
      orderedDish: 'Classic Double Smash Burger',
    },
  ],
};
