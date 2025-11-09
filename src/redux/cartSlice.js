// src/redux/cartSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { ref, get, set } from "firebase/database";
import { database } from "../config/firebaseConfig.js";

/* ------------------ 🔁 Firebase Thunks ------------------ */

// Fetch cart data from Firebase
export const fetchCart = createAsyncThunk("cart/fetchCart", async (uid) => {
    if (!uid) return [];
    const cartRef = ref(database, `users/${uid}/cart`);
    const snapshot = await get(cartRef);
    return snapshot.exists() ? snapshot.val() : [];
});

// Sync cart to Firebase
export const syncCartWithFirebase = createAsyncThunk(
    "cart/syncCartWithFirebase",
    async ({ uid, cart }) => {
        if (!uid) return;
        const cartRef = ref(database, `users/${uid}/cart`);
        await set(cartRef, cart);
        return cart;
    }
);

/* ------------------ 🛒 Combined Actions with Auto-Sync ------------------ */

// Add to cart and sync
export const addToCartAndSync = createAsyncThunk(
    "cart/addToCartAndSync",
    async ({ uid, product }, { dispatch, getState }) => {
        dispatch(addToCart(product));
        const updatedCart = getState().cart.items;
        if (uid) {
            await dispatch(syncCartWithFirebase({ uid, cart: updatedCart }));
        }
        return updatedCart;
    }
);

// Remove from cart and sync
export const removeFromCartAndSync = createAsyncThunk(
    "cart/removeFromCartAndSync",
    async ({ uid, productId }, { dispatch, getState }) => {
        dispatch(removeFromCart(productId));
        const updatedCart = getState().cart.items;
        if (uid) {
            await dispatch(syncCartWithFirebase({ uid, cart: updatedCart }));
        }
        return updatedCart;
    }
);

// Increase quantity and sync
export const increaseQuantityAndSync = createAsyncThunk(
    "cart/increaseQuantityAndSync",
    async ({ uid, productId }, { dispatch, getState }) => {
        dispatch(increaseQuantity(productId));
        const updatedCart = getState().cart.items;
        if (uid) {
            await dispatch(syncCartWithFirebase({ uid, cart: updatedCart }));
        }
        return updatedCart;
    }
);

// Decrease quantity and sync
export const decreaseQuantityAndSync = createAsyncThunk(
    "cart/decreaseQuantityAndSync",
    async ({ uid, productId }, { dispatch, getState }) => {
        dispatch(decreaseQuantity(productId));
        const updatedCart = getState().cart.items;
        if (uid) {
            await dispatch(syncCartWithFirebase({ uid, cart: updatedCart }));
        }
        return updatedCart;
    }
);

// Clear cart and sync
export const clearCartAndSync = createAsyncThunk(
    "cart/clearCartAndSync",
    async (uid, { dispatch, getState }) => {
        dispatch(clearCart());
        const updatedCart = getState().cart.items;
        if (uid) {
            await dispatch(syncCartWithFirebase({ uid, cart: updatedCart }));
        }
        return updatedCart;
    }
);

/* ------------------ 🛒 Slice ------------------ */
const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        status: "idle",
    },
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const existing = state.items.find((item) => item.id === product.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...product, quantity: 1 });
            }
        },
        removeFromCart: (state, action) => {
            const id = action.payload;
            state.items = state.items.filter((item) => item.id !== id);
        },
        increaseQuantity: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) item.quantity += 1;
        },
        decreaseQuantity: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item && item.quantity > 1) item.quantity -= 1;
            else state.items = state.items.filter((i) => i.id !== action.payload);
        },
        clearCart: (state) => {
            state.items = [];
        },
        setCart: (state, action) => {
            state.items = action.payload || [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.items = action.payload || [];
                state.status = "succeeded";
            })
            .addCase(fetchCart.rejected, (state) => {
                state.status = "failed";
            })
            .addCase(syncCartWithFirebase.fulfilled, (state, action) => {
                state.items = action.payload || state.items;
            });
    },
});

/* ------------------ 🧩 Exports ------------------ */
export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    setCart,
} = cartSlice.actions;

export default cartSlice.reducer;