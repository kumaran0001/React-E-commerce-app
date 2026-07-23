import { createSlice } from '@reduxjs/toolkit';

const CART_STORAGE_KEY = 'ecommerce_cart';
const ORDERS_STORAGE_KEY = 'ecommerce_orders';

const loadFromStorage = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Fail silently if localStorage is unavailable (e.g. private browsing)
  }
};

const initialState = {
  items: loadFromStorage(CART_STORAGE_KEY, []),
  wishlist: loadFromStorage('ecommerce_wishlist', []),
  orders: loadFromStorage(ORDERS_STORAGE_KEY, []),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
      saveToStorage(CART_STORAGE_KEY, state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveToStorage(CART_STORAGE_KEY, state.items);
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) item.quantity += 1;
      saveToStorage(CART_STORAGE_KEY, state.items);
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else if (item) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
      saveToStorage(CART_STORAGE_KEY, state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveToStorage(CART_STORAGE_KEY, state.items);
    },
    // Wishlist
    addToWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.wishlist.find((item) => item.id === product.id);
      if (!exists) {
        state.wishlist.push(product);
        saveToStorage('ecommerce_wishlist', state.wishlist);
      }
    },
    removeFromWishlist: (state, action) => {
      state.wishlist = state.wishlist.filter(
        (item) => item.id !== action.payload
      );
      saveToStorage('ecommerce_wishlist', state.wishlist);
    },
    moveToCartFromWishlist: (state, action) => {
      const product = state.wishlist.find((item) => item.id === action.payload);
      if (product) {
        const existingItem = state.items.find((item) => item.id === product.id);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          state.items.push({ ...product, quantity: 1 });
        }
        state.wishlist = state.wishlist.filter(
          (item) => item.id !== action.payload
        );
        saveToStorage(CART_STORAGE_KEY, state.items);
        saveToStorage('ecommerce_wishlist', state.wishlist);
      }
    },
    // Orders
    placeOrder: (state, action) => {
      const order = {
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
        items: state.items,
        total: action.payload.total,
        shippingInfo: action.payload.shippingInfo,
        status: 'Confirmed',
      };
      state.orders.unshift(order);
      state.items = [];
      saveToStorage(ORDERS_STORAGE_KEY, state.orders);
      saveToStorage(CART_STORAGE_KEY, state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  addToWishlist,
  removeFromWishlist,
  moveToCartFromWishlist,
  placeOrder,
} = cartSlice.actions;

export default cartSlice.reducer;