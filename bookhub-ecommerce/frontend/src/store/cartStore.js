import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,
  
  setCart: (items) => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);
    set({ items, totalItems, totalPrice });
  },
  
  clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 })
}));