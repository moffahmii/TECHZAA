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

/**
 * Home Component: The landing page of Techza.
 * Features a hero section, an AI-powered product finder, 
 * category navigation, and featured trending products.
 */
export default function Home() {
    const [isQuizOpen, setIsQuizOpen] = useState(false);

    /**
     * Featured Products: Memoized selection of the top 4 
     * highest-rated products across all categories.
     */
    const featuredProducts = useMemo(() => {
        return [...smartphones, ...laptops]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);
    }, []);

    return (
        <div className="bg-[#01012c] min-h-screen font-sans relative overflow-hidden">

            {/* Hero Section: Main value proposition and primary CTAs */}
            <section className="relative px-6 py-20 md:py-28 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Hero Left Content */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-6">
                            <Zap size={16} /> New Season, New Tech
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6">
                            <span className="bg-gradient-to-r from-blue-300 to-blue-700 bg-clip-text text-transparent">
                                The Next Gen of{" "}
                            </span>
                            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white bg-clip-text text-transparent">
                                Innovation
                            </span>{" "}
                            is Here.
                        </h1>

                        <p className="text-slate-400 text-lg mb-8 max-w-lg">
                            Explore powerful laptops & smart devices with stunning design and cutting-edge performance.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#categories"
                                className="bg-[#8706A1] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#6a0480] transition-all active:scale-95"
                            >
                                Explore Categories
                            </a>

                            <Link
                                to="/compare"
                                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all active:scale-95"
                            >
                                Compare Devices
                            </Link>
                        </div>
                    </div>

                    {/* Hero Right: Decorative Visuals */}
                    <div className="relative py-8">
                        {/* Background Branding Text */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                            <span className="text-[6rem] md:text-[10rem] font-black text-slate-300 opacity-10 tracking-widest uppercase">
                                TECHZA
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 relative z-10">
                            <div className="bg-[#8706A1] rounded-[2rem] p-6 flex flex-col justify-end min-h-[160px]">
                                <span className="text-3xl font-bold text-white">
                                    Up to
                                    <span className="bg-gradient-to-r from-blue-300 to-blue-400 bg-clip-text text-transparent font-bold">
                                        {" "}20% OFF
                                    </span>
                                </span>
                                <p className="text-white/80 font-medium text-sm">On selected premium devices</p>
                            </div>

                            <div className="bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-[2rem] p-6 flex items-center justify-center">
                                <div className="text-white text-center">
                                    <p className="text-4xl font-bold">
                                        {smartphones.length + laptops.length}+
                                    </p>
                                    <p className="text-xs text-slate-400 uppercase mt-1 tracking-widest">Live Products</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Recommendation Section: Interactive Device Finder Quiz */}
            <section className="px-6 py-14 max-w-7xl mx-auto">
                <div className="bg-[#8706A1] rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row gap-10 shadow-2xl shadow-purple-900/20">

                    <div className="flex-1 text-white">
                        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-black mb-6">
                            <Sparkles size={14} /> AI Powered
                        </div>

                        <h2 className="text-4xl font-black mb-6 leading-tight">
                            Can't decide on <br /> your next device?
                        </h2>

                        <p className="text-purple-100 mb-8 max-w-md">
                            Our AI assistant analyzes your needs to recommend the perfect smartphone or laptop based on your budget and goals.
                        </p>

                        {!isQuizOpen && (
                            <button
                                onClick={() => setIsQuizOpen(true)}
                                className="bg-white text-[#8706A1] px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all active:scale-95"
                            >
                                Start Smart Finder
                            </button>
                        )}
                    </div>

                    <div className="flex-1">
                        {isQuizOpen && <ProductFinder />}
                    </div>
                </div>
            </section>

            {/* Category Navigation Section */}
            <section id="categories" className="py-20">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-3xl text-white font-black tracking-tight">Browse Categories</h2>
                </div>

                {/* SVG Gradient Definition for Lucide Icons */}
                <svg width="0" height="0" className="absolute">
                    <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#080866" />
                        <stop offset="100%" stopColor="#8f00a5" />
                    </linearGradient>
                </svg>

                <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">
                    <Link
                        to="/laptops"
                        className="bg-white p-12 rounded-[2.5rem] flex flex-col items-center justify-center shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all group"
                    >
                        <h3 className="text-3xl text-[#8706A1] font-bold mb-6 group-hover:scale-105 transition-transform">Laptops</h3>
                        <Laptop size={80} stroke="url(#icon-gradient)" className="group-hover:rotate-3 transition-transform" />
                    </Link>

                    <Link
                        to="/smartphones"
                        className="bg-white p-12 rounded-[2.5rem] flex flex-col items-center justify-center shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all group"
                    >
                        <h3 className="text-3xl text-[#8706A1] font-bold mb-6 group-hover:scale-105 transition-transform">Phones</h3>
                        <Smartphone size={80} stroke="url(#icon-gradient)" className="group-hover:-rotate-3 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* Trending Products: Displaying Top Rated Items */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl text-white font-black">Trending Now</h2>
                    <Link to="/smartphones" className="text-blue-400 font-bold flex items-center gap-1 hover:text-blue-300 transition-colors">
                        View All Items <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Trust Badges Component */}
            <Trust />
        </div>
    );
}