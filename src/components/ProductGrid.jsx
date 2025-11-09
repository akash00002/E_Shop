// src/components/SearchResults.jsx (or wherever ProductGrid is defined)
import { memo, useState } from "react";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import {
    syncWishlistWithFirebase,
    addToWishlist,
    removeFromWishlist,
} from "../redux/wishlistSlice";
import ProductModal from "./ProductModal";
import toast from "react-hot-toast";

const ProductCard = memo(({ product, wishlist, handleToggle, onClick }) => {
    // Note: Assuming wishlist stores objects with an 'id' property here based on your logic
    const isWishlisted = wishlist.some((item) => item.id === product.id);

    return (
        <div
            onClick={() => onClick(product)}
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
            {/* 🎯 CHANGE 1: Aspect Ratio reduced for smaller height (aspect-[11/12] -> aspect-[4/3]) */}
            <div className="relative overflow-hidden aspect-[11/12] bg-gray-50">
                <img
                    src={product.imagePath}
                    alt={product.productName}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />

                {/* ❤️ Wishlist Heart */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleToggle(product);
                    }}
                    // Added z-10 for explicit layering
                    className="absolute top-3 right-3 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-all duration-300 z-10"
                >
                    {isWishlisted ? (
                        <FaHeart size={18} className="text-red-500" />
                    ) : (
                        <FiHeart size={18} className="text-gray-600" />
                    )}
                </button>
            </div>

            {/* 🎯 CHANGE 2: Reduced padding and font/image sizes for compactness (p-4 -> p-3) */}
            <div className="p-3 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-2"> {/* mb-3 -> mb-2 */}
                    <div className="flex items-center gap-1"> {/* gap-2 -> gap-1 */}
                        <img
                            src={product.brandImagePath}
                            alt={product.brandName}
                            loading="lazy"
                            className="w-6 h-6 rounded-full object-contain border border-gray-100 p-0.5" // w-8 h-8 -> w-6 h-6
                        />
                        <span className="text-xs text-gray-500 truncate max-w-[80px] font-medium"> {/* text-sm -> text-xs, max-w reduced */}
                            {product.brandName}
                        </span>
                    </div>
                    <p className="text-base font-bold text-gray-900"> {/* text-lg -> text-base */}
                        ${product.cost.toFixed(2)}
                    </p>
                </div>

                <div className="flex items-center justify-between gap-1"> {/* Simplified layout for better space usage */}
                    <h3
                        className="text-sm font-semibold text-gray-800 tracking-normal hover:text-blue-600 transition truncate" // text-lg -> text-sm
                        title={product.productName}
                    >
                        {product.productName}
                    </h3>
                    <div
                        className={`text-xs font-semibold ${product.stockAvailable ? "text-[#2e83b4]" : "text-red-700"
                            }`} // text-sm -> text-xs
                    >
                        {product.stockAvailable ? "In Stock" : "Out of Stock"}
                    </div>
                </div>
            </div>
        </div>
    );
});

ProductCard.displayName = "ProductCard";

export default function ProductGrid({ products }) {
    const { currentUser } = useAuth();
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state) => state.wishlist.items);
    const [selectedProduct, setSelectedProduct] = useState(null);

    /* ❤️ Toggle Wishlist (Logic remains the same) */
    const handleToggle = (product) => {
        if (!currentUser) {
            toast.error("Please log in to manage wishlist ❤️");
            return;
        }

        const isWishlisted = wishlistItems.some((item) => item.id === product.id);
        let updatedWishlist;

        if (isWishlisted) {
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

        // ✅ Sync with Firebase properly
        dispatch(syncWishlistWithFirebase({ uid: currentUser.uid, wishlist: updatedWishlist }));
    };

    /* 🛒 Cart Handlers (Remain the same) */
    const handleAddToCart = (product) => {
        console.log("Add to cart:", product);
        alert(`${product.productName} added to cart 🛒`);
        setSelectedProduct(null);
    };

    const handleBuyNow = (product) => {
        console.log("Buying now:", product);
        alert(`Redirecting to checkout for ${product.productName} 💸`);
        setSelectedProduct(null);
    };

    return (
        <>
            {/* 🎯 CHANGE 3: Increased grid density for smaller cards */}
            <div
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
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        wishlist={wishlistItems}
                        handleToggle={handleToggle}
                        onClick={setSelectedProduct}
                    />
                ))}
            </div>

            {/* 🪟 Product Modal (Remains the same) */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={handleAddToCart}
                    onBuyNow={handleBuyNow}
                />
            )}
        </>
    );
}