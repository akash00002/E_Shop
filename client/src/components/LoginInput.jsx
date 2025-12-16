import { motion, AnimatePresence } from "framer-motion";
import { MdError } from "react-icons/md";

export default function LoginInput({
    email,
    password,
    handleEmailChange,
    handlePassChange,
    handleChangeEmail,
    isEmailWrong,
    isPassWrong,
    emailSubmitted,
    direction,
}) {
    const inputVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            x: direction < 0 ? 100 : -100,
            opacity: 0,
        }),
    };

    const emailErrorClasses = isEmailWrong
        ? "border-red-600 ring-1 ring-red-600"
        : "border-gray-300 focus:ring-[#3199a9]";
    const passErrorClasses = isPassWrong
        ? "border-red-600 ring-1 ring-red-600"
        : "border-gray-300 focus:ring-[#3199a9]";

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
        <div className="flex flex-col gap-3 relative overflow-hidden pb-1 px-1">
            <AnimatePresence mode="wait" custom={direction}>
                {!emailSubmitted ? (
                    <motion.div
                        key="email"
                        custom={direction}
                        variants={inputVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "tween", ease: "anticipate", duration: 0.5 }}
                        className="w-full"
                    >
                        <p className="font-semibold text-[17px] text-gray-700">
                            Enter your email
                        </p>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={handleEmailChange}
                            placeholder="you@example.com"
                            className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg focus:outline-none focus:ring-2 ${emailErrorClasses} transition-colors duration-200`}
                        />

                        <AnimatePresence mode="wait">
                            {isEmailWrong && (
                                <motion.p
                                    key="emailError"
                                    {...errorAnim}
                                    className="text-sm text-red-600 mt-1 flex items-center overflow-hidden"
                                >
                                    <MdError className="w-5 h-5 mr-1 shrink-0" />
                                    Please enter a valid email.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        key="password"
                        custom={direction}
                        variants={inputVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "tween", ease: "anticipate", duration: 0.5 }}
                        className="w-full"
                    >
                        <div className="flex justify-between items-center">
                            <p className="font-semibold text-[17px] text-gray-700">
                                Enter your password
                            </p>
                            <button
                                type="button"
                                onClick={handleChangeEmail}
                                className="text-sm text-[#3199a9] hover:cursor-pointer hover:underline font-semibold"
                            >
                                Change Email
                            </button>
                        </div>

                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={handlePassChange}
                            placeholder="At least 6 characters"
                            className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg focus:outline-none focus:ring-2 ${passErrorClasses} transition-colors duration-200`}
                        />

                        <AnimatePresence mode="wait">
                            {isPassWrong && (
                                <motion.p
                                    key="passwordError"
                                    {...errorAnim}
                                    className="text-sm text-red-600 mt-1 flex items-center overflow-hidden"
                                >
                                    <MdError className="w-5 h-5 mr-1 shrink-0" />
                                    Password must be at least 6 characters.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
