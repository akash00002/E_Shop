// src/config/cartService.js
import { ref, set, get, update, remove, onValue } from "firebase/database";
import { database } from "./firebaseConfig.js";

// Save entire cart to Firebase
export const saveCartToFirebase = async (uid, cartItems) => {
    if (!uid) return;
    await set(ref(database, `users/${uid}/cart`), cartItems);
};

// Load cart from Firebase
export const getCartFromFirebase = (uid, setCart) => {
    if (!uid) return;
    const cartRef = ref(database, `users/${uid}/cart`);
    onValue(cartRef, (snapshot) => {
        const data = snapshot.val() || [];
        setCart(data);
    });
};

// Update a single product in cart
export const updateCartItem = async (uid, product) => {
    if (!uid) return;
    await update(ref(database, `users/${uid}/cart/${product.id}`), product);
};

// Remove a product
export const removeCartItem = async (uid, productId) => {
    if (!uid) return;
    await remove(ref(database, `users/${uid}/cart/${productId}`));
};
