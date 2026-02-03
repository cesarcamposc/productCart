import { createSlice } from "@reduxjs/toolkit";
import products from "../data/products";

const initialState = {
    products: products,
    addedProducts: [],
};

export const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setProducts(state, action) {
            const productId = action.payload;
            state.addedProducts = state.products.find(product => product.id === productId) || [];
        },
    },
});

export const { setProducts } = productsSlice.actions;