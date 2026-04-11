import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
// استيراد AppContext الموحد
import { AppContext } from "../context/AppContext";

export default function Cart() {
    // استخدام AppContext لجلب البيانات والدوال
    const { cartItems, updateQty, removeFromCart, clearCart, user } = useContext(AppContext);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const navigate = useNavigate();

    // حساب المجموع الكلي
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const handleCheckout = () => {
        // التحقق من وجود مستخدم (باستخدام البيانات من الـ Context مباشرة)
        if (!user) {
            toast.error("Please login first");
            navigate("/login");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Cart is empty");
            return;
        }

        const order = {
            id: Date.now(),
            userId: user.email,
            items: cartItems,
            total: subtotal,
            paymentMethod,
            status: "pending",
            createdAt: new Date().toISOString(),
        };

        const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];
        localStorage.setItem(
            "orders",
            JSON.stringify([order, ...oldOrders])
        );

        clearCart(); // تفريغ السلة من الـ Context والـ LocalStorage
        toast.success("Order placed successfully 🎉");
        navigate("/orders");
    };

    // حالة السلة الفارغة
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
        <div className="min-h-screen bg-slate-50 pt-20 pb-10 px-6">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-black mb-10 text-slate-900">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* قائمة المنتجات */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="w-20 h-20 object-contain bg-slate-50 rounded-xl"
                                />
                                <div className="flex-1">
                                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                                    <p className="text-blue-600 font-black">${item.price}</p>
                                </div>

                                {/* التحكم في الكمية */}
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

                                {/* زر الحذف */}
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-slate-400 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                        <button
                            onClick={clearCart}
                            className="text-red-500 text-sm font-medium mt-4 hover:underline"
                        >
                            Clear Cart
                        </button>
                    </div>

                    {/* ملخص الطلب */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 h-fit">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span className="font-bold text-slate-900">${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Shipping</span>
                                <span className="text-green-500 font-bold">FREE</span>
                            </div>
                        </div>

                        <hr className="mb-6 border-slate-100" />

                        <div className="mb-6">
                            <h3 className="font-bold mb-3 text-slate-900">Payment Method</h3>
                            <div className="space-y-2">
                                {["cod", "card", "vodafone"].map((m) => (
                                    <label key={m} className="flex items-center gap-3 p-3 rounded-xl border border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors">
                                        <input
                                            type="radio"
                                            name="payment"
                                            className="w-4 h-4 accent-blue-600"
                                            checked={paymentMethod === m}
                                            onChange={() => setPaymentMethod(m)}
                                        />
                                        <span className="text-sm font-bold text-slate-700">{m.toUpperCase()}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all active:scale-95"
                        >
                            Checkout <ArrowRight size={18} />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}