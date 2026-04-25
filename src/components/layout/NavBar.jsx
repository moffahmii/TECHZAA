import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Search,
    ShoppingCart,
    GitCompare,
    Menu,
    LogOut,
    LayoutDashboard,
    User
} from "lucide-react";

import { AppContext } from "../../context/AppContext";

/**
 * Navbar Component: Handles navigation, product search, 
 * cart status, and user authentication states.
 */
export default function Navbar() {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    // Access global state from AppContext
    const {
        cartItems = [],
        user,
        logout
    } = useContext(AppContext);

    /**
     * Handles the search form submission
     * Redirects to the smartphones page with a search query
     */
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/smartphones?search=${searchTerm}`);
        }
    };

    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-linear-to-r from-[#080866ff] to-[#8f00a5]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex h-20 items-center justify-between">

                    {/* Logo Section */}
                    <Link to="/" className="text-2xl text-white font-bold tracking-wide">
                        Tech<span className="text-blue-400">za</span>
                    </Link>

                    {/* Search Bar: Desktop Only */}
                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search..."
                            className="w-full px-4 py-2 rounded-xl bg-white/10 text-white placeholder-slate-300 outline-none border border-white/20 focus:border-white/50 transition-all"
                        />
                    </form>

                    {/* Action Icons & User Auth */}
                    <div className="flex items-center gap-5 text-white">

                        {/* Product Comparison */}
                        <Link to="/compare" className="hover:text-blue-300 transition-colors" title="Compare">
                            <GitCompare size={22} />
                        </Link>

                        {/* Shopping Cart with Badge */}
                        <Link to="/cart" className="relative hover:text-blue-300 transition-colors" title="Cart">
                            <ShoppingCart size={22} />
                            {cartItems?.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>

                        {/* Authentication Logic */}
                        {user ? (
                            <div className="flex items-center gap-4 border-l border-white/20 pl-4 ml-1">

                                {/* User Profile Link */}
                                <Link
                                    to="/profile"
                                    title="My Profile"
                                    className="flex items-center gap-2 hover:text-blue-300 transition-colors"
                                >
                                    <div className="bg-white/10 p-1.5 rounded-full">
                                        <User size={18} />
                                    </div>
                                    <span className="text-sm font-bold hidden md:block">
                                        {user?.name?.split(" ")?.[0]}
                                    </span>
                                </Link>

                                {/* Admin Dashboard: Only visible for admin role */}
                                {user?.role === "admin" && (
                                    <Link
                                        to="/dashboard"
                                        title="Admin Dashboard"
                                        className="hover:text-blue-300 transition-colors"
                                    >
                                        <LayoutDashboard size={20} />
                                    </Link>
                                )}

                                {/* Logout Action */}
                                <button
                                    onClick={logout}
                                    title="Logout"
                                    className="hover:text-red-400 transition-colors ml-1"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            /* Guest Links */
                            <div className="flex gap-4 border-l border-white/20 pl-4 ml-1 text-sm font-bold">
                                <Link to="/login" className="hover:text-blue-300 transition-colors">Login</Link>
                                <Link to="/register" className="bg-white text-[#080866ff] px-4 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
                                    Register
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Icon */}
                        <Menu className="md:hidden cursor-pointer" size={24} />
                    </div>

                </div>
            </div>
        </nav>
    );
}