import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, GitCompare, Menu, LogOut, LayoutDashboard, User } from "lucide-react";
import { AppContext } from "../../context/AppContext"; // سحبنا الـ AppContext الشامل

export default function Navbar() {
    const [searchTerm, setSearchTerm] = useState("");
    const { cartItems, user, logout } = useContext(AppContext); // سحبنا كل الداتا اللي محتاجينها
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            // توجيه لصفحة الهواتف مع Query Parameter للبحث
            navigate(`/smartphones?search=${searchTerm}`);
        }
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/70 backdrop-blur-lg shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between gap-8">

                    {/* Logo */}
                    <Link to="/" className="group flex items-center gap-2">
                        <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-blue-500/20">
                            <span className="text-white font-black text-xl italic">T</span>
                        </div>
                        <span className="text-2xl font-black tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                            Tech<span className="text-blue-600">za</span>
                        </span>
                    </Link>

                    {/* Search Bar - Real Logic */}
                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={18} className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search gadgets..."
                            className="block w-full bg-gray-100/50 border border-transparent border-gray-200 rounded-2xl py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                        />
                    </form>

                    {/* Actions */}
                    <div className="flex items-center gap-2 md:gap-5">
                        
                        {/* Compare */}
                        <Link to="/compare" className="hidden sm:flex items-center gap-2 text-gray-600 hover:text-blue-600 p-2 rounded-xl hover:bg-blue-50 transition-all" title="Compare">
                            <GitCompare size={22} strokeWidth={1.5} />
                        </Link>

                        {/* Cart with Dynamic Badge */}
                        <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                            <ShoppingCart size={22} strokeWidth={1.5} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white animate-in zoom-in">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>

                        <div className="hidden md:block w-px h-6 bg-gray-200 mx-2"></div>

                        {/* Dynamic Auth Section */}
                        {user ? (
                            <div className="flex items-center gap-3">
                                <div className="hidden lg:block text-right">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Welcome</p>
                                    <p className="text-xs font-bold text-slate-900">{user.name.split(' ')[0]}</p>
                                </div>
                                
                                {/* Dashboard icon if Owner */}
                                {user.role === 'owner' && (
                                    <Link to="/dashboard" className="p-2 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition-colors" title="Admin Dashboard">
                                        <LayoutDashboard size={20} />
                                    </Link>
                                )}

                                <button onClick={logout} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-3">
                                <Link to="/login" className="text-sm font-bold text-gray-700 hover:text-blue-600 transition">
                                    Sign In
                                </Link>
                                <Link to="/register" className="bg-blue-600 text-white text-sm font-black px-6 py-2.5 rounded-xl hover:bg-slate-900 shadow-lg shadow-blue-500/20 transition-all active:scale-95">
                                    Join
                                </Link>
                            </div>
                        )}

                        <button className="md:hidden p-2 text-gray-600">
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}