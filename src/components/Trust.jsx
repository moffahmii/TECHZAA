import {
    Zap,
    ShieldCheck,
    Truck,
} from "lucide-react";import React from 'react'

export default function Trust() {
    return <>
        <section className="pb-24 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 hover:bg-white rounded-[2rem] transition-all">
                <Truck className="mx-auto mb-4 text-blue-600" size={32} />
                <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">
                    Fast Delivery
                </h5>
                <p className="text-sm text-slate-500 mt-2">
                    Free shipping on orders over $500
                </p>
            </div>

            <div className="p-8 border-x border-slate-100 hover:bg-white rounded-[2rem] transition-all">
                <ShieldCheck className="mx-auto mb-4 text-blue-600" size={32} />
                <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">
                    Official Warranty
                </h5>
                <p className="text-sm text-slate-500 mt-2">
                    12-month brand warranty
                </p>
            </div>

            <div className="p-8 hover:bg-white rounded-[2rem] transition-all">
                <Zap className="mx-auto mb-4 text-blue-600" size={32} />
                <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">
                    Expert Support
                </h5>
                <p className="text-sm text-slate-500 mt-2">
                    24/7 technical assistance
                </p>
            </div>
        </section>

    </>
}
