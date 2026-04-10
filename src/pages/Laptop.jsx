import React, { useState, useContext } from 'react'; // ضفنا useContext
import { Link } from 'react-router-dom';
import { laptops } from '../assets/laptops';
import { CartContext } from '../context/CartContext'; // استيراد الـ Context
import { Search, Filter, SlidersHorizontal, ChevronRight, ShoppingCart, Star, Laptop, Cpu, HardDrive, GitCompare, Zap } from 'lucide-react';

export default function Laptops() {
    // 1. استهلاك الـ Context
    const { addToCart } = useContext(CartContext);

    // 2. States
    const [search, setSearch] = useState('');
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState(4000);
    const [toast, setToast] = useState({ show: false, message: '' });

    // 3. Extracts
    const brands = ['All', ...new Set(laptops.map(p => p.brand))];

    // 4. Logic Functions
    const showPopup = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || "";

    // استخدم الـ initialSearch كقيمة ابتدائية للـ state بتاعة البحث عندك:
    // تعديل دالة الإضافة لتستخدم الـ Context وتظهر التنبيه في نفس الوقت
    const handleAddToCart = (product) => {
        addToCart(product); // إضافة المنتج فعلياً للسلة والـ LocalStorage
        showPopup(`${product.title} added to cart!`);
    };

    const addToCompare = (laptop) => {
        const currentCompare = JSON.parse(localStorage.getItem('compareList')) || [];

        if (currentCompare.find(item => item.id === laptop.id)) {
            showPopup("This laptop is already in the comparison list!");
            return;
        }

        if (currentCompare.length >= 2) {
            showPopup("You can only compare 2 items at a time.");
            return;
        }

        const newList = [...currentCompare, laptop];
        localStorage.setItem('compareList', JSON.stringify(newList));
        showPopup(`${laptop.title} added to comparison!`);
    };

    // 5. Filter Logic
    const filteredLaptops = laptops.filter(laptop => {
        const matchesSearch = laptop.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand === 'All' || laptop.brand === selectedBrand;
        const matchesPrice = laptop.price <= maxPrice;
        return matchesSearch && matchesBrand && matchesPrice;
    });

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

            {/* Breadcrumbs & Hero Header */}
            <div className="max-w-7xl mx-auto px-6 pt-12 text-left">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                    <span>Home</span> <ChevronRight size={10} /> <span className="text-blue-600">Laptops & Workstations</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="text-left">
                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">
                            Pro <span className="text-blue-600">Laptops.</span>
                        </h1>
                        <p className="text-slate-500 mt-4 max-w-md font-medium">
                            High-performance machines for creators, gamers, and professionals.
                        </p>
                    </div>
                    <div className="bg-blue-600/10 text-blue-600 px-6 py-3 rounded-2xl border border-blue-600/20 flex items-center gap-3 self-start">
                        <Laptop size={20} />
                        <span className="font-bold text-sm">{filteredLaptops.length} Models Available</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">

                {/* --- Sidebar Filters --- */}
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
                        <div className="flex flex-col gap-1.5">
                            {brands.map(brand => (
                                <button
                                    key={brand}
                                    onClick={() => setSelectedBrand(brand)}
                                    className={`w-full text-left px-5 py-3 rounded-xl text-sm font-bold transition-all ${selectedBrand === brand
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                                        : 'text-slate-500 hover:bg-slate-50'
                                        }`}
                                >
                                    {brand}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-left">
                        <p className="text-[10px] font-black text-slate-300 uppercase mb-4 tracking-widest">Price Limit: <span className="text-blue-600">${maxPrice}</span></p>
                        <input
                            type="range"
                            min="500"
                            max="4000"
                            step="100"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                    </div>
                </aside>

                {/* --- Laptops Grid --- */}
                <div className="flex-1">
                    {filteredLaptops.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {filteredLaptops.map((laptop) => (
                                <div key={laptop.id} className="group bg-white rounded-[3rem] border border-slate-100 p-3 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col">
                                    <Link to={`/product/${laptop.id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-50 rounded-[2.5rem] flex items-center justify-center p-6">
                                        <img
                                            src={laptop.thumbnail}
                                            alt={laptop.title}
                                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                                            onError={(e) => e.target.src = "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800"}
                                        />
                                        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center gap-1 text-yellow-600 font-bold text-[10px] border border-white">
                                            <Star size={10} fill="currentColor" /> {laptop.rating}
                                        </div>
                                    </Link>

                                    <div className="p-6 flex-1 flex flex-col text-left">
                                        <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase self-start mb-4">
                                            {laptop.brand}
                                        </span>
                                        <Link to={`/product/${laptop.id}`}>
                                            <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                                                {laptop.title}
                                            </h3>
                                        </Link>

                                        <div className="grid grid-cols-2 gap-2 mb-8">
                                            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                                                <Cpu size={14} className="text-slate-400" />
                                                <span className="text-[10px] font-bold text-slate-600 truncate">{laptop.specs.processor}</span>
                                            </div>
                                            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                                                <HardDrive size={14} className="text-slate-400" />
                                                <span className="text-[10px] font-bold text-slate-600">{laptop.specs.storage}</span>
                                            </div>
                                        </div>

                                        <div className="mt-auto flex items-center justify-between">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Price</p>
                                                <span className="text-2xl font-black text-slate-900">${laptop.price}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => addToCompare(laptop)}
                                                    className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-90"
                                                >
                                                    <GitCompare size={20} />
                                                </button>
                                                <button
                                                    onClick={() => handleAddToCart(laptop)} // استخدمنا الدالة الجديدة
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
                            <Laptop size={48} className="mx-auto text-slate-200 mb-4" />
                            <p className="text-slate-400 font-bold text-xl">No Laptops match your criteria.</p>
                            <button
                                onClick={() => { setSelectedBrand('All'); setMaxPrice(4000); setSearch('') }}
                                className="text-blue-600 font-bold mt-4 hover:underline"
                            >
                                Reset all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}