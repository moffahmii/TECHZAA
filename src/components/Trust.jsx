import React from 'react';
import { Truck, ShieldCheck, Zap } from "lucide-react";

/**
 * Trust Component: Showcases service highlights like delivery, 
 * warranty, and support to build customer confidence.
 */
export default function Trust() {
    return (
        <section className="pb-24 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            {/* Feature 1: Shipping Information */}
            <div className="p-8 border-4 border-[#8706A1] bg-white rounded-[2rem] shadow-xl shadow-white/20 transition-all hover:-translate-y-2 hover:shadow-white/60">
                <Truck className="mx-auto mb-4 text-blue-600" size={32} />
                <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">
                    Fast Delivery
                </h5>
                <p className="text-sm text-slate-500 mt-2">
                    Free shipping on orders over $500
                </p>
            </div>

            {/* Feature 2: Warranty Details */}
            <div className="p-8 border-4 border-[#8706A1] bg-white rounded-[2rem] shadow-xl shadow-white/20 transition-all hover:-translate-y-2 hover:shadow-white/60">
                <ShieldCheck className="mx-auto mb-4 text-blue-600" size={32} />
                <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">
                    Official Warranty
                </h5>
                <p className="text-sm text-slate-500 mt-2">
                    12-month brand warranty
                </p>
            </div>

            {/* Feature 3: Customer Support */}
            <div className="p-8 border-4 border-[#8706A1] bg-white rounded-[2rem] shadow-xl shadow-white/20 transition-all hover:-translate-y-2 hover:shadow-white/60">
                <Zap className="mx-auto mb-4 text-blue-600" size={32} />
                <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">
                    Expert Support
                </h5>
                <p className="text-sm text-slate-500 mt-2">
                    24/7 technical assistance
                </p>
            </div>

        </section>
    );
}