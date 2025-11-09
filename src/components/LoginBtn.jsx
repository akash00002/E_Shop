import { useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import { FiUser, FiChevronDown } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginBtn() {
    const [open, setOpen] = useState(false);
    const [hover, setHover] = useState(false);
    const timeoutRef = useRef(null);

    const handleMouseEnter = () => {
        clearTimeout(timeoutRef.current);
        setOpen(true);
        setHover(true);
    };

    const handleMouseLeave = () => {
        setHover(false);
        timeoutRef.current = setTimeout(() => {
            setOpen(false);
        }, 100);
    };

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* --- Login Button --- */}
            <motion.div
                animate={{
                    backgroundColor: open || hover ? "#3199a9" : "transparent",
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="rounded-xl "

            >
                <NavLink to="/login" className="flex items-center gap-1 px-4 py-2.5 transition cursor-pointer">
                    <FiUser
                        size={26}
                        className={`transition-colors duration-300 ${open || hover ? "text-white" : "text-[#898b8c]"
                            }`}
                    />
                    <span
                        className={`text-lg items-center font-medium transition-colors duration-300 ${open || hover ? "text-white" : "text-[#898b8c]"
                            }`}
                    >
                        Login
                    </span>

                    {/* --- Animated Arrow --- */}
                    <motion.div
                        animate={{ rotate: open || hover ? 180 : 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        <FiChevronDown
                            size={20}
                            className={`transition-colors duration-300 ${open || hover ? "text-white" : "text-[#898b8c]"
                                }`}
                        />
                    </motion.div>
                </NavLink>

            </motion.div>

            {/* --- Dropdown (Position Fixed) --- */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute right-0 mt-3 w-48 bg-[#071222] rounded-xl shadow-lg text-slate-200 z-50"
                    >
                        <div className="p-3 text-sm text-center border-b border-slate-600">
                            <span>New to Eshop?</span>
                        </div>
                        <NavLink
                            to="/signup"
                            onClick={() => setOpen(false)}
                            className="block text-center text-[#38bdf8] font-semibold py-2 hover:bg-[#29384d] rounded-b-xl"
                        >
                            Sign Up
                        </NavLink>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
