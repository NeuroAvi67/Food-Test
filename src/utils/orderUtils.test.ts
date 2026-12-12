import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addCartItem,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateCartCount,
  calculateCartSubtotal,
  filterMenuItems,
  updateCartItemQuantity,
  validateContactForm,
  validateOrderDraft,
} from './orderUtils';
import type { MenuItem } from '../types/restaurant';

const SAMPLE_ITEMS: MenuItem[] = [
  {
    id: 'burger-1',
    name: 'Double Smash Burger',
    description: 'Seared beef patties with cheddar and house sauce',
    price: 14.5,
    category: 'burgers',
    isBestSeller: true,
    imageUrl: '/src/assets/images/dish_smash_burger_1797038298072.jpg',
  },
  {
    id: 'biryani-1',
    name: 'Hyderabadi Saffron Biryani',
    description: 'Slow-cooked basmati rice with spiced chicken and raita',
    price: 17.25,
    category: 'indian-food',
    isBestSeller: true,
    imageUrl: '/src/assets/images/dish_indian_biryani_1797038298493.jpg',
  },
  {
    id: 'lassi-1',
    name: 'Pistachio Mango Lassi',
    description: 'Chilled mango yogurt drink with crushed pistachios',
    price: 6.0,
    category: 'beverages',
    isBestSeller: false,
    imageUrl: '/src/assets/images/dish_beverage_dessert_1797038299274.jpg',
  },
];

test('cart addition, quantity updates, count, and subtotal stay accurate', () => {
  let cart = addCartItem([], SAMPLE_ITEMS[0]);
  cart = addCartItem(cart, SAMPLE_ITEMS[0]);
  cart = addCartItem(cart, SAMPLE_ITEMS[2]);

  assert.equal(calculateCartCount(cart), 3);
  assert.equal(calculateCartSubtotal(cart), 35);

  cart = updateCartItemQuantity(cart, 'burger-1', 1);
  assert.equal(calculateCartCount(cart), 2);
  assert.equal(calculateCartSubtotal(cart), 20.5);

  cart = updateCartItemQuantity(cart, 'lassi-1', 0);
  assert.equal(cart.length, 1);
  assert.equal(calculateCartSubtotal(cart), 14.5);
});

test('filterMenuItems filters by category, best-sellers, and search query', () => {
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'all', '').length, 3);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'best-sellers', '').length, 2);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'beverages', '').length, 1);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'all', 'saffron').length, 1);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'burgers', 'biryani').length, 0);
});

test('buildWhatsAppOrderMessage includes items, quantities, total, customer name, and fulfillment', () => {
  const cart = addCartItem([], SAMPLE_ITEMS[1]);
  const msg = buildWhatsAppOrderMessage(
    'Saffron & Hearth',
    cart,
    {
      customerName: 'Maya Patel',
      customerPhone: '555-0102',
      fulfillment: 'delivery',
      deliveryAddress: '104 Oak Avenue, Apt 3B',
      notes: 'Extra raita please',
    },
    '$',
  );

  assert.match(msg, /1x Hyderabadi Saffron Biryani/);
  assert.match(msg, /\$17\.25/);
  assert.match(msg, /Maya Patel/);
  assert.match(msg, /Local Delivery/);
  assert.match(msg, /104 Oak Avenue, Apt 3B/);

  const url = buildWhatsAppOrderUrl('+1 (555) 234-8910', msg);
  assert.ok(url.startsWith('https://wa.me/15552348910?text='));
});

test('validateOrderDraft enforces name and delivery address when delivery is chosen', () => {
  const cart = addCartItem([], SAMPLE_ITEMS[0]);
  const invalid = validateOrderDraft(
    {
      customerName: 'A',
      customerPhone: '',
      fulfillment: 'delivery',
      deliveryAddress: '12',
      notes: '',
    },
    cart,
  );
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.deliveryAddress);

  const validPickup = validateOrderDraft(
    {
      customerName: 'Jordan Lee',
      customerPhone: '',
      fulfillment: 'pickup',
      deliveryAddress: '',
      notes: '',
    },
    cart,
  );
  assert.equal(validPickup.isValid, true);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid enquiries', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'not-an-email',
    phone: '12',
    subject: 'Catering',
    message: 'Hi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Samir Rao',
    email: 'samir@example.com',
    phone: '555-345-6789',
    subject: 'Private event enquiry',
    message: 'Looking to reserve a table for eight guests this Saturday evening.',
  });
  assert.equal(valid.isValid, true);
});
