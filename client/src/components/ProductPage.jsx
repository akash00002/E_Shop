// src/components/ProductsPage.jsx
import { useState, useMemo, useEffect } from "react";
import { NavLink } from "react-router-dom";
import NavBar from "./NavBar";
import { FiChevronDown, FiLoader } from "react-icons/fi";
import ProductGrid from "./ProductGrid";
import Filter from "./Filter";
import { motion } from "framer-motion";

export default function ProductsPage({
    productsData,
    pageTitle = "Products",
    breadcrumbPath = "Products"
}) {
    // --- Extract numeric price range ---
    const prices = useMemo(() => productsData.map((p) => Number(p.cost)), [productsData]);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    // --- States ---
    const [selectedBrand, setSelectedBrand] = useState("");
    const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [sortBy, setSortBy] = useState("relevance");

    // --- Initial load only ---
    useEffect(() => {
        const timer = setTimeout(() => {
            setFilteredProducts(productsData);
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [productsData]);

    // --- Filter logic (instant, no loading) ---
    useEffect(() => {
        // Skip filtering during initial load
        if (isLoading) return;

        const newFiltered = productsData.filter((p) => {
            const cost = Number(p.cost);
            const brandName = (p.brandName ?? p.brand?.name ?? "").toLowerCase();
            const selected = selectedBrand.toLowerCase();

            const brandMatch = !selectedBrand || brandName === selected;
            const priceMatch = cost >= priceRange[0] && cost <= priceRange[1];
            return brandMatch && priceMatch;
        });

        setFilteredProducts(newFiltered);
    }, [selectedBrand, priceRange, isLoading, productsData]);

    return (
        <>
            <NavBar />

            <section className="mx-4 md:mx-8 lg:mx-12 my-2">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-6">
                    <NavLink
                        to="/"
                        className="text-[#3199a9] font-semibold tracking-normal hover:text-[#267a86] transition-colors duration-300"
                    >
                        Home
                    </NavLink>

                    <FiChevronDown
                        size={15}
                        className="text-[#3199a9] -rotate-90"
                    />

                    <p className="font-medium text-[#575f6c] tracking-normal">
                        {breadcrumbPath}
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 items-start">
                    {/* Sidebar Filter - Always Visible */}
                    <Filter
                        selectedBrand={selectedBrand}
                        setSelectedBrand={setSelectedBrand}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        productsData={productsData}
                        categoryFilter={categoryFilter}          // ✅ NEW
                        setCategoryFilter={setCategoryFilter}    // ✅ NEW
                        sortBy={sortBy}                          // ✅ NEW
                        setSortBy={setSortBy}                    // ✅ NEW
                    />

                    {/* Product Grid or Loader (Only Products Area) */}
                    <main className="w-full lg:w-[80%] min-h-[50vh]">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                >
                                    <FiLoader size={40} className="text-[#3199a9]" />
                                </motion.div>
                                <p className="text-gray-500 font-medium text-lg">
                                    Loading {pageTitle.toLowerCase()}...
                                </p>
                            </div>
                        ) : (
                            <>
                                <ProductGrid products={filteredProducts} />
                                {filteredProducts.length === 0 && (
                                    <p className="text-center text-gray-500 mt-8">
                                        No products match your filters.
                                    </p>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </section>
        </>
    );
}