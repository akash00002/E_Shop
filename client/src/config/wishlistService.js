// src/config/wishlistService.js
import { ref, set, onValue, remove } from "firebase/database";
import { database } from "../config/firebaseConfig";

// Save wishlist array to Firebase
export const saveWishlistToFirebase = async (uid, wishlist) => {
    if (!uid) return;
    await set(ref(database, `users/${uid}/wishlist`), wishlist);
};

// Listen to wishlist updates in real time
export const getWishlistFromFirebase = (uid, setWishlist) => {
    if (!uid) return;
    const wishlistRef = ref(database, `users/${uid}/wishlist`);
    onValue(wishlistRef, (snapshot) => {
        const data = snapshot.val() || [];
        setWishlist(data);
    });
};

// Remove an item by product ID
export const removeWishlistItem = async (uid, productId) => {
    if (!uid) return;
    await remove(ref(database, `users/${uid}/wishlist/${productId}`));
};
