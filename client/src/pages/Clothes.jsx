// src/components/Clothes.jsx
import ProductsPage from "../components/ProductPage";
import productsData from "../productData/Clothes_Data.json";

export default function Clothes() {
    return (
        <ProductsPage
            productsData={productsData}
            pageTitle="Clothes"
            breadcrumbPath="Clothes"
        />
    );
}