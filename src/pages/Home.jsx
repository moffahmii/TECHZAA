import React, { useState } from "react";
import { Link } from "react-router-dom";
import { smartphones } from "../assets/smartphones";
import { laptops } from "../assets/laptops";
import {
    ArrowRight,
    Laptop,
    Smartphone,
    Zap,
    ShieldCheck,
    Truck,
    Sparkles,
} from "lucide-react";
import ProductFinder from "../components/ProductFinder";
import ProductCard from "../components/ProductCard";
import Trust from "../components/Trust";

export default function Home() {
    const [isQuizOpen, setIsQuizOpen] = useState(false);

    const featuredProducts = [
        ...smartphones.slice(0, 2),
        ...laptops.slice(0, 2),
    ];

    return (
        <div className="bg-slate-50 min-h-screen font-sans relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full"></div>

            {/* ================= HERO ================= */}
            <section className="relative px-6 py-20 md:py-28 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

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
                            Explore the world's most powerful laptops and smartest phones.
                            High performance meets elegant design.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#categories"
                                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 hover:scale-[1.03] active:scale-95 transition-all shadow-xl"
                            >
                                Explore Categories
                            </a>

                            <Link
                                to="/compare"
                                className="bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 hover:scale-[1.03] active:scale-95 transition-all"
                            >
                                Compare Devices
                            </Link>
                        </div>
                    </div>

                    {/* Image Grid */}
                    <div className="grid grid-cols-2 gap-4 animate-in fade-in zoom-in-95 duration-700">
                        <div className="bg-blue-600 rounded-[2rem] aspect-square flex items-center justify-center p-8 hover:scale-105 transition-transform shadow-2xl shadow-blue-500/20">
                            <img
                                src={smartphones[0].thumbnail}
                                alt="Latest Phone"
                                loading="lazy"
                                className="drop-shadow-2xl object-contain rotate-12"
                            />
                        </div>

                        <div className="bg-slate-200 rounded-[2rem] aspect-[4/5] overflow-hidden shadow-lg">
                            <img
                                src={laptops[0].thumbnail}
                                alt="Pro Laptop"
                                loading="lazy"
                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                            />
                        </div>

                        <div className="bg-emerald-400/20 rounded-[2rem] p-6 flex flex-col justify-end border border-emerald-400/10">
                            <span className="text-3xl font-bold text-emerald-700">
                                20% OFF
                            </span>
                            <p className="text-emerald-900 font-medium">
                                On MacBook Pro
                            </p>
                        </div>

                        <div className="bg-slate-900 rounded-[2rem] aspect-square flex items-center justify-center shadow-2xl">
                            <div className="text-center text-white">
                                <p className="text-4xl font-bold">40+</p>
                                <p className="text-xs uppercase tracking-widest text-slate-400">
                                    Gadgets
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= AI FINDER ================= */}
            <section className="px-6 py-14 max-w-7xl mx-auto">
                <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-10 shadow-2xl">
                    <div className="flex-1 text-center lg:text-left text-white">
                        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                            <Sparkles size={14} /> AI Recommendation
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Can't decide? <br /> Let us find it for you.
                        </h2>
                        <p className="text-blue-100 text-lg mb-8 max-w-md opacity-80">
                            Answer 3 simple questions and get the perfect device instantly.
                        </p>
                        {!isQuizOpen && (
                            <button
                                onClick={() => setIsQuizOpen(true)}
                                className="bg-white text-blue-700 px-10 py-4 rounded-2xl font-black text-lg hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all"
                            >
                                Start Smart Finder
                            </button>
                        )}
                    </div>
                    <div className="flex-1 w-full">
                        {isQuizOpen && <ProductFinder />}
                    </div>
                </div>
            </section>

            {/* ================= CATEGORIES ================= */}
            <section
                id="categories"
                className="py-20 bg-white border-y border-slate-100"
            >
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">
                            What are you looking for?
                        </h2>
                        <p className="text-slate-500 mt-2">
                            Choose a category to explore
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Link
                            to="/laptops"
                            className="group relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-12 h-80 flex items-center hover:shadow-2xl hover:-translate-y-1 transition-all"
                        >
                            <div className="relative z-10">
                                <h3 className="text-white text-4xl font-black mb-4">
                                    Laptops
                                </h3>
                                <p className="text-slate-400 mb-6 max-w-[220px]">
                                    Pro machines for creators and gamers.
                                </p>
                                <div className="flex items-center gap-2 text-blue-400 font-bold group-hover:gap-4 transition-all">
                                    Shop Now <ArrowRight size={20} />
                                </div>
                            </div>
                            <Laptop
                                size={200}
                                className="absolute -right-10 -bottom-10 text-white/5 group-hover:scale-110 transition-all"
                            />
                        </Link>
                        <Link
                            to="/smartphones"
                            className="group relative overflow-hidden bg-blue-600 rounded-[2.5rem] p-12 h-80 flex items-center hover:shadow-2xl hover:-translate-y-1 transition-all"
                        >
                            <div className="relative z-10 text-white">
                                <h3 className="text-4xl font-black mb-4">
                                    Smartphones
                                </h3>
                                <p className="text-blue-100 mb-6 max-w-[220px]">
                                    The latest from Apple, Samsung & more.
                                </p>
                                <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                                    Explore All <ArrowRight size={20} />
                                </div>
                            </div>
                            <Smartphone
                                size={200}
                                className="absolute -right-10 -bottom-10 text-white/10 group-hover:scale-110 transition-all"
                            />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ================= TRENDING ================= */}
            <section className="py-24 max-w-7xl mx-auto px-6">

                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">
                            Trending Now
                        </h2>
                        <p className="text-slate-500 mt-2">
                            The most popular tech this week
                        </p>
                    </div>

                    <Link
                        to="/shop"
                        className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                    >
                        View All Store <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
            {/* ================= TRUST ================= */}
            <Trust />
        </div>
    );
}