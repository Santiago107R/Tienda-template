import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '../components/ProductGrid';

interface CartState {
    cartCount: number;
    productsCart: Product[];
    onAddToCart: (product: Product) => void;
    onSubtractCart: (productId: number) => void;
    isOnCart: (productId: number) => boolean;

    clearCart: () => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            cartCount: 0,
            productsCart: [],

            onAddToCart: (product) =>
                set((state) => ({
                    productsCart: [...state.productsCart, product],
                    cartCount: state.cartCount + 1,
                })),

            clearCart: () => set({ productsCart: [], cartCount: 0 }),

            onSubtractCart: (productId: number) => set((state) => {
                const index = state.productsCart.findIndex(p => p.id === productId);

                // 2. Si no existe (index -1), devolvemos el estado tal cual
                if (index === -1) return state;

                // 3. Creamos una copia del array para no mutar el estado original
                const newProductsCart = [...state.productsCart];

                // 4. Eliminamos solo el elemento en esa posición (1 solo)
                newProductsCart.splice(index, 1);

                // 5. Retornamos el nuevo estado con el contador restado en 1
                return {
                    productsCart: newProductsCart,
                    cartCount: Math.max(0, state.cartCount - 1), // Math.max evita números negativos por si acaso
                };
            }),

            isOnCart: (productId: number) => {
                // const { productsCart } = get();
                return get().productsCart.some((p) => p.id === productId);
            },

        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);