import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { ref, get, set } from "firebase/database";
import { database } from "../config/firebaseConfig.js";

/* ------------------ 🔁 Firebase Thunks ------------------ */

// Fetch wishlist for the logged-in user
export const fetchWishlist = createAsyncThunk(
    "wishlist/fetchWishlist",
    async (uid) => {
        if (!uid) return [];
        const wishlistRef = ref(database, `users/${uid}/wishlist`);
        const snapshot = await get(wishlistRef);
        return snapshot.exists() ? snapshot.val() : [];
    }
);

// Sync wishlist to Firebase
export const syncWishlistWithFirebase = createAsyncThunk(
    "wishlist/syncWishlistWithFirebase",
    async ({ uid, wishlist }) => {
        if (!uid) return;
        const wishlistRef = ref(database, `users/${uid}/wishlist`);
        await set(wishlistRef, wishlist);
        return wishlist;
    }
);

/* ------------------ 💖 Wishlist Slice ------------------ */

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        items: [],
        status: "idle",
    },
    reducers: {
        addToWishlist: (state, action) => {
            const product = action.payload;
            if (!state.items.find((item) => item.id === product.id)) {
                state.items.push(product);
            }
        },
        removeFromWishlist: (state, action) => {
            const productId = action.payload;
            state.items = state.items.filter((item) => item.id !== productId);
        },
        toggleWishlistItem: (state, action) => {
            const product = action.payload;
            const exists = state.items.find((item) => item.id === product.id);
            if (exists) {
                state.items = state.items.filter((item) => item.id !== product.id);
            } else {
                state.items.push(product);
            }
        },
        setWishlist: (state, action) => {
            state.items = action.payload || [];
        },
        clearWishlist: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWishlist.fulfilled, (state, action) => {
                state.items = action.payload || [];
                state.status = "succeeded";
            })
            .addCase(syncWishlistWithFirebase.fulfilled, (state, action) => {
                state.items = action.payload;
            });
    },
});

/* ------------------ 🧩 Exports ------------------ */
export const {
    addToWishlist,
    removeFromWishlist,
    toggleWishlistItem,
    setWishlist,
    clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
