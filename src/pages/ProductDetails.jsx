import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { smartphones } from '../assets/smartphones';
import { laptops } from '../assets/laptops';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, RotateCcw, Cpu, HardDrive, Smartphone, Laptop as LaptopIcon } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // دمج كل الداتا للبحث فيها
    const allProducts = [...smartphones, ...laptops];
    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  if (!product) return <div className="min-h-screen flex items-center justify-center font-bold">Loading...</div>;

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Navigation & Back */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition"
        >
          <ArrowLeft size={20} /> Back to Shopping
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left: Product Image (Glassmorphism Style) */}
        <div className="bg-slate-50 rounded-[3rem] p-12 flex items-center justify-center border border-slate-100 relative group">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-[500px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-6 left-6 bg-white px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2">
            {product.category === 'laptop' ? <LaptopIcon size={18} className="text-blue-600" /> : <Smartphone size={18} className="text-blue-600" />}
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">{product.category}</span>
          </div>
        </div>

        {/* Right: Product Content */}
        <div className="flex flex-col justify-center">
          <p className="text-blue-600 font-black uppercase tracking-[0.2em] mb-4">{product.brand}</p>
          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">{product.title}</h1>

          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-1 text-yellow-500 font-bold">
              <Star size={20} fill="currentColor" /> {product.rating}
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <p className="text-emerald-600 font-bold text-sm">In Stock ({product.stock} units)</p>
          </div>

          <p className="text-slate-500 text-lg leading-relaxed mb-10">
            {product.description}
          </p>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
              <Cpu className="text-blue-600" size={20} />
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Performance</p>
                <p className="text-sm font-bold text-slate-700">{product.specs.processor || product.specs.ram + " RAM"}</p>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
              <HardDrive className="text-blue-600" size={20} />
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Storage Capacity</p>
                <p className="text-sm font-bold text-slate-700">{product.specs.storage}</p>
              </div>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="flex items-center gap-10">
            <div>
              <p className="text-slate-400 font-bold text-sm uppercase mb-1">Total Price</p>
              <span className="text-4xl font-black text-slate-900">${product.price}</span>
            </div>
            <button className="flex-1 bg-blue-600 text-white h-16 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-95">
              <ShoppingCart size={24} /> Add to Cart
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-slate-100">
            <div className="text-center">
              <Truck size={20} className="mx-auto mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500">Fast Delivery</p>
            </div>
            <div className="text-center border-x border-slate-100">
              <ShieldCheck size={20} className="mx-auto mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500">1 Year Warranty</p>
            </div>
            <div className="text-center">
              <RotateCcw size={20} className="mx-auto mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500">Easy Return</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}