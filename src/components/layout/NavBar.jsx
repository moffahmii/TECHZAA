import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Search,
    ShoppingCart,
    GitCompare,
    Menu,
    LogOut,
    LayoutDashboard
} from "lucide-react";

import { AppContext } from "../../context/AppContext";

export default function Navbar() {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const {
        cartItems = [],
        user,
        logout
    } = useContext(AppContext);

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

                    {/* LOGO */}
                    <Link to="/" className="text-2xl text-white font-bold">
                        Tech<span className="text-blue-600">za</span>
                    </Link>

                    {/* SEARCH */}
                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search..."
                            className="w-full px-4 py-2 rounded-xl bg-slate-100 outline-none"
                        />
                    </form>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-4 text-white">

                        {/* Compare */}
                        <Link to="/compare">
                            <GitCompare />
                        </Link>

                        {/* Cart */}
                        <Link to="/cart" className="relative">
                            <ShoppingCart />

                            {cartItems?.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>

                        {/* AUTH */}
                        {user ? (
                            <div className="flex items-center gap-3">

                                <span className="text-sm font-bold">
                                    {user?.name?.split(" ")?.[0]}
                                </span>

                                {/* ADMIN */}
                                {user?.role === "admin" && (
                                    <Link to="/dashboard">
                                        <LayoutDashboard />
                                    </Link>
                                )}

                                <button onClick={logout}>
                                    <LogOut />
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-3">
                                <Link to="/login">Login</Link>
                                <Link to="/register">Register</Link>
                            </div>
                        )}

                        <Menu className="md:hidden" />
                    </div>

                </div>
            </div>
        </nav>
    );
}