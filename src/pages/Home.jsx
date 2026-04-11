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
        <div className="bg-slate-50 min-h-screen font-sans relative overflow-hidden">

            {/* Glow */}
            <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full"></div>

            {/* ================= HERO ================= */}
            <section className="relative px-6 py-20 md:py-28 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT */}
                    <div className="animate-in fade-in slide-in-from-left-5 duration-700">
                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-6">
                            <Zap size={16} /> New Season, New Tech
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-6">
                            The Next Gen of{" "}
                            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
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
                                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:scale-[1.03] active:scale-95 transition-all"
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
                    <div className="grid grid-cols-2 gap-4">

                        <div className="bg-blue-600 rounded-[2rem] aspect-square flex items-center justify-center p-6 shadow-xl">
                            <img
                                src={smartphones[0]?.thumbnail}
                                onError={handleImgError}
                                alt="phone"
                                loading="lazy"
                                className="object-contain max-h-full rotate-12 drop-shadow-xl"
                            />
                        </div>

                        <div className="bg-slate-200 rounded-[2rem] aspect-[4/5] overflow-hidden">
                            <img
                                src={laptops[0]?.thumbnail}
                                onError={handleImgError}
                                alt="laptop"
                                loading="lazy"
                                className="w-full h-full object-cover hover:scale-110 transition"
                            />
                        </div>

                        <div className="bg-emerald-400/20 rounded-[2rem] p-6 flex flex-col justify-end">
                            <span className="text-3xl font-bold text-emerald-700">
                                Up to 20% OFF
                            </span>
                            <p className="text-emerald-900 font-medium">
                                On selected devices
                            </p>
                        </div>

                        <div className="bg-slate-900 rounded-[2rem] flex items-center justify-center">
                            <div className="text-white text-center">
                                <p className="text-4xl font-bold">
                                    {smartphones.length + laptops.length}+
                                </p>
                                <p className="text-xs text-slate-400 uppercase">
                                    Products
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ================= AI FINDER ================= */}
            <section className="px-6 py-14 max-w-7xl mx-auto">
                <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row gap-10">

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
            <section id="categories" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-3xl font-bold">Categories</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">

                    <Link to="/laptops" className="bg-slate-900 text-white p-12 rounded-3xl">
                        <h3 className="text-3xl font-bold mb-3">Laptops</h3>
                        <Laptop size={80} />
                    </Link>

                    <Link to="/smartphones" className="bg-blue-600 text-white p-12 rounded-3xl">
                        <h3 className="text-3xl font-bold mb-3">Phones</h3>
                        <Smartphone size={80} />
                    </Link>

                </div>
            </section>

            {/* ================= TRENDING ================= */}
            <section className="py-24 max-w-7xl mx-auto px-6">

                <div className="flex justify-between mb-12">
                    <h2 className="text-3xl font-bold">Trending</h2>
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