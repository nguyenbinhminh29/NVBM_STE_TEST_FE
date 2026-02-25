import { create } from 'zustand';

import { OrderCalculateResponse } from '@/features/pos/types';

interface CartItem {
    productId: string;
    name: string;
    uomId: string;
    price: number;
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    promotionResults: OrderCalculateResponse | null;
    addItem: (item: CartItem) => void;
    removeItem: (productId: string, uomId: string) => void;
    clearCart: () => void;
    setPromotionResults: (results: OrderCalculateResponse | null) => void;
    getTotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
    items: [],
    promotionResults: null,
    addItem: (newItem) => set((state) => {
        const existingIndex = state.items.findIndex(
            (i) => i.productId === newItem.productId && i.uomId === newItem.uomId
        );

        if (existingIndex >= 0) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex].quantity += newItem.quantity;
            return { items: updatedItems };
        }
        return { items: [...state.items, newItem] };
    }),
    removeItem: (productId, uomId) => set((state) => ({
        items: state.items.filter((i) => !(i.productId === productId && i.uomId === uomId))
    })),
    clearCart: () => set({ items: [], promotionResults: null }),
    setPromotionResults: (results) => set({ promotionResults: results }),
    getTotal: () => get().items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}));
