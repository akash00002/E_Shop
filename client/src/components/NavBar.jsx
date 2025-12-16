import {
    FiShoppingCart,
    FiHeart,
    FiSearch,
    FiX,
    FiChevronDown,
} from "react-icons/fi";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useSelector } from "react-redux";
import Logo from "./Logo.jsx";
import LoginBtn from "./LoginBtn.jsx";
import LocationNav from "./LocationNav.jsx";
import CurrentUser from "./CurrentUser.jsx";
import { motion, AnimatePresence } from "framer-motion";
import {
    getSearchHistory,
    saveSearchTerm,
    deleteSearchTerm,
} from "../config/searchService.js";

export default function NavBar() {
    const [search, setSearch] = useState("");
    const [searchHistory, setSearchHistory] = useState([]);
    const [isFocused, setIsFocused] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const wrapperRef = useRef(null);

    // wishlist count
    const wishlistCount =
        useSelector((state) => state.wishlist?.items?.length) || 0;

    // cart count
    const cartCount =
        useSelector((state) =>
            state.cart?.items?.reduce((acc, item) => acc + item.quantity, 0)
        ) || 0;

    // load search history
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
        setMobileSearchOpen(false);
    };

    // click outside search (desktop dropdown)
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

    const handleRemoveTerm = async (termToRemove) => {
        if (!currentUser?.uid) return;
        await deleteSearchTerm(currentUser.uid, termToRemove);
        setSearchHistory((prev) => prev.filter((term) => term !== termToRemove));
    };

    const firstName =
        currentUser?.displayName?.split(" ")[0] ||
        currentUser?.email?.split("@")[0] ||
        "Account";

    return (
        <>
            <LocationNav />
            <nav className="bg-[#feffff] w-full text-white sticky top-0 z-50 border-b border-[#e9edf3]">
                {/* Top row */}
                <div className="flex items-center justify-between px-4 md:px-6 py-3 gap-4">
                    {/* Logo + desktop search */}
                    <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
                        <Logo />

                        {/* Desktop Search Bar */}
                        <div
                            className="relative w-full hidden lg:block"
                            ref={wrapperRef}
                        >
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

                            {/* Desktop Search History Dropdown */}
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
                                                        navigate(
                                                            `/search?q=${encodeURIComponent(term)}`
                                                        );
                                                        setIsFocused(false);
                                                    }}
                                                >
                                                    <div className="flex items-center">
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

                    {/* Right side icons */}
                    <div className="flex items-center gap-3 md:gap-5 text-md font-[500] text-slate-700 flex-shrink-0">
                        {/* Mobile search toggle */}
                        <button
                            className="lg:hidden text-slate-700 hover:text-slate-500 transition-colors hover:cursor-pointer"
                            onClick={() => setMobileSearchOpen((prev) => !prev)}
                        >
                            {mobileSearchOpen ? (
                                <FiX size={22} />
                            ) : (
                                <FiSearch size={22} className="text-[#898b8c]" />
                            )}
                        </button>

                        {/* Cart (always visible) */}
                        <button
                            className="relative flex items-center text-slate-700 hover:text-slate-500 transition-colors hover:cursor-pointer"
                            onClick={() => navigate("/cart")}
                        >
                            <FiShoppingCart
                                size={24}
                                className="text-[#898b8c] hover:text-[#646768]"
                            />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-red-500 text-[10px] rounded-full px-1.5 text-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Wishlist (always visible) */}
                        <button
                            className="relative flex items-center text-slate-700 hover:text-slate-500 transition-colors hover:cursor-pointer"
                            onClick={() => navigate("/wishlist")}
                        >
                            <FiHeart
                                size={24}
                                className="text-[#898b8c] hover:text-[#646768]"
                            />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-red-500 text-[10px] rounded-full px-1.5 text-white">
                                    {wishlistCount}
                                </span>
                            )}
                        </button>

                        {/* Divider + desktop user */}
                        <div className="w-[2px] h-8 bg-[#e3e9ef] opacity-70 hidden lg:block" />

                        {/* Desktop: full CurrentUser / Login */}
                        <div className="hidden lg:block">
                            {currentUser ? (
                                <CurrentUser
                                    currentUser={currentUser}
                                    handleLogout={handleLogout}
                                />
                            ) : (
                                <LoginBtn />
                            )}
                        </div>

                        {/* Mobile: simple account button that opens menu */}
                        <button
                            className="flex items-center gap-1 lg:hidden text-sm text-slate-700 hover:text-slate-500 hover:cursor-pointer"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                        >
                            <span className="max-w-[90px] truncate">{firstName}</span>
                            <FiChevronDown
                                size={18}
                                className={`transition-transform ${mobileMenuOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Mobile search bar */}
                <AnimatePresence>
                    {mobileSearchOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="px-4 pb-3 lg:hidden"
                        >
                            <form onSubmit={handleSearchSubmit}>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search Eshop.in"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full px-4 py-2.5 pr-10 rounded-xl border border-gray-200 placeholder:text-gray-400 text-slate-800 
                      focus:outline-none focus:ring-2 focus:ring-slate-400"
                                    />
                                    <button type="submit">
                                        <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xl" />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Mobile account dropdown (logout / login etc.) */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="px-4 pb-3 pt-2 border-t border-[#e9edf3] bg-[#feffff] lg:hidden"
                        >
                            <div className="flex flex-col gap-2 text-sm text-slate-700">
                                {currentUser ? (
                                    <>
                                        <p className="text-xs text-gray-500 mb-1">
                                            Signed in as <span className="font-medium">{firstName}</span>
                                        </p>
                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                setMobileMenuOpen(false);
                                            }}
                                            className="w-full text-left px-3 py-2 rounded-lg bg-slate-900 text-red-400 font-medium hover:bg-slate-800 transition hover:cursor-pointer"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <div
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                        }}
                                    >
                                        <LoginBtn />
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </>
    );
}
