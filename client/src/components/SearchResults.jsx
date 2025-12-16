// src/components/SearchResults.jsx
// ✅ Fixed: No more blinking - proper dependency management

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getAllProducts } from "../config/productConfig";
import ProductGrid from "./ProductGrid";
import NavBar from "./NavBar";
import Loading from "./Loading";

export default function SearchResults() {
    const { search } = useLocation();
    const query = new URLSearchParams(search).get("q")?.toLowerCase() || "";
    const [results, setResults] = useState([]);
    const [filteredResults, setFilteredResults] = useState([]);
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [sortBy, setSortBy] = useState("relevance");
    const [isSearching, setIsSearching] = useState(true);

    // ✅ Search products only when query changes
    useEffect(() => {
        setIsSearching(true);
        const timer = setTimeout(() => {
            const keywords = query.split(" ").filter(Boolean);
            const allProducts = getAllProducts();

            const filtered = allProducts.filter((p) => {
                const categoryString = Array.isArray(p.category)
                    ? p.category.join(" ")
                    : (p.category || "");

                const combined = `${p.brandName} ${p.productName} ${categoryString}`.toLowerCase();

                return keywords.every((word) => combined.includes(word));
            });

            setResults(filtered);
            setIsSearching(false);
        }, 700);

        return () => clearTimeout(timer);
    }, [query]);

    // ✅ Apply filters whenever category, sort, or results change
    useEffect(() => {
        let filtered = [...results];

        // Apply category filter
        if (categoryFilter !== "all") {
            filtered = filtered.filter(p => {
                if (Array.isArray(p.category)) {
                    return p.category.includes(categoryFilter);
                }
                return p.category === categoryFilter;
            });
        }

        // Apply sorting
        switch (sortBy) {
            case "price-low":
                filtered.sort((a, b) => a.cost - b.cost);
                break;
            case "price-high":
                filtered.sort((a, b) => b.cost - a.cost);
                break;
            case "name-az":
                filtered.sort((a, b) => a.productName.localeCompare(b.productName));
                break;
            case "name-za":
                filtered.sort((a, b) => b.productName.localeCompare(a.productName));
                break;
            default:
                // relevance (original order)
                break;
        }

        setFilteredResults(filtered);
    }, [categoryFilter, sortBy, results]);

    // ✅ Get unique categories from results
    const getCategories = () => {
        const categories = new Set();
        results.forEach(product => {
            if (Array.isArray(product.category)) {
                product.category.forEach(cat => categories.add(cat));
            } else if (product.category) {
                categories.add(product.category);
            }
        });
        return Array.from(categories);
    };

    // Custom loading logic wrapper
    const searchProducts = () => {
        return new Promise((resolve) => {
            // Wait for the search to complete
            const checkInterval = setInterval(() => {
                if (!isSearching) {
                    clearInterval(checkInterval);
                    resolve();
                }
            }, 100);
        });
    };

    return (
        <Loading
            customLogic={searchProducts}
            loadingText="Searching products..."
            showNavBar={true}
        >
            <NavBar />
            <div className="w-[95vw] mx-auto my-10">
                <h2 className="font-bold text-2xl sm:text-3xl mb-4 text-center sm:text-left">
                    Search Results for <span className="text-[#3199a9]">"{query}"</span>
                </h2>

                {results.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[40vh] text-gray-500">
                        <p className="text-xl font-semibold">No results found for "{query}"</p>
                        <p className="text-sm mt-2">Try a different keyword or brand.</p>
                    </div>
                ) : (
                    <>
                        {/* Results Count & Filters */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <p className="text-gray-600">
                                Found <span className="font-bold text-gray-800">{filteredResults.length}</span> result{filteredResults.length > 1 ? 's' : ''}
                                {categoryFilter !== "all" && <span className="text-sm"> in {categoryFilter}</span>}
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {/* Category Filter */}
                                {getCategories().length > 0 && (
                                    <div className="flex items-center gap-2">
                                        <label className="text-sm font-medium text-gray-700">Category:</label>
                                        <select
                                            value={categoryFilter}
                                            onChange={(e) => setCategoryFilter(e.target.value)}
                                            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#3199a9] focus:border-transparent outline-none"
                                        >
                                            <option value="all">All Categories</option>
                                            {getCategories().map(cat => (
                                                <option key={cat} value={cat}>
                                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                {/* Sort Filter */}
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-medium text-gray-700">Sort by:</label>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#3199a9] focus:border-transparent outline-none"
                                    >
                                        <option value="relevance">Relevance</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="name-az">Name: A-Z</option>
                                        <option value="name-za">Name: Z-A</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters Display */}
                        {(categoryFilter !== "all" || sortBy !== "relevance") && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {categoryFilter !== "all" && (
                                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#3199a9]/10 text-[#3199a9] rounded-full text-sm font-medium">
                                        Category: {categoryFilter}
                                        <button
                                            onClick={() => setCategoryFilter("all")}
                                            className="hover:bg-[#3199a9]/20 rounded-full p-0.5"
                                        >
                                            ✕
                                        </button>
                                    </span>
                                )}
                                {sortBy !== "relevance" && (
                                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                        Sort: {sortBy.replace("-", " ")}
                                        <button
                                            onClick={() => setSortBy("relevance")}
                                            className="hover:bg-gray-200 rounded-full p-0.5"
                                        >
                                            ✕
                                        </button>
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Product Grid */}
                        {filteredResults.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-[30vh] text-gray-500">
                                <p className="text-lg font-semibold">No products match your filters</p>
                                <button
                                    onClick={() => {
                                        setCategoryFilter("all");
                                        setSortBy("relevance");
                                    }}
                                    className="mt-4 text-[#3199a9] hover:underline font-medium"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <ProductGrid products={filteredResults} />
                        )}
                    </>
                )}
            </div>
        </Loading>
    );
}