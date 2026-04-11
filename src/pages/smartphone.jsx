import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { smartphones } from '../assets/smartphones';
import { AppContext } from '../context/AppContext';
import { Search, ChevronRight, ShoppingCart, Star, GitCompare, Smartphone, Zap } from 'lucide-react';

export default function Smartphones() {
    const { addToCart } = useContext(AppContext);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || "";

    const [search, setSearch] = useState(initialSearch);
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState(2000);
    const [toast, setToast] = useState({ show: false, message: '' });

    const brands = ['All', ...new Set(smartphones.map(p => p.brand))];

    const showPopup = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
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

    const handleAddToCart = (product) => {
        addToCart(product);
        showPopup(`${product.title} added to cart!`);
    };

    const filteredPhones = smartphones.filter(phone => {
        const matchesSearch = phone.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand === 'All' || phone.brand === selectedBrand;
        const matchesPrice = phone.price <= maxPrice;
        return matchesSearch && matchesBrand && matchesPrice;
    });

    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans animate-in fade-in duration-700">
            {toast.show && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-bounce">
                    <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-md">
                        <Zap size={18} className="text-yellow-400 fill-yellow-400" />
                        <span className="font-bold text-sm">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Header Section */}
            <div className="max-w-7xl mx-auto px-6 pt-12 text-left">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                    <span>Home</span> <ChevronRight size={10} /> <span className="text-blue-600">Smartphones</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">Smart <span className="text-blue-600">Phones.</span></h1>
                    <div className="bg-blue-600/10 text-blue-600 px-6 py-3 rounded-2xl border border-blue-600/20 flex items-center gap-3 font-bold"><Smartphone size={20} /> {filteredPhones.length} Models</div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
                <aside className="w-full lg:w-72 space-y-6">
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 text-left">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Search</p>
                        <div className="relative">
                            <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
                            <input type="text" value={search} className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setSearch(e.target.value)} />
                        </div>
                    </div>
                </aside>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredPhones.map((phone) => (
                        <div key={phone.id} className="group bg-white rounded-[2.5rem] border border-slate-100 p-3 hover:shadow-2xl transition-all flex flex-col">
                            <Link to={`/product/${phone.id}`} className="relative aspect-[3/4] overflow-hidden bg-slate-50 rounded-[2rem] flex items-center justify-center p-6">
                                <img src={phone.thumbnail} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" alt={phone.title} />
                            </Link>
                            <div className="p-6 flex-1 text-left">
                                <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase mb-3 inline-block">{phone.brand}</span>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{phone.title}</h3>
                                <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs mb-6"><Star size={12} fill="currentColor" /> {phone.rating}</div>
                                <div className="mt-auto flex items-center justify-between">
                                    <span className="text-2xl font-black text-slate-900">${phone.price}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => addToCompare(phone)} className="p-4 rounded-2xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-90"><GitCompare size={20} /></button>
                                        <button onClick={() => handleAddToCart(phone)} className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-90"><ShoppingCart size={20} /></button>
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