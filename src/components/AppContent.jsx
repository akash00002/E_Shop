import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebaseConfig";
import { fetchCart, setCart } from "../redux/cartSlice";
import { fetchWishlist, setWishlist } from "../redux/wishlistSlice";

import HomePage from "../pages/HomePage";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Clothes from "../pages/Clothes";
import Watch from "../pages/Watch"
import SearchResults from "../components/SearchResults";
import WishlistPage from "../pages/WishlistPage";
import CartPage from "../pages/CartPage";

export default function AppContent() {
    const location = useLocation();
    const dispatch = useDispatch();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                console.log("User logged in:", user.uid);

                // Fetch cart from Firebase using Redux thunk
                try {
                    const cartResult = await dispatch(fetchCart(user.uid)).unwrap();
                    console.log("Cart loaded from Firebase:", cartResult);
                } catch (error) {
                    console.error("Error loading cart:", error);
                    dispatch(setCart([]));
                }

                // Fetch wishlist from Firebase using Redux thunk
                try {
                    const wishlistResult = await dispatch(fetchWishlist(user.uid)).unwrap();
                    console.log("Wishlist loaded from Firebase:", wishlistResult);
                } catch (error) {
                    console.error("Error loading wishlist:", error);
                    dispatch(setWishlist([]));
                }
            } else {
                console.log("User logged out, clearing cart and wishlist");
                dispatch(setCart([]));
                dispatch(setWishlist([]));
            }
        });

        return unsubscribe;
    }, [dispatch]);

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/clothes" element={<Clothes />} />
                <Route path="/watch" element={<Watch />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/cart" element={<CartPage />} />
            </Routes>
        </AnimatePresence>
    );
}