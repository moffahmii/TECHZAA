import React, { useState, useContext } from 'react'; // ضفنا useContext
import { Link, useLocation } from 'react-router-dom';
import { smartphones } from '../assets/smartphones';
import { CartContext } from '../context/CartContext'; // استيراد الـ Context
import { Search, Filter, SlidersHorizontal, ChevronRight, ShoppingCart, Star, GitCompare, Smartphone, Zap } from 'lucide-react';

export default function Smartphones() {
    // 1. استهلاك الـ Context
    const { addToCart } = useContext(CartContext);

    // 2. States
    const [search, setSearch] = useState('');
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState(2000);
    const [toast, setToast] = useState({ show: false, message: '' });

    // 3. Extracts
    const brands = ['All', ...new Set(smartphones.map(p => p.brand))];

    // 4. Logic Functions
    const showPopup = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    // الدالة اللي بتربط الـ Context بالـ UI
    const handleAddToCart = (product) => {
        addToCart(product); // الإضافة الفعلية للسلة
        showPopup(`${product.title} added to cart!`);
    };

    const addToCompare = (phone) => {
        const currentCompare = JSON.parse(localStorage.getItem('compareList')) || [];

        if (currentCompare.find(item => item.id === phone.id)) {
            showPopup("This phone is already in the comparison list!");
            return;
        }

        if (currentCompare.length >= 2) {
            showPopup("You can only compare 2 items at a time.");
            return;
        }

        const newList = [...currentCompare, phone];
        localStorage.setItem('compareList', JSON.stringify(newList));
        showPopup(`${phone.title} added to comparison!`);
    };

    // 5. Filter Logic
    const filteredPhones = smartphones.filter(phone => {
        const matchesSearch = phone.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand === 'All' || phone.brand === selectedBrand;
        const matchesPrice = phone.price <= maxPrice;
        return matchesSearch && matchesBrand && matchesPrice;
    });
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || "";

    // استخدم الـ initialSearch كقيمة ابتدائية للـ state بتاعة البحث عندك:
    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans">

            {/* Toast Notification */}
            {toast.show && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-5">
                    <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-md">
                        <Zap size={18} className="text-blue-400" />
                        <span className="font-bold text-sm">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 pt-12 text-left">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                    <span>Home</span> <ChevronRight size={10} /> <span className="text-blue-600">Smartphones & Devices</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="text-left">
                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">
                            Smart <span className="text-blue-600">Phones.</span>
                        </h1>
                        <p className="text-slate-500 mt-4 max-w-md font-medium">
                            Latest mobile tech from top brands worldwide.
                        </p>
                    </div>
                    <div className="bg-blue-600/10 text-blue-600 px-6 py-3 rounded-2xl border border-blue-600/20 flex items-center gap-3 self-start">
                        <Smartphone size={20} />
                        <span className="font-bold text-sm">{filteredPhones.length} Models Available</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">

                {/* Sidebar */}
                <aside className="w-full lg:w-72 space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-left">
                        <p className="text-[10px] font-black text-slate-300 uppercase mb-4 tracking-widest">Search</p>
                        <div className="relative">
                            <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search models..."
                                className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-left">
                        <p className="text-[10px] font-black text-slate-300 uppercase mb-4 tracking-widest">Brand</p>
                        <div className="flex flex-wrap gap-2">
                            {brands.map(brand => (
                                <button
                                    key={brand}
                                    onClick={() => setSelectedBrand(brand)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedBrand === brand
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                                        }`}
                                >
                                    {brand}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Grid */}
                <div className="flex-1">
                    {filteredPhones.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {filteredPhones.map((phone) => (
                                <div key={phone.id} className="group bg-white rounded-[3rem] border border-slate-100 p-3 hover:shadow-2xl transition-all duration-500 flex flex-col">
                                    <Link to={`/product/${phone.id}`} className="relative aspect-[3/4] overflow-hidden bg-slate-50 rounded-[2.5rem] flex items-center justify-center p-6">
                                        <img
                                            src={phone.thumbnail}
                                            alt={phone.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            onError={(e) => e.target.src = "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800"}
                                        />
                                    </Link>

                                    <div className="p-6 flex-1 flex flex-col text-left">
                                        <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase self-start mb-4">
                                            {phone.brand}
                                        </span>
                                        <Link to={`/product/${phone.id}`}>
                                            <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                                                {phone.title}
                                            </h3>
                                        </Link>

                                        <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs mb-6">
                                            <Star size={12} fill="currentColor" /> {phone.rating}
                                        </div>

                                        <div className="mt-auto flex items-center justify-between">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Price</p>
                                                <span className="text-2xl font-black text-slate-900">${phone.price}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={() => addToCompare(phone)} className="p-3.5 rounded-2xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                                                    <GitCompare size={20} />
                                                </button>
                                                <button
                                                    onClick={() => handleAddToCart(phone)} // نداء الدالة الجديدة
                                                    className="bg-slate-900 text-white p-3.5 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                                                >
                                                    <ShoppingCart size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-32 bg-white rounded-[4rem] border-2 border-dashed border-slate-100">
                            <p className="text-slate-400 font-bold text-xl">No devices found.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}