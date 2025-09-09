import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
  image?: string;
  description?: string;
}

interface CartStore {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  
  // Actions
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  clearAllData: () => void;
  setRestaurant: (restaurantId: string, restaurantName: string) => void;
  validateCartItems: () => void;
  
  // Computed values
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemQuantity: (itemId: string) => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      restaurantName: null,

      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find(i => i.id === item.id);
          
          if (existingItem) {
            // Update quantity if item already exists
            return {
              items: state.items.map(i =>
                i.id === item.id
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              )
            };
          } else {
            // Add new item
            return {
              items: [...state.items, { ...item, quantity: 1 }]
            };
          }
        });
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== itemId)
        }));
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        set((state) => ({
          items: state.items.map(item =>
            item.id === itemId
              ? { ...item, quantity }
              : item
          )
        }));
      },

      clearCart: () => {
        set({
          items: [],
          restaurantId: null,
          restaurantName: null
        });
      },

      clearAllData: () => {
        // Clear localStorage completely
        localStorage.removeItem('cart-storage');
        set({
          items: [],
          restaurantId: null,
          restaurantName: null
        });
      },

      setRestaurant: (restaurantId, restaurantName) => {
        set({ restaurantId, restaurantName });
      },

      validateCartItems: () => {
        const state = get();
        // Check if any items have invalid IDs (like '1', '2', etc. instead of MongoDB ObjectIds)
        const invalidItems = state.items.filter(item => 
          !item.id || 
          item.id.length < 20 || // MongoDB ObjectIds are 24 characters
          !item.id.match(/^[0-9a-fA-F]{24}$/) // Check if it's a valid ObjectId format
        );
        
        if (invalidItems.length > 0) {
          console.warn('Found invalid cart items, clearing cart:', invalidItems);
          get().clearCart();
        }
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getItemQuantity: (itemId) => {
        const item = get().items.find(i => i.id === itemId);
        return item ? item.quantity : 0;
      }
    }),
    {
      name: 'cart-storage', // unique name for localStorage
    }
  )
);
