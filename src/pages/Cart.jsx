import React, { useState, useEffect } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Cart() {
    const [items, setItems] = useState([]);

    // تحميل البيانات أول ما الصفحة تفتح
    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setItems(savedCart);
    }, []);
    const updateQty = (id, delta) => {
        const newItems = items.map(item => {
            if (item.id === id) {
                return { ...item, qty: Math.max(1, item.qty + delta) };
            }
            return item;
        });
        setItems(newItems);
        localStorage.setItem('cart', JSON.stringify(newItems));
    };
    const removeItem = (id) => {
        const newItems = items.filter(item => item.id !== id);
        setItems(newItems);
        localStorage.setItem('cart', JSON.stringify(newItems));
    };
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <ShoppingBag size={64} className="text-slate-200 mb-4" />
                <h2 className="text-2xl font-bold text-slate-900">سلتك فاضية يا محمد</h2>
                <a href="/" className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">ابدأ التسوق</a>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-10 px-6">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-black text-slate-900 mb-10 text-left">Shopping Cart.</h1>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* قائمة المنتجات */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map(item => (
                            <div key={item.id} className="bg-white p-5 rounded-[2rem] border border-slate-100 flex items-center gap-4 shadow-sm">
                                <img src={item.thumbnail} className="w-20 h-20 object-contain bg-slate-50 rounded-2xl" alt="" />
                                <div className="flex-1 text-left">
                                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                                    <p className="text-blue-600 font-black">${item.price}</p>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl">
                                    <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-white rounded-lg"><Minus size={16}/></button>
                                    <span className="font-bold w-5 text-center">{item.qty}</span>
                                    <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-white rounded-lg"><Plus size={16}/></button>
                                </div>
                                <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* ملخص الحساب */}
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl h-fit sticky top-24">
                        <h2 className="text-xl font-bold mb-6 text-left">Order Summary</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between text-slate-500">
                                <span>Subtotal</span>
                                <span className="font-bold text-slate-900">${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-slate-500">
                                <span>Shipping</span>
                                <span className="text-emerald-500 font-bold">FREE</span>
                            </div>
                            <div className="h-px bg-slate-100 my-4"></div>
                            <div className="flex justify-between items-center mb-8">
                                <span className="text-lg font-bold">Total</span>
                                <span className="text-3xl font-black text-blue-600">${subtotal}</span>
                            </div>
                            <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all">
                                Checkout <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}