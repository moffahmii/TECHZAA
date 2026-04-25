import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { smartphones } from '../assets/smartphones';
import { AppContext } from '../context/AppContext';
import { Search, ChevronRight, ShoppingCart, Star, GitCompare, Smartphone, Zap } from 'lucide-react';

/**
 * Smartphones Component: Displays a filterable list of mobile devices.
 * Features search functionality, brand filtering, price range control,
 * and a system for adding items to cart or comparison.
 */
export default function Smartphones() {
    const { addToCart } = useContext(AppContext);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || "";

    // Component State
    const [search, setSearch] = useState(initialSearch);
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState(2000);
    const [toast, setToast] = useState({ show: false, message: '' });

    // Extract unique brands dynamically from the source data
    const brands = ['All', ...new Set(smartphones.map(p => p.brand))];

    /**
     * Feedback Utility: Displays a temporary toast notification for user actions.
     */
    const showPopup = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    /**
     * Comparison Logic: Stores selected phones in localStorage.
     * Prevents duplicates and limits list to a maximum of 2 devices.
     */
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

    /**
     * Cart Logic: Triggers the global context function to add a product.
     */
    const handleAddToCart = (product) => {
        addToCart(product);
        showPopup(`${product.title} added to cart!`);
    };

    // Filter Logic: Combines search query, brand selection, and price limits
    const filteredPhones = smartphones.filter(phone => {
        const matchesSearch = phone.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand === 'All' || phone.brand === selectedBrand;
        const matchesPrice = phone.price <= maxPrice;
        return matchesSearch && matchesBrand && matchesPrice;
    });

    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans relative">

            {/* Dynamic Feedback Toast */}
            {toast.show && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100]">
                    <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-800 animate-in fade-in slide-in-from-bottom-2">
                        <Zap size={18} className="text-blue-400 fill-blue-400" />
                        <span className="font-bold text-sm">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Header & Category Stats */}
            <div className="max-w-7xl mx-auto px-6 pt-12 text-left">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                    <span>Home</span> <ChevronRight size={10} /> <span className="text-blue-600">Smartphones</span>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">
                        Smart <span className="text-blue-600">Phones.</span>
                    </h1>
                    <div className="bg-blue-600/10 text-blue-600 px-6 py-3 rounded-2xl border border-blue-600/20 flex items-center gap-3 font-bold">
                        <Smartphone size={20} /> {filteredPhones.length} Models Available
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">

                {/* --- Left Sidebar: Advanced Filtering --- */}
                <aside className="w-full lg:w-72 flex flex-col gap-6 text-left shrink-0">

                    {/* Text-based Search */}
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Keyword Search</p>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Find your phone..."
                                className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 rounded-xl text-sm outline-none focus:border-blue-600 focus:bg-white transition-all"
                            />
                        </div>
                    </div>

                    {/* Brand Filter List */}
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Manufacturers</p>
                        <div className="flex flex-col gap-3">
                            {brands.map(brand => (
                                <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="brand"
                                        value={brand}
                                        checked={selectedBrand === brand}
                                        onChange={(e) => setSelectedBrand(e.target.value)}
                                        className="w-4 h-4 accent-blue-600 cursor-pointer"
                                    />
                                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                                        {brand}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Pricing Range Control */}
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">
                            Price Ceiling: <span className="text-blue-600">${maxPrice}</span>
                        </p>
                        <input
                            type="range"
                            min="100"
                            max="2000"
                            value={maxPrice}
                            className="w-full accent-blue-600 cursor-pointer"
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>
                </aside>

                {/* --- Right Content: Product Grid Display --- */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-start content-start">
                    {filteredPhones.length > 0 ? (
                        filteredPhones.map((phone) => (
                            <div key={phone.id} className="bg-white rounded-[2.5rem] border border-slate-200 p-3 flex flex-col group hover:shadow-xl transition-all duration-300">
                                
                                {/* Image Presentation Area */}
                                <Link to={`/product/${phone.id}`} className="relative aspect-[3/4] overflow-hidden bg-slate-50 rounded-[2rem] flex items-center justify-center p-6 border border-slate-100">
                                    <img src={phone.thumbnail} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" alt={phone.title} />
                                </Link>

                                {/* Info & Features Section */}
                                <div className="p-6 flex-1 text-left flex flex-col">
                                    <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase mb-3 self-start">
                                        {phone.brand}
                                    </span>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1">{phone.title}</h3>
                                    <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs mb-6">
                                        <Star size={12} fill="currentColor" /> {phone.rating}
                                    </div>

                                    {/* Footer Section: Price & Action Buttons */}
                                    <div className="mt-auto flex items-center justify-between">
                                        <span className="text-2xl font-black text-slate-900">${phone.price}</span>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => addToCompare(phone)}
                                                className="p-3 rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors"
                                                title="Compare Specs"
                                            >
                                                <GitCompare size={20} />
                                            </button>
                                            <button
                                                onClick={() => handleAddToCart(phone)}
                                                className="bg-slate-900 text-white p-3 rounded-xl hover:bg-blue-600 transition-all active:scale-95 shadow-md"
                                                title="Add to Cart"
                                            >
                                                <ShoppingCart size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        /* Empty State Display */
                        <div className="col-span-full py-24 text-center bg-white rounded-[2.5rem] border border-slate-200">
                            <Smartphone size={48} className="mx-auto mb-4 text-slate-200" />
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">No matching results</h3>
                            <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}