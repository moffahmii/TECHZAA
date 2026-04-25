import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { AppContext } from "../context/AppContext";

/**
 * Cart Component: Manages the shopping cart view, allows quantity adjustments,
 * item removal, and processes the checkout via AppContext.
 */
export default function Cart() {
    const { cartItems, updateQty, removeFromCart, clearCart, user, checkout } = useContext(AppContext);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const navigate = useNavigate();

    /**
     * Calculate Subtotal: Accounts for individual item pricing, 
     * active discounts, and quantities.
     */
    const subtotal = cartItems.reduce((sum, item) => {
        const price = item.discountPercentage > 0 
            ? item.price - (item.price * (item.discountPercentage / 100)) 
            : item.price;
        return sum + price * item.qty;
    }, 0);

    /**
     * Handles the checkout process:
     * Validates user authentication and cart status before finalizing order.
     */
    const handleCheckout = () => {
        if (!user) {
            toast.error("Please login first to complete your order");
            navigate("/login");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Cart is empty");
            return;
        }

        // Execute order processing through Context
        const success = checkout(paymentMethod.toUpperCase());

        if (success) {
            toast.success("Order placed successfully 🎉");
            navigate("/orders");
        } else {
            toast.error("Something went wrong, please try again.");
        }
    };

    // Empty State UI
    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <ShoppingBag size={64} className="text-slate-200 mb-4" />
                <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
                <button
                    onClick={() => navigate("/")}
                    className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold transition-transform hover:scale-105"
                >
                    Start Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-10 px-6 font-sans text-left">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-black mb-10 text-slate-900">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Products List Section */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => {
                             const hasDiscount = item.discountPercentage > 0;
                             const currentPrice = hasDiscount 
                                 ? item.price - (item.price * (item.discountPercentage / 100)) 
                                 : item.price;
                             
                             return (
                                <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="w-20 h-20 object-contain bg-slate-50 rounded-xl"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="text-blue-600 font-black">${currentPrice.toFixed(2)}</span>
                                            {hasDiscount && (
                                                <span className="text-xs text-slate-400 line-through">${item.price}</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl">
                                        <button
                                            onClick={() => updateQty(item.id, item.qty - 1)}
                                            className="p-1 hover:bg-white rounded-md transition-colors"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="font-bold w-6 text-center">{item.qty}</span>
                                        <button
                                            onClick={() => updateQty(item.id, item.qty + 1)}
                                            className="p-1 hover:bg-white rounded-md transition-colors"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>

                                    {/* Remove Item Button */}
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                             )
                        })}
                        <button
                            onClick={clearCart}
                            className="text-red-500 text-sm font-medium mt-4 hover:underline"
                        >
                            Clear All Items
                        </button>
                    </div>

                    {/* Order Summary & Payment Section */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 h-fit">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Shipping</span>
                                <span className="text-green-500 font-bold">FREE</span>
                            </div>
                        </div>

                        <hr className="mb-6 border-slate-100" />

                        {/* Payment Method Selection */}
                        <div className="mb-6 text-left">
                            <h3 className="font-bold mb-3 text-slate-900">Payment Method</h3>
                            <div className="space-y-2">
                                {[
                                    {id: "cod", label: "Cash on Delivery"},
                                    {id: "card", label: "Credit Card"},
                                    {id: "vodafone", label: "Vodafone Cash"}
                                ].map((m) => (
                                    <label key={m.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors">
                                        <input
                                            type="radio"
                                            name="payment"
                                            className="w-4 h-4 accent-blue-600"
                                            checked={paymentMethod === m.id}
                                            onChange={() => setPaymentMethod(m.id)}
                                        />
                                        <span className="text-sm font-bold text-slate-700">{m.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-blue-600/10"
                        >
                            Checkout <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}