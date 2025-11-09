// src/components/FormError.jsx
import { AnimatePresence, motion } from "framer-motion";

export default function FormError({ message, center = false }) {
    const errorAnim = {
        initial: { opacity: 0, height: 0, y: -6 },
        animate: { opacity: 1, height: "auto", y: 0 },
        exit: { opacity: 0, height: 0, y: -6 },
        transition: {
            duration: 0.35,
            ease: [0.25, 0.1, 0.25, 1],
            height: { duration: 0.4 },
        },
    };

    return (
        <AnimatePresence mode="wait">
            {message && (
                <motion.div
                    key="formError"
                    {...errorAnim}
                    className={`text-sm text-red-600 mt-2 flex items-center overflow-hidden ${center ? "justify-center text-center" : ""
                        }`}
                >
                    {message}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
