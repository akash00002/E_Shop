import ProductsPage from "../components/ProductPage";
import productsData from "../productData/Watch_Data.json";

export default function Clothes() {
    return (
        <ProductsPage
            productsData={productsData}
            pageTitle="Watches"
            breadcrumbPath="Watches"
        />
    );
}