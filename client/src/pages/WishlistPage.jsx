// src/pages/WishlistPage.jsx
import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { fetchWishlist, syncWishlistWithFirebase } from "../redux/wishlistSlice";
import { getAllProducts } from "../config/productConfig"; // ✅ Single import!
import NavBar from "../components/NavBar";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";
import ProductModal from "../components/ProductModal";
import Loading from "../components/Loading";

export default function WishlistPage() {
    const dispatch = useDispatch();
    const { currentUser } = useAuth();
    const wishlist = useSelector((state) => state.wishlist.items);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // ✅ Get all products from centralized config
    const allProducts = useMemo(() => getAllProducts(), []);

    const handleRemove = (productId) => {
        if (!currentUser?.uid) return;

        const updatedWishlist = wishlist.filter((item) =>
            (typeof item === "object" ? item.id !== productId : item !== productId)
        );

        dispatch(syncWishlistWithFirebase({ uid: currentUser.uid, wishlist: updatedWishlist }));
    };

    const handleAddToCart = (product) => {
        console.log("Added to cart:", product);
        alert(`${product.productName} added to cart 🛒`);
        setSelectedProduct(null);
    };

    const handleBuyNow = (product) => {
        console.log("Buy Now clicked:", product);
        alert(`Redirecting to checkout for ${product.productName} 💳`);
        setSelectedProduct(null);
    };

    // ✅ Filter products from all sources
    const wishlistedProducts = useMemo(() => {
        return allProducts.filter((product) =>
            wishlist.some((wishlistItem) =>
            (typeof wishlistItem === "object"
                ? wishlistItem.id === product.id
                : wishlistItem === product.id)
            )
        );
    }, [allProducts, wishlist]);

    return (
        <>
            <Loading fetch={fetchWishlist} loadingText={"Loading your wishlist..."}>
                <NavBar />
                <section className="mx-4 md:mx-8 lg:mx-12 my-10 min-h-[70vh]">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="font-bold text-2xl sm:text-3xl text-gray-800 flex items-center gap-2">
                            <FaHeart className="text-red-500" /> My Wishlist
                        </h2>
                        {wishlistedProducts.length > 0 && (
                            <p className="text-gray-500 text-sm sm:text-base">
                                <span className="font-bold text-gray-700">
                                    {wishlistedProducts.length}
                                </span> item
                                {wishlistedProducts.length > 1 ? "s" : ""}
                            </p>
                        )}
                    </div>

                    {wishlistedProducts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-24 text-gray-500">
                            <FaHeart className="text-5xl mb-4 text-gray-300" />
                            <p className="text-lg font-medium">Your wishlist is empty</p>
                            <p className="text-sm mt-1 text-gray-400">
                                Start adding items you love ❤️
                            </p>
                            <a
                                href="/"
                                className="mt-6 bg-[#3199a9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#267a86] transition shadow-md"
                            >
                                Explore Products
                            </a>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="
                            grid 
                            grid-cols-2         
                            sm:grid-cols-3      
                            md:grid-cols-4      
                            lg:grid-cols-5      
                            xl:grid-cols-6      
                            gap-6
                        "
                        >
                            {wishlistedProducts.map((product) => (
                                <motion.div
                                    key={product.id}
                                    onClick={() => setSelectedProduct(product)}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className="
                                    bg-white 
                                    border border-gray-200 
                                    rounded-xl 
                                    shadow-md 
                                    overflow-hidden 
                                    flex flex-col 
                                    group 
                                    transition-all 
                                    duration-300 
                                    hover:shadow-lg
                                    cursor-pointer
                                "
                                >
                                    <div className="relative overflow-hidden aspect-[11/12] bg-gray-50">
                                        <img
                                            src={product.imagePath}
                                            alt={product.productName}
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                        />

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleRemove(product.id);
                                            }}
                                            className="absolute top-3 right-3 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-all duration-300 z-10"
                                            title="Remove from Wishlist"
                                        >
                                            <FiTrash2 size={18} className="text-gray-600 hover:text-red-600" />
                                        </button>
                                    </div>

                                    <div className="p-3 flex flex-col flex-grow">
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <div className="flex items-center gap-1">
                                                <img
                                                    src={product.brandImagePath}
                                                    alt={product.brandName}
                                                    loading="lazy"
                                                    className="w-6 h-6 rounded-full object-contain border border-gray-100 p-0.5"
                                                />
                                                <span className="text-xs text-gray-500 truncate max-w-[80px] font-medium">
                                                    {product.brandName}
                                                </span>
                                            </div>
                                            <p className="text-base font-bold text-gray-900">
                                                ${product.cost.toFixed(2)}
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <h3
                                                className="text-sm font-semibold text-gray-800 tracking-normal hover:text-blue-600 transition truncate"
                                                title={product.productName}
                                            >
                                                {product.productName}
                                            </h3>
                                            <span
                                                className={`text-xs font-semibold ${product.stockAvailable
                                                    ? "text-[#2e83b4]"
                                                    : "text-red-700"
                                                    }`}
                                            >
                                                {product.stockAvailable
                                                    ? "In Stock"
                                                    : "Out of Stock"}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </section>

                {/* 🟢 Modal */}
                {selectedProduct && (
                    <ProductModal
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                        onAddToCart={handleAddToCart}
                        onBuyNow={handleBuyNow}
                    />
                )}
            </Loading>
        </>
    );
}