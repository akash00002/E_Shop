import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { FiLoader } from "react-icons/fi";
import NavBar from "./NavBar";

export default function Loading({
    fetch,
    loadingText,
    children,
    showNavBar = true,
    customLogic = null // For custom async operations like search
}) {
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();
    const dispatch = useDispatch();

    useEffect(() => {
        const loadData = async () => {
            try {
                // If customLogic is provided, use that instead
                if (customLogic) {
                    await customLogic();
                    setLoading(false);
                    return;
                }

                // Otherwise use Firebase fetch with currentUser
                if (currentUser?.uid && typeof fetch === 'function') {
                    await dispatch(fetch(currentUser.uid)).unwrap();
                    console.log(`${loadingText} - Data fetched successfully`);
                } else if (!currentUser?.uid) {
                    console.log("No user logged in, skipping fetch");
                }
            } catch (error) {
                console.error(`${loadingText} - Error:`, error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [currentUser, dispatch, fetch, loadingText, customLogic]);

    if (loading) {
        return (
            <>
                {showNavBar && <NavBar />}
                <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                        <FiLoader size={40} className="text-[#3199a9]" />
                    </motion.div>
                    <p className="text-gray-500 font-medium text-lg">{loadingText}</p>
                </div>
            </>
        );
    }

    return <>{children}</>;
}