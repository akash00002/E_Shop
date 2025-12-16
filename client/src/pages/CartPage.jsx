// src/pages/CartPage.jsx
import { useSelector, useDispatch } from "react-redux";
import { FiTrash2, FiPlus, FiMinus, FiShoppingCart } from "react-icons/fi";
import {
    removeFromCartAndSync,
    increaseQuantityAndSync,
    decreaseQuantityAndSync,
    clearCartAndSync,
    fetchCart
} from "../redux/cartSlice";
import NavBar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

export default function CartPage() {
    const cart = useSelector((state) => state.cart.items);
    const { currentUser } = useAuth();
    const dispatch = useDispatch();

    // Total cost calculation
    const totalAmount = cart.reduce((acc, item) => acc + item.cost * item.quantity, 0).toFixed(2);

    // Handler functions with uid
    const handleRemove = async (productId) => {
        if (!currentUser?.uid) return;
        try {
            await dispatch(removeFromCartAndSync({ uid: currentUser.uid, productId })).unwrap();
        } catch (error) {
            console.error("Error removing item:", error);
        }
    };

    const handleIncrease = async (productId) => {
        if (!currentUser?.uid) return;
        try {
            await dispatch(increaseQuantityAndSync({ uid: currentUser.uid, productId })).unwrap();
        } catch (error) {
            console.error("Error increasing quantity:", error);
        }
    };

    const handleDecrease = async (productId) => {
        if (!currentUser?.uid) return;
        try {
            await dispatch(decreaseQuantityAndSync({ uid: currentUser.uid, productId })).unwrap();
        } catch (error) {
            console.error("Error decreasing quantity:", error);
        }
    };

    const handleClearCart = async () => {
        if (!currentUser?.uid) return;
        try {
            await dispatch(clearCartAndSync(currentUser.uid)).unwrap();
        } catch (error) {
            console.error("Error clearing cart:", error);
        }
    };

    return (
        <Loading fetch={fetchCart} loadingText="Loading your cart...">
            <NavBar />
            <section className="mx-4 md:mx-8 lg:mx-12 my-10 min-h-[70vh]">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="font-bold text-2xl sm:text-3xl text-gray-800 flex items-center gap-2">
                        <FiShoppingCart className="text-[#3199a9] text-3xl" /> Shopping Cart
                    </h2>
                    {cart.length > 0 && (
                        <p className="text-gray-500 text-sm sm:text-base">
                            <span className="font-bold text-gray-700">
                                {cart.length}
                            </span> item
                            {cart.length > 1 ? "s" : ""}
                        </p>
                    )}
                </div>

                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-gray-500">
                        <FiShoppingCart className="text-5xl mb-4 text-gray-300" />
                        <p className="text-lg font-medium">Your cart is empty</p>
                        <p className="text-sm mt-1 text-gray-400">Time to find some treasures!</p>
                        <a
                            href="/"
                            className="mt-6 bg-[#3199a9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#267a86] transition shadow-md"
                        >
                            Continue Shopping
                        </a>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-12 gap-10">
                        {/* Left: Cart Items */}
                        <div className="lg:col-span-8 space-y-5">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white border border-gray-100 rounded-xl shadow-lg p-5 transition-all hover:shadow-xl hover:cursor-pointer"
                                >
                                    {/* Product Details */}
                                    <div className="flex items-center gap-6 w-full md:w-5/12 mb-4 md:mb-0">
                                        <img
                                            src={item.imagePath}
                                            alt={item.productName}
                                            className="w-20 h-20 rounded-lg object-cover bg-gray-50 border border-gray-200"
                                        />
                                        <div className="flex flex-col">
                                            <h3 className="text-lg font-bold text-gray-800 hover:text-[#3199a9] transition truncate max-w-[200px]">
                                                {item.productName}
                                            </h3>
                                            <p className="text-sm text-gray-500 font-medium mt-0.5">{item.brandName}</p>
                                        </div>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center justify-between w-full md:w-3/12">
                                        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                                            <button
                                                onClick={() => handleDecrease(item.id)}
                                                className="px-3 py-2 text-gray-700 hover:bg-gray-100 transition disabled:opacity-30 disabled:cursor-not-allowed"
                                                disabled={item.quantity <= 1}
                                            >
                                                <FiMinus size={16} className="hover:text-[#646768]" />
                                            </button>
                                            <span className="px-4 text-base font-bold text-gray-900 border-x border-gray-200">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => handleIncrease(item.id)}
                                                className="px-3 py-2 text-gray-700 hover:bg-gray-100 transition"
                                            >
                                                <FiPlus size={16} className="hover:text-[#646768]" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Item Subtotal & Remove */}
                                    <div className="flex items-center justify-between w-full md:w-4/12 mt-4 md:mt-0">
                                        <div className="text-right flex-grow">
                                            <p className="text-sm text-gray-500 font-medium">Item Total</p>
                                            <p className="text-2xl font-extrabold text-[#2e83b4] mt-1">
                                                ${(item.cost * item.quantity).toFixed(2)}
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => handleRemove(item.id)}
                                            className="text-red-500 hover:text-red-700 transition p-2 ml-4 hover:cursor-pointer"
                                            title="Remove Item"
                                        >
                                            <FiTrash2 size={24} />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <div className="flex justify-end items-center pb-3">
                                <button
                                    onClick={handleClearCart}
                                    className="text-sm font-medium text-red-500 hover:text-red-700 transition flex items-center gap-1 p-2 rounded-lg hover:bg-red-50 hover:cursor-pointer"
                                >
                                    <FiTrash2 size={16} /> Empty Cart
                                </button>
                            </div>
                        </div>

                        {/* Right: Summary */}
                        <div className="lg:col-span-4">
                            <div className="bg-white border-t-4 border-t-[#3199a9] rounded-xl shadow-2xl p-6 sticky top-20">
                                <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
                                    Order Summary
                                </h3>

                                <div className="flex justify-between text-gray-700 mb-3 text-lg">
                                    <span className="font-medium">Subtotal ({cart.length} items)</span>
                                    <span className="font-semibold">${totalAmount}</span>
                                </div>

                                <div className="flex justify-between text-gray-700 mb-5 text-lg">
                                    <span className="font-medium">Estimated Shipping</span>
                                    <span className="text-green-600 font-bold">FREE</span>
                                </div>

                                <div className="border-t border-gray-300 pt-5">
                                    <div className="flex justify-between text-3xl font-extrabold text-gray-900 mb-6">
                                        <span>Order Total</span>
                                        <span>${totalAmount}</span>
                                    </div>

                                    <button
                                        className="w-full bg-[#3199a9] text-white py-4 rounded-xl font-bold text-xl tracking-wider hover:bg-[#267a86] transition shadow-2xl hover:cursor-pointer"
                                        onClick={() => alert("Proceeding to secure checkout...")}
                                    >
                                        Proceed to Checkout
                                    </button>
                                    <p className="text-xs text-center text-gray-500 mt-3">
                                        Shipping and taxes calculated at checkout.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </Loading>
    );
}