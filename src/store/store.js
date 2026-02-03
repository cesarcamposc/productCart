import { configureStore } from "@reduxjs/toolkit";
import products from "../data/products";
import { productsSlice } from "./productsSlice";
import { cartSlice } from "./cartSlice";

export const store = configureStore({
    reducer: {
        products: productsSlice.reducer,
        cart: cartSlice.reducer
    },
});