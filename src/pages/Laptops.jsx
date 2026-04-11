import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { laptops } from '../assets/laptops';
import { AppContext } from '../context/AppContext';
import { Search, ChevronRight, ShoppingCart, Star, Laptop, Cpu, HardDrive, Zap, GitCompare } from 'lucide-react';

export default function Laptops() {
    const { addToCart } = useContext(AppContext);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || "";

    const [search, setSearch] = useState(initialSearch);
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState(4000);
    const [toast, setToast] = useState({ show: false, message: '' });

    const brands = ['All', ...new Set(laptops.map(p => p.brand))];

    const showPopup = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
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

    const handleAddToCart = (product) => {
        addToCart(product);
        showPopup(`${product.title} added to cart!`);
    };

    const filteredLaptops = laptops.filter(laptop => {
        const matchesSearch = laptop.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand === 'All' || laptop.brand === selectedBrand;
        const matchesPrice = laptop.price <= maxPrice;
        return matchesSearch && matchesBrand && matchesPrice;
    });

    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans animate-in fade-in duration-700">
            {toast.show && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-bounce">
                    <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-md">
                        <Zap size={18} className="text-blue-400 fill-blue-400" />
                        <span className="font-bold text-sm">{toast.message}</span>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-6 pt-12 text-left">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                    <span>Home</span> <ChevronRight size={10} /> <span className="text-blue-600">Laptops</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">Pro <span className="text-blue-600">Laptops.</span></h1>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
                <aside className="w-full lg:w-72 space-y-6 text-left">
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Max Price: <span className="text-blue-600">${maxPrice}</span></p>
                        <input type="range" min="500" max="4000" value={maxPrice} className="w-full accent-blue-600" onChange={(e) => setMaxPrice(e.target.value)} />
                    </div>
                </aside>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredLaptops.map((laptop) => (
                        <div key={laptop.id} className="group bg-white rounded-[2.5rem] border border-slate-100 p-3 hover:shadow-2xl transition-all flex flex-col">
                            <Link to={`/product/${laptop.id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-50 rounded-[2rem] flex items-center justify-center p-6">
                                <img src={laptop.thumbnail} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" alt={laptop.title} />
                            </Link>
                            <div className="p-6 flex-1 text-left">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{laptop.title}</h3>
                                <div className="grid grid-cols-2 gap-2 mb-8">
                                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-[10px] font-bold text-slate-600 truncate"><Cpu size={14} /> {laptop.specs.processor}</div>
                                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-[10px] font-bold text-slate-600"><HardDrive size={14} /> {laptop.specs.storage}</div>
                                </div>
                                <div className="mt-auto flex items-center justify-between">
                                    <span className="text-2xl font-black text-slate-900">${laptop.price}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => addToCompare(laptop)} className="p-4 rounded-2xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white active:scale-90 transition-all"><GitCompare size={20} /></button>
                                        <button onClick={() => handleAddToCart(laptop)} className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-blue-600 active:scale-95 transition-all"><ShoppingCart size={20} /></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}