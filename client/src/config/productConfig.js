// src/config/productConfig.js
// ✅ CENTRALIZED PRODUCT DATA CONFIGURATION
// Add new product categories here - just 2 lines per category!

import clothesData from "../productData/Clothes_Data.json";
import watchesData from "../productData/Watch_Data.json";
// 👇 ADD NEW IMPORTS HERE
// import shoesData from "../productData/Shoes_Data.json";
// import accessoriesData from "../productData/Accessories_Data.json";
// import bagsData from "../productData/Bags_Data.json";
// import jewelryData from "../productData/Jewelry_Data.json";

// ✅ Export all products combined
export const getAllProducts = () => {
    return [
        ...clothesData,
        ...watchesData,
        // 👇 ADD NEW DATA HERE
        // ...shoesData,
        // ...accessoriesData,
        // ...bagsData,
        // ...jewelryData,
    ];
};

// ✅ Export individual categories (if needed elsewhere)
export const productCategories = {
    clothes: clothesData,
    watches: watchesData,
    // 👇 ADD NEW CATEGORIES HERE
    // shoes: shoesData,
    // accessories: accessoriesData,
    // bags: bagsData,
    // jewelry: jewelryData,
};

// ✅ Get products by category name
export const getProductsByCategory = (categoryName) => {
    return productCategories[categoryName] || [];
};

// ✅ Export default
export default {
    getAllProducts,
    productCategories,
    getProductsByCategory,
};