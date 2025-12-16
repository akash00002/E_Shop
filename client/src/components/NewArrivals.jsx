import { useMemo } from "react";
import productsData from "../productData/NewArrival.json";
import ProductGrid from "./ProductGrid";

export default function NewArrivals() {
    // Limit to first 8 products for performance (adjust as needed)
    const limitedProducts = useMemo(() => productsData.slice(0, 6), []);

    return (
        <div className="w-[95vw] mx-auto my-16">
            {/* Heading */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-5 sm:mb-10">
                <h2 className="font-bold text-2xl sm:text-3xl text-center sm:text-left">
                    New Arrivals
                </h2>

                <button className="
                    text-[#3199a9] 
                    font-semibold 
                    tracking-normal 
                    mt-10 sm:mt-0 
                    hover:text-[#267a86] 
                    transition-colors 
                    duration-300
                ">
                    See All
                </button>
            </div>

            <ProductGrid products={limitedProducts} />
        </div>
    );
}