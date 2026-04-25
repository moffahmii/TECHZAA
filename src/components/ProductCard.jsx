import React from "react";
import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

/**
 * ProductCard Component: Displays a preview of a product including
 * images, pricing with discounts, and brand information.
 */
export default function ProductCard({ product }) {

    // Calculate final price based on discount percentage
    const hasDiscount = product.discountPercentage > 0;
    const finalPrice = hasDiscount
        ? product.price - (product.price * (product.discountPercentage / 100))
        : product.price;

    return (
        <Link
            to={`/product/${product.id}`}
            className="group bg-white rounded-3xl p-4 border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 block"
        >
            {/* Image Container */}
            <div className="aspect-square bg-slate-50 rounded-2xl mb-4 overflow-hidden relative">

                {/* Status Badges */}
                {product.isTrending && (
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-bold z-10">
                        Trending
                    </span>
                )}

                {hasDiscount && (
                    <span className="absolute top-3 right-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-black z-10 shadow-sm">
                        -{product.discountPercentage}%
                    </span>
                )}

                {/* Product Thumbnail */}
                <img
                    src={product.thumbnail || product.image || "/placeholder.jpg"}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply"
                />

                {/* Interactive Overlays */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300" />

                <button className="absolute bottom-3 right-3 bg-white p-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Zap size={18} className="text-blue-600" />
                </button>
            </div>

            {/* Product Details */}
            <div className="space-y-1">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-widest text-left">
                    {product.brand}
                </p>

                <h4 className="font-bold text-slate-900 text-left truncate">
                    {product.title}
                </h4>

                {/* Pricing Display Logic */}
                <div className="flex items-center gap-2 text-left mt-1">
                    {hasDiscount ? (
                        <>
                            <span className="text-lg font-black text-slate-900">
                                ${finalPrice.toFixed(2)}
                            </span>
                            <span className="text-sm font-bold text-slate-400 line-through">
                                ${product.price}
                            </span>
                        </>
                    ) : (
                        <span className="text-lg font-black text-slate-900">
                            ${product.price}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}