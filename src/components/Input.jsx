import { motion, AnimatePresence } from "framer-motion";
import { MdError } from "react-icons/md";

export default function Input({
    label,
    type = "text",
    id,
    value,
    onChange,
    placeholder,
    showError = false,
    errorMessage = "",
    inputClasses = "",
}) {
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

    const borderClasses = showError
        ? "border-red-600 ring-1 ring-red-600"
        : "border-gray-300 focus:ring-[#3199a9]";

    return (
        <div className="flex flex-col gap-1">
            {label && (
                <p className="font-semibold text-[17px] text-gray-700">{label}</p>
            )}

            <input
                type={type}
                id={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg bg-gray-100 focus:outline-[#3199a9] focus:ring-2 transition-colors duration-200 ${borderClasses} ${inputClasses}`}
            />

            <AnimatePresence mode="wait">
                {showError && (
                    <motion.p
                        key={`${id}-error`}
                        {...errorAnim}
                        className="text-sm text-red-600 mt-1 flex items-center overflow-hidden"
                    >
                        <MdError className="w-5 h-5 mr-1 shrink-0" />
                        {errorMessage}
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
    );
}
