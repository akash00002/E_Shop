import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

export default function CurrentUser({ currentUser, handleLogout }) {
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

    const username = currentUser.displayName
        ? currentUser.displayName.split(" ")[0] + " " + currentUser.displayName.split(" ")[1]
        : currentUser.email.split("@")[0];

    return (
        <div
            className="relative flex flex-col items-center text-center select-none hover:cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* --- Top: Welcome text --- */}
            <div className="flex items-center justify-center gap-2">
                <div className="flex flex-col items-center leading-tight justify-start tracking-normal">
                    <span className="font-medium items-center text-[#898b8c] gap-2 ">Welcome Back!</span>

                    <motion.div
                        animate={{
                            color: open || hover ? "#3199a9" : "#1e293b",
                        }}
                        transition={{ duration: 0.4 }}
                        className="flex items-center gap-1 text-lg font-semibold cursor-pointer"
                    >
                        {username}

                    </motion.div>
                </div>

                <motion.div
                    animate={{ rotate: open || hover ? 180 : 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <FiChevronDown size={20} className="text-[#1e293b]" />
                </motion.div>
            </div>

            {/* --- Dropdown --- */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="absolute top-full mt-3 w-40 bg-[#071222] rounded-xl shadow-lg text-slate-200 z-50 "
                    >
                        <button
                            onClick={handleLogout}
                            className="w-full text-center py-2 font-semibold text-red-400 hover:bg-[#0f2950] rounded-xl transition hover:cursor-pointer"
                        >
                            Logout
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
