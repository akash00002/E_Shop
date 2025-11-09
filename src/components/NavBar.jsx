import { FiShoppingCart, FiHeart, FiSearch, FiX } from "react-icons/fi";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSelector } from "react-redux";
import Logo from "./Logo";
import LoginBtn from "./LoginBtn";
import LocationNav from "./LocationNav";
import CurrentUser from "./CurrentUser";
import { motion, AnimatePresence } from "framer-motion";
import { getSearchHistory, saveSearchTerm, deleteSearchTerm } from "../config/searchService.js";

export default function NavBar() {
    const [search, setSearch] = useState("");
    const [searchHistory, setSearchHistory] = useState([]);
    const [isFocused, setIsFocused] = useState(false);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const wrapperRef = useRef(null);

    // ✅ Get wishlist count from Redux
    const wishlistCount = useSelector((state) => state.wishlist?.items?.length || 0);

    const cartCount = useSelector((state) =>
        state.cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0
    );

    // Load user search history in real-time
    useEffect(() => {
        if (currentUser?.uid) {
            getSearchHistory(currentUser.uid, setSearchHistory);
        }
    }, [currentUser]);

    const handleSearchSubmit = async (e) => {
        e.preventDefault();
        if (!search.trim() || !currentUser?.uid) return;
        await saveSearchTerm(currentUser.uid, search);
        navigate(`/search?q=${encodeURIComponent(search.trim())}`);
        setIsFocused(false);
    };

    // Hide dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsFocused(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (err) {
            console.error("Failed to log out", err);
        }
    };

    // Remove individual search history item
    const handleRemoveTerm = async (termToRemove) => {
        if (!currentUser?.uid) return;
        await deleteSearchTerm(currentUser.uid, termToRemove);
        setSearchHistory((prev) => prev.filter((term) => term !== termToRemove));
    };

    return (
        <>
            <LocationNav />
            <nav className="bg-[#feffff] w-full text-white sticky top-0 z-50">
                <div className="flex items-center px-4 md:px-6 py-4 gap-6">
                    {/* Logo + Search */}
                    <div className="flex-shrink-0 flex items-center gap-6 flex-1 min-w-0">
                        <Logo />

                        {/* Search Bar */}
                        <div className="relative w-full hidden lg:block" ref={wrapperRef}>
                            <form onSubmit={handleSearchSubmit}>
                                <input
                                    type="text"
                                    placeholder="Search Eshop.in"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onFocus={() => setIsFocused(true)}
                                    className="w-full px-4 py-2.5 pr-10 rounded-xl border border-gray-200 placeholder:text-gray-400 text-slate-800 
                                focus:outline-none focus:ring-2 focus:ring-slate-400"
                                />
                                <button type="submit">
                                    <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-2xl" />
                                </button>
                            </form>

                            {/* Dropdown: Search History */}
                            <AnimatePresence>
                                {isFocused && searchHistory.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -5 }}
                                        transition={{ duration: 0.25 }}
                                        className="absolute top-[105%] left-0 w-full bg-white border border-gray-200 rounded-xl shadow-md z-50"
                                    >
                                        <p className="text-gray-500 text-sm font-semibold px-4 py-2 border-b border-slate-200">
                                            Recent Searches
                                        </p>
                                        <ul className="max-h-60 overflow-auto">
                                            {searchHistory.map((term, i) => (
                                                <li
                                                    key={i}
                                                    className="flex justify-between items-center px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer text-sm"
                                                    onClick={() => {
                                                        setSearch(term);
                                                        navigate(`/search?q=${encodeURIComponent(term)}`);
                                                        setIsFocused(false);
                                                    }}
                                                >
                                                    <div
                                                        className="flex items-center"

                                                    >
                                                        <FiSearch className="inline-block mr-2 text-gray-500" />
                                                        {term}
                                                    </div>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRemoveTerm(term);
                                                        }}
                                                        className="text-gray-400 hover:text-red-500 transition-colors hover:cursor-pointer"
                                                    >
                                                        <FiX size={16} />
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-4 md:gap-6 text-md font-[500] text-slate-700 flex-shrink-0">
                        {/* Cart Button */}
                        <button className="relative flex items-center gap-1 text-slate-700 hover:text-slate-500 transition-colors"
                            onClick={() => navigate("/cart")}
                        >
                            <FiShoppingCart size={26} className="text-[#898b8c]" />
                            {cartCount > 0 &&
                                <span className="absolute -top-1 -right-2 bg-red-500 text-xs rounded-full px-1.5 text-white">
                                    {cartCount}
                                </span>
                            }
                        </button>

                        {/* Wishlist Button (live count from Redux) */}
                        <button
                            className="relative flex items-center gap-1 text-slate-700 hover:text-slate-500 transition-colors hover:cursor-pointer"
                            onClick={() => navigate("/wishlist")}
                        >
                            <FiHeart size={26} className="text-[#898b8c] hover:text-[#646768]" />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-red-500 text-xs rounded-full px-1.5 text-white transition-all duration-300">
                                    {wishlistCount}
                                </span>
                            )}
                        </button>

                        {/* Divider */}
                        <div className="w-[2px] h-10 bg-[#e3e9ef] opacity-70 hidden lg:block"></div>

                        {currentUser ? (
                            <CurrentUser currentUser={currentUser} handleLogout={handleLogout} />
                        ) : (
                            <LoginBtn />
                        )}
                    </div>
                </div>
            </nav>
        </>
    );
}
