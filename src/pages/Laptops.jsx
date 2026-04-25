import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { laptops } from '../assets/laptops';
import { AppContext } from '../context/AppContext';
import { Search, ChevronRight, ShoppingCart, Cpu, HardDrive, Zap, GitCompare } from 'lucide-react';

/**
 * Laptops Component: Displays a filterable grid of laptops.
 * Supports searching, brand filtering, price range, and a comparison system.
 */
export default function Laptops() {
    const { addToCart } = useContext(AppContext);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || "";

    // Component State
    const [search, setSearch] = useState(initialSearch);
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState(4000);
    const [toast, setToast] = useState({ show: false, message: '' });

    // Extract unique brands dynamically from data
    const brands = ['All', ...new Set(laptops.map(p => p.brand))];

    /**
     * Utility to show feedback messages to the user
     */
    const showPopup = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    /**
     * Adds a laptop to the comparison list in localStorage
     * Limits comparison to 2 unique items
     */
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

    /**
     * Integrates with AppContext to update the global cart state
     */
    const handleAddToCart = (product) => {
        addToCart(product);
        showPopup(`${product.title} added to cart!`);
    };

    // Main Filtering Logic
    const filteredLaptops = laptops.filter(laptop => {
        const matchesSearch = laptop.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand === 'All' || laptop.brand === selectedBrand;
        const matchesPrice = laptop.price <= maxPrice;
        return matchesSearch && matchesBrand && matchesPrice;
    });

    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans relative">

            {/* Custom Toast Notification */}
            {toast.show && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100]">
                    <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-800 animate-in fade-in slide-in-from-bottom-2">
                        <Zap size={18} className="text-blue-400 fill-blue-400" />
                        <span className="font-bold text-sm">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Breadcrumbs & Title Section */}
            <div className="max-w-7xl mx-auto px-6 pt-12 text-left">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                    <span>Home</span> <ChevronRight size={10} /> <span className="text-blue-600">Laptops</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">
                    Pro <span className="text-blue-600">Laptops.</span>
                </h1>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">

                {/* --- Sidebar Filters --- */}
                <aside className="w-full lg:w-72 flex flex-col gap-6 text-left shrink-0">
                    
                    {/* Keyword Search */}
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Search</p>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search laptops..."
                                className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 rounded-xl text-sm outline-none focus:border-blue-600 transition-colors"
                            />
                        </div>
                    </div>

                    {/* Brand Selector */}
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Brand</p>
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

                    {/* Price Range Selector */}
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">
                            Max Price: <span className="text-blue-600">${maxPrice}</span>
                        </p>
                        <input
                            type="range"
                            min="500"
                            max="4000"
                            value={maxPrice}
                            className="w-full accent-blue-600 cursor-pointer"
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>
                </aside>

                {/* --- Main Product Grid --- */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-start content-start text-left">
                    {filteredLaptops.length > 0 ? (
                        filteredLaptops.map((laptop) => (
                            <div key={laptop.id} className="bg-white rounded-[2.5rem] border border-slate-200 p-3 flex flex-col shadow-sm hover:shadow-lg transition-all group">
                                
                                {/* Product Image Container */}
                                <Link to={`/product/${laptop.id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-50 rounded-[2rem] flex items-center justify-center p-6 border border-slate-100">
                                    <img src={laptop.thumbnail} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" alt={laptop.title} />
                                </Link>

                                {/* Product Info Section */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 min-h-[56px]">
                                        {laptop.title}
                                    </h3>
                                    
                                    {/* Tech Specs Summary */}
                                    <div className="grid grid-cols-2 gap-2 mb-8">
                                        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-[10px] font-bold text-slate-600">
                                            <Cpu size={14} className="text-blue-500" /> {laptop.specs.processor}
                                        </div>
                                        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-[10px] font-bold text-slate-600">
                                            <HardDrive size={14} className="text-blue-500" /> {laptop.specs.storage}
                                        </div>
                                    </div>

                                    {/* Footer: Price and Actions */}
                                    <div className="mt-auto flex items-center justify-between">
                                        <span className="text-2xl font-black text-slate-900">${laptop.price}</span>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => addToCompare(laptop)}
                                                className="p-3 rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors"
                                                title="Compare"
                                            >
                                                <GitCompare size={20} />
                                            </button>
                                            <button
                                                onClick={() => handleAddToCart(laptop)}
                                                className="bg-slate-900 text-white p-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg active:scale-95"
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
                        <div className="col-span-full py-20 text-center bg-white rounded-[2.5rem] border border-slate-200">
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">No laptops found</h3>
                            <p className="text-slate-500">Try adjusting your filters or search query.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}