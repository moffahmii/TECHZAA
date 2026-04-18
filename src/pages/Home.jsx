import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { smartphones } from "../assets/smartphones";
import { laptops } from "../assets/laptops";
import {
    ArrowRight,
    Laptop,
    Smartphone,
    Zap,
    Sparkles,
} from "lucide-react";

import ProductFinder from "../components/ProductFinder";
import ProductCard from "../components/ProductCard";
import Trust from "../components/Trust";

const FALLBACK_IMAGE = "/products/placeholder.png";

export default function Home() {
    const [isQuizOpen, setIsQuizOpen] = useState(false);

    // 🔥 smarter featured products (top rated)
    const featuredProducts = useMemo(() => {
        const all = [...smartphones, ...laptops];
        return all
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);
    }, []);

    // 🔥 image fallback handler
    const handleImgError = (e) => {
        e.target.src = FALLBACK_IMAGE;
    };

    return (
        <div className="bg-[#01012c] min-h-screen font-sans relative overflow-hidden">

            {/* Glow */}
            <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px]  blur-[120px] rounded-full"></div>

            {/* ================= HERO ================= */}
            <section className="relative px-6 py-20 md:py-28 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT */}
                    <div className="animate-in fade-in slide-in-from-left-5 duration-700">
                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-6">
                            <Zap size={16} /> New Season, New Tech
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6">
                            <span className="bg-gradient-to-r from-blue-300 to-blue-700 bg-clip-text text-transparent">
                                The Next Gen of{" "}
                            </span>                            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white bg-clip-text text-transparent">
                                Innovation
                            </span>{" "}
                            is Here.
                        </h1>

                        <p className="text-slate-600 text-lg mb-8 max-w-lg">
                            Explore powerful laptops & smart devices with stunning design.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#categories"
                                className="bg-[#8706A1] text-white px-8 py-4 rounded-2xl font-bold hover:scale-[1.03] active:scale-95 transition-all"
                            >
                                Explore Categories
                            </a>

                            <Link
                                to="/compare"
                                className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50"
                            >
                                Compare Devices
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT IMAGES */}
                    <div className="relative py-8">
                        {/* النص الخلفي الشفاف */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                            <span className="text-[6rem] md:text-[10rem] font-black text-slate-300 opacity-20 tracking-widest">
                                TECHZO
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 relative z-10">
                            <div className="bg-[#8706A1] rounded-[2rem] p-6 flex flex-col justify-end">
                                <span className="text-3xl font-bold text-white">
                                    Up to
                                    <span className="bg-gradient-to-r from-blue-300 to-blue-700 bg-clip-text text-transparent font-bold">
                                        {" "}20% OFF
                                    </span>
                                </span>
                                <p className="text-white font-medium">On selected devices</p>
                            </div>

                            <div className="bg-slate-900 rounded-[2rem] p-6 flex items-center justify-center">
                                <div className="text-white text-center">
                                    <p className="text-4xl font-bold">
                                        {smartphones.length + laptops.length}+
                                    </p>
                                    <p className="text-xs text-slate-400 uppercase mt-1">Products</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= AI FINDER ================= */}
            <section className="px-6 py-14 max-w-7xl mx-auto">
                <div className="bg-[#8706A1] rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row gap-10">

                    <div className="flex-1 text-white">
                        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-black mb-6">
                            <Sparkles size={14} /> AI Recommendation
                        </div>

                        <h2 className="text-4xl font-black mb-6">
                            Can't decide?
                        </h2>

                        <p className="text-blue-100 mb-8">
                            Answer a few questions and get the perfect device.
                        </p>

                        {!isQuizOpen && (
                            <button
                                onClick={() => setIsQuizOpen(true)}
                                className="bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold"
                            >
                                Start Finder
                            </button>
                        )}
                    </div>

                    <div className="flex-1">
                        {isQuizOpen && <ProductFinder />}
                    </div>
                </div>
            </section>

            {/* ================= CATEGORIES ================= */}
            <section id="categories" className="py-20 bg-[#01012c]">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-3xl text-white font-bold">Categories</h2>
                </div>

                {/* 1. تعريف التدرج اللوني - يتم إخفاؤه لكي لا يأخذ مساحة */}
                <svg width="0" height="0" className="absolute">
                    <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#080866" />
                        <stop offset="100%" stopColor="#8f00a5" />
                    </linearGradient>
                </svg>

                {/* 2. الأيقونات والكروت */}
                <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">
                    <Link
                        to="/laptops"
                        className="bg-white p-12 rounded-3xl flex flex-col items-center justify-center shadow-sm"
                    >
                        <h3 className="text-3xl text-[#8706A1] font-bold mb-3">Laptops</h3>
                        {/* استخدام التدرج عن طريق خاصية stroke */}
                        <Laptop size={80} stroke="url(#icon-gradient)" />
                    </Link>

                    <Link
                        to="/smartphones"
                        className="bg-white p-12 rounded-3xl flex flex-col items-center justify-center shadow-sm"
                    >
                        <h3 className="text-3xl text-[#8706A1] font-bold mb-3">Phones</h3>
                        <Smartphone size={80} stroke="url(#icon-gradient)" />
                    </Link>
                </div>

            </section>

            {/* ================= TRENDING ================= */}
            <section className="py-24 max-w-7xl mx-auto px-6">

                <div className="flex justify-between mb-12">
                    <h2 className="text-3xl text-white font-bold">Trending</h2>
                    <Link to="/shop" className="text-blue-600 font-bold">
                        View All <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

            </section>

            <Trust />
        </div>
    );
}