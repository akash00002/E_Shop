import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./Filter.css";

export default function Filter({
    selectedBrand,
    setSelectedBrand,
    priceRange,
    setPriceRange,
    productsData, // ✅ Accept products as prop instead of importing
}) {
    const [searchTerm, setSearchTerm] = useState("");
    const [isOpen, setIsOpen] = useState(false); // 🔽 mobile dropdown state

    // --- Price calculation correction ---
    const productCosts = productsData.map((p) => Number(p.cost));
    const minPrice = Math.min(...productCosts);
    const maxPrice = Math.max(...productCosts);

    // --- Unique brands ---
    const brands = Array.from(
        new Map(productsData.map((p) => [p.brandName ?? p.brand?.name, p])).values()
    );

    const filteredBrands = brands.filter((product) => {
        const brandName = product.brandName ?? product.brand?.name ?? "";
        return brandName.toLowerCase().includes(searchTerm.toLowerCase());
    });

    // --- Calculate price distribution for graph ---
    const numBuckets = 20;
    const bucketSize = (maxPrice - minPrice) / numBuckets;
    const distribution = Array(numBuckets).fill(0);

    productsData.forEach((p) => {
        const cost = Number(p.cost);
        const bucketIndex = Math.min(
            Math.floor((cost - minPrice) / bucketSize),
            numBuckets - 1
        );
        distribution[bucketIndex]++;
    });

    const maxCount = Math.max(...distribution);

    // --- Helpers to clamp numbers safely ---
    const clamp = (val, a, b) => Math.max(a, Math.min(b, val));
    const toNum = (v) => {
        const n = Number(v);
        return Number.isNaN(n) ? 0 : n;
    };

    // --- Clear all filters ---
    const handleClearFilters = () => {
        setSelectedBrand("");
        setPriceRange([minPrice, maxPrice]);
        setSearchTerm("");
    };

    // Check if any filter is active
    const hasActiveFilters =
        selectedBrand !== "" ||
        priceRange[0] !== minPrice ||
        priceRange[1] !== maxPrice;

    // --- Range handlers ---
    const handleMinSlider = (e) => {
        const raw = toNum(e.target.value);
        const newMin = Math.min(raw, priceRange[1] - 1);
        setPriceRange([newMin, priceRange[1]]);
    };

    const handleMaxSlider = (e) => {
        const raw = toNum(e.target.value);
        const newMax = Math.max(raw, priceRange[0] + 1);
        setPriceRange([priceRange[0], newMax]);
    };

    // --- Manual input handlers ---
    const handleMinInput = (e) => {
        const raw = toNum(e.target.value);
        const newMin = clamp(raw, minPrice, priceRange[1] - 1);
        setPriceRange([newMin, priceRange[1]]);
    };

    const handleMaxInput = (e) => {
        const raw = toNum(e.target.value);
        const newMax = clamp(raw, priceRange[0] + 1, maxPrice);
        setPriceRange([priceRange[0], newMax]);
    };

    // percentages for filled bar
    const leftPercent =
        ((priceRange[0] - minPrice) / (maxPrice - minPrice)) * 100;
    const rightPercent =
        100 - ((priceRange[1] - minPrice) / (maxPrice - minPrice)) * 100;

    // Dynamic z-index: min slider goes on top when it's closer to max value
    const minSliderZIndex =
        priceRange[0] > (minPrice + maxPrice) / 2 ? 40 : 30;
    const maxSliderZIndex =
        priceRange[0] > (minPrice + maxPrice) / 2 ? 30 : 40;

    return (
        <aside
            className="
        w-full lg:w-[20%] 
        bg-[#efecec] rounded-xl 
        pt-2 lg:pt-4 
        self-start 
        lg:sticky lg:top-20
      "
        >
            {/* 🔽 Mobile: Filter toggle button */}
            <div className="lg:hidden px-3 pb-2">
                <button
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="
            w-full flex items-center justify-between 
            px-4 py-2.5 
            rounded-xl 
            bg-white 
            text-sm font-medium 
            shadow-sm 
            hover:bg-gray-50 
            transition
          "
                >
                    <span className="text-[15px]">Filters</span>
                    <span className="text-xs text-gray-500">
                        {hasActiveFilters ? "Applied • " : ""}
                        {isOpen ? "Hide ▲" : "Show ▼"}
                    </span>
                </button>
            </div>

            {/* 🔁 Content: dropdown on mobile, always visible on lg */}
            <div className={`${isOpen ? "block" : "hidden"} lg:block`}>
                {/* Header with Clear Filter button */}
                <div className="flex items-center justify-between px-4 py-2">
                    <p className="text-[19px] font-normal tracking-normal md:hidden sm:hidden">Filter</p>
                    {hasActiveFilters && (
                        <button
                            onClick={handleClearFilters}
                            className="flex items-center gap-1 text-sm text-[#3199a9] hover:text-[#267d8a] transition-colors font-bold hover:cursor-pointer"
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                <div className="mx-1 mb-1 px-3 py-4 rounded-xl bg-white">
                    {/* Brand */}
                    <p className="text-[16px] font-medium pl-1 mb-2">Brand</p>

                    <div className="relative w-full mb-3">
                        <input
                            type="text"
                            placeholder="Search brand..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-2.5 pr-10 rounded-xl border bg-[#efecec] border-gray-200 placeholder:text-gray-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                        />
                        <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xl pointer-events-none" />
                    </div>

                    <div className="max-h-56 overflow-auto space-y-3 mb-6">
                        {filteredBrands.map((product) => {
                            const brandName = product.brandName ?? product.brand?.name;
                            const brandImg = product.brandImagePath;

                            return (
                                <div
                                    key={brandName}
                                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition 
                    ${selectedBrand === brandName
                                            ? "bg-[#dfeef3]"
                                            : "hover:bg-gray-100"
                                        }`}
                                    onClick={() =>
                                        setSelectedBrand(
                                            selectedBrand === brandName ? "" : brandName
                                        )
                                    }
                                >
                                    {brandImg ? (
                                        <img
                                            src={brandImg}
                                            alt={brandName}
                                            className="w-8 h-8 rounded-full object-contain"
                                        />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-gray-200" />
                                    )}

                                    <span className="text-sm text-gray-700 truncate">
                                        {brandName}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="pt-3 mx-1 mb-2 px-3 py-4 rounded-xl bg-white">
                    <p className="text-[16px] font-medium pl-1 mb-2">Price Range</p>

                    {/* Price Distribution Graph */}
                    <div className="mb-4 px-1">
                        <div className="flex items-end justify-between h-16 gap-[2px]">
                            {distribution.map((count, index) => {
                                const barHeight = maxCount > 0 ? (count / maxCount) * 100 : 0;
                                const bucketStart = minPrice + index * bucketSize;
                                const bucketEnd = bucketStart + bucketSize;

                                const isInRange =
                                    bucketEnd >= priceRange[0] && bucketStart <= priceRange[1];

                                return (
                                    <div
                                        key={index}
                                        className="flex-1 rounded-t transition-all duration-200"
                                        style={{
                                            height: `${barHeight}%`,
                                            backgroundColor: isInRange ? "#3199a9" : "#d1d5db",
                                            minHeight: count > 0 ? "4px" : "0px",
                                        }}
                                        title={`$${bucketStart.toFixed(
                                            0
                                        )} - $${bucketEnd.toFixed(0)}: ${count} products`}
                                    />
                                );
                            })}
                        </div>
                        <div className="text-xs text-gray-500 flex justify-between mt-1">
                            <span>${minPrice.toFixed(0)}</span>
                            <span>${maxPrice.toFixed(0)}</span>
                        </div>
                    </div>

                    {/* slider container */}
                    <div className="px-3 mb-6">
                        <div className="relative h-2 bg-gray-200 rounded-full">
                            {/* active bar */}
                            <div
                                className="absolute h-full bg-[#3199a9] rounded-full"
                                style={{ left: `${leftPercent}%`, right: `${rightPercent}%` }}
                            />

                            {/* min slider */}
                            <input
                                type="range"
                                min={minPrice}
                                max={maxPrice}
                                step="0.01"
                                value={priceRange[0]}
                                onChange={handleMinSlider}
                                className="range-slider absolute w-full h-2 appearance-none bg-transparent cursor-pointer"
                                style={{ zIndex: minSliderZIndex }}
                            />

                            {/* max slider */}
                            <input
                                type="range"
                                min={minPrice}
                                max={maxPrice}
                                step="0.01"
                                value={priceRange[1]}
                                onChange={handleMaxSlider}
                                className="range-slider absolute w-full h-2 appearance-none bg-transparent cursor-pointer"
                                style={{ zIndex: maxSliderZIndex }}
                            />
                        </div>
                    </div>

                    {/* manual inputs */}
                    <div className="flex justify-between items-center gap-3 px-1">
                        <div className="flex flex-col items-start">
                            <input
                                type="number"
                                value={Math.round(priceRange[0])}
                                min={minPrice}
                                max={priceRange[1] - 1}
                                onChange={handleMinInput}
                                className="w-30 px-2 py-3 border-2 text-[18px] border-[#e6e2e2] rounded-md focus:ring-2 focus:ring-[#3199a9] outline-none"
                            />
                        </div>
                        <span className="text-[#e6e2e2] text-2xl font-light pb-1">—</span>
                        <div className="flex flex-col items-start">
                            <input
                                type="number"
                                value={Math.round(priceRange[1])}
                                min={priceRange[0] + 1}
                                max={maxPrice}
                                onChange={handleMaxInput}
                                className="w-30 px-2 py-3 text-[18px] border-2 border-[#e6e2e2] rounded-md focus:ring-2 focus:ring-[#3199a9] outline-none"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
