import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiCheckCircle, FiHeart, FiShoppingCart, FiCreditCard } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { addToCartAndSync } from "../redux/cartSlice";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import {
    addToWishlist,
    removeFromWishlist,
    syncWishlistWithFirebase,
} from "../redux/wishlistSlice";

export default function ProductModal({ product, onClose, onBuyNow }) {
    const dispatch = useDispatch();
    const { currentUser } = useAuth();
    const wishlistItems = useSelector((state) => state.wishlist.items);

    if (!product) return null;

    /* 🛒 Add to Cart */
    const handleAddToCart = async () => {
        if (!currentUser) {
            toast.error("Please log in to add items 🧑‍💻");
            return;
        }

        try {
            // ✅ FIXED: Only call addToCartAndSync (it handles sync internally)
            await dispatch(addToCartAndSync({ uid: currentUser.uid, product })).unwrap();

            toast.custom(
                (t) => (
                    <div
                        className={`flex items-center gap-3 bg-[#1E293B] text-white px-5 py-3 rounded-xl shadow-lg 
                        ${t.visible ? "animate-toast-slide" : "opacity-0"}`}
                    >
                        <FiCheckCircle className="text-green-400 text-2xl" />
                        <span className="font-medium">
                            {product.productName} added to cart 🛒
                        </span>
                    </div>
                ),
                { duration: 2000 }
            );

            onClose();
        } catch (error) {
            console.error("Error adding to cart:", error);
            toast.error("Failed to add to cart. Please try again.");
        }
    };

    /* ❤️ Add / Remove from Wishlist */
    const handleToggleWishlist = async () => {
        if (!currentUser) {
            toast.error("Please log in to manage wishlist ❤️");
            return;
        }

        const isWishlisted = wishlistItems.some((item) => item.id === product.id);
        let updatedWishlist;

        if (isWishlisted) {
            // Remove from wishlist
            dispatch(removeFromWishlist(product.id));
            updatedWishlist = wishlistItems.filter((item) => item.id !== product.id);

            toast.custom(
                (t) => (
                    <div
                        className={`flex items-center gap-3 bg-[#1E293B] text-white px-5 py-3 rounded-xl shadow-lg 
                        ${t.visible ? "animate-toast-slide" : "opacity-0"}`}
                    >
                        <FiHeart className="text-red-400 text-xl" />
                        <span className="font-medium">Removed from wishlist 💔</span>
                    </div>
                ),
                { duration: 2000 }
            );
        } else {
            // Add to wishlist
            dispatch(addToWishlist(product));
            updatedWishlist = [...wishlistItems, product];

            toast.custom(
                (t) => (
                    <div
                        className={`flex items-center gap-3 bg-[#1E293B] text-white px-5 py-3 rounded-xl shadow-lg 
                        ${t.visible ? "animate-toast-slide" : "opacity-0"}`}
                    >
                        <FiHeart className="text-pink-400 text-xl" />
                        <span className="font-medium">Added to wishlist ❤️</span>
                    </div>
                ),
                { duration: 2000 }
            );
        }

        // Sync with Firebase
        dispatch(syncWishlistWithFirebase({ uid: currentUser.uid, wishlist: updatedWishlist }));
    };

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black/40 backdrop-blur-[6px] flex items-center justify-center z-[999]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <motion.div
                    className="bg-white rounded-2xl shadow-2xl w-[90%] md:w-[700px] max-h-[90vh] overflow-y-auto relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition"
                    >
                        <FiX size={22} className="text-gray-600" />
                    </button>

                    {/* Content */}
                    <div className="flex flex-col md:flex-row gap-6 p-6">
                        {/* Left: Image */}
                        <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 rounded-xl">
                            <img
                                src={product.imagePath}
                                alt={product.productName}
                                className="w-full h-full object-contain rounded-xl"
                                loading="lazy"
                            />
                        </div>

                        {/* Right: Info */}
                        <div className="w-full md:w-1/2 flex flex-col justify-between">
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                                    {product.productName}
                                </h2>

                                <div className="flex items-center gap-3 mb-4">
                                    <img
                                        src={product.brandImagePath}
                                        alt={product.brandName}
                                        className="w-8 h-8 rounded-full object-contain"
                                    />
                                    <span className="text-gray-500 font-medium">
                                        {product.brandName}
                                    </span>
                                </div>

                                <p className="text-3xl font-bold text-[#2e83b4] mb-3">
                                    ${product.cost.toFixed(2)}
                                </p>

                                <p
                                    className={`text-sm font-semibold mb-3 ${product.stockAvailable ? "text-green-600" : "text-red-600"
                                        }`}
                                >
                                    {product.stockAvailable ? "In Stock" : "Out of Stock"}
                                </p>

                                <p className="text-gray-600 text-sm leading-relaxed mt-3">
                                    {product.description}
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4 mt-6">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-[#3199a9] text-white py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#267a86] transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={!product.stockAvailable}
                                >
                                    <FiShoppingCart size={20} /> Add to Cart
                                </button>
                                <button
                                    onClick={() => onBuyNow(product)}
                                    className="w-full bg-gray-800 text-white py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-900 transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={!product.stockAvailable}
                                >
                                    <FiCreditCard size={20} /> Buy Now
                                </button>
                            </div>

                            {/* Wishlist Toggle */}
                            <button
                                onClick={handleToggleWishlist}
                                className="mt-4 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition text-gray-700"
                            >
                                <FiHeart
                                    className={`${wishlistItems.some((item) => item.id === product.id)
                                        ? "text-red-500"
                                        : "text-gray-400"
                                        }`}
                                />
                                {wishlistItems.some((item) => item.id === product.id)
                                    ? "Remove from Wishlist"
                                    : "Add to Wishlist"}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}