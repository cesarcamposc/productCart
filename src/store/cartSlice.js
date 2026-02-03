import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items: [],
    deliveryFee: 20,
    freeDeliveryFrom: 200,
}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addCartItem(state, action) {
            const newProduct = action.payload.product;
            const product = state.items.find(item => 
                item.product.id === newProduct.id && item.size === action.payload.size
            );
            if (product) {
                product.quantity += 1;
            } else {
                state.items.push({
                    product: newProduct,
                    quantity: 1,
                });
            }
        },

        updateQuantity(state, action) {
            const { id, quantity } = action.payload;
            const product = state.items.find(item => item.product.id === id);
            if (product) {
                product.quantity = quantity;
            }
            if (product.quantity <= 0) {
                state.items = state.items.filter(item => item.product.id !== id);
            }
        },
        removeFromCart(state, action) {
            state.items = state.items.filter(
                (item) => item.product.id !== action.payload.id
            );
        },
        clearCart(state) {
            state.items = [];
        },
    },
});

export const selectNumberOfItems = (state) => state.cart.items.length;

export const selectSubtotal = (state) => {
    return state.cart.items.reduce((sum, item) => {
        return sum + item.product.price * item.quantity;
    }, 0);
}
const cartSelector = (state) => state.cart;

export const selectDeliveryFee = (state) => {
    const subtotal = selectSubtotal(state);
    return subtotal === 0 ? 0 : (subtotal > cartSelector(state).freeDeliveryFrom ? 0 : cartSelector(state).deliveryFee);
}
