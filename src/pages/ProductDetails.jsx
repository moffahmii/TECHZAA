import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { smartphones } from '../assets/smartphones';
import { laptops } from '../assets/laptops';
import { AppContext } from '../context/AppContext';
import {
  ShoppingCart, ArrowLeft, Star, ShieldCheck,
  Truck, RotateCcw, Cpu, HardDrive,
  Smartphone, Laptop as LaptopIcon, Zap
} from 'lucide-react';

/**
 * ProductDetails Component: Fetches and displays comprehensive information 
 * about a single product, including technical specs, pricing, and availability.
 */
export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(AppContext);
  
  const [product, setProduct] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  /**
   * Data Fetching: Searches through all product assets to find 
   * the specific item matching the URL ID.
   */
  useEffect(() => {
    // Ensure the page starts at the top when navigating to a new product
    window.scrollTo(0, 0);

    const allProducts = [...smartphones, ...laptops];
    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  /**
   * Notification Helper: Triggers a temporary toast message
   */
  const showPopup = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  /**
   * Cart Integration: Adds current item to the global shopping cart
   */
  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      showPopup(`${product.title} added to cart!`);
    }
  };

  // Loading State UI
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-400 font-bold flex items-center gap-2">
          <RotateCcw className="animate-spin" size={20} /> Loading Product Details...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20 font-sans relative">

      {/* Global Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100]">
          <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-800 animate-in fade-in slide-in-from-bottom-2">
            <Zap size={18} className="text-blue-400 fill-blue-400" />
            <span className="font-bold text-sm">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
        >
          <ArrowLeft size={20} /> Back to Shopping
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left Column: Product Visuals */}
        <div className="bg-slate-50 rounded-[3rem] p-12 flex items-center justify-center border border-slate-100 relative h-fit group">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-[500px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
          />
          {/* Category Badge */}
          <div className="absolute top-6 left-6 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
            {product.category === 'laptop' ?
              <LaptopIcon size={18} className="text-blue-600" /> :
              <Smartphone size={18} className="text-blue-600" />
            }
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">{product.category}</span>
          </div>
        </div>

        {/* Right Column: Product Information & Purchase Controls */}
        <div className="flex flex-col justify-center text-left">
          {/* Brand Tag */}
          <div className="mb-4">
            <span className="text-blue-600 font-black uppercase tracking-[0.2em] bg-blue-50 px-4 py-1.5 rounded-full text-xs">
              {product.brand}
            </span>
          </div>

          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            {product.title}
          </h1>

          {/* Social Proof & Stock Status */}
          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-1 text-yellow-500 font-bold text-lg">
              <Star size={20} fill="currentColor" /> {product.rating}
            </div>
            <div className="h-4 w-px bg-slate-200" />
            <p className="text-emerald-600 font-bold text-sm bg-emerald-50 px-3 py-1 rounded-lg">
              Stock: {product.stock} units available
            </p>
          </div>

          <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-xl">
            {product.description}
          </p>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {/* Processor / RAM Spec */}
            <div className="p-5 bg-white rounded-2xl border border-slate-200 flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-xl">
                <Cpu className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Performance</p>
                <p className="text-base font-bold text-slate-800">
                  {product.specs?.processor || `${product.specs?.ram} RAM`}
                </p>
              </div>
            </div>

            {/* Storage Spec */}
            <div className="p-5 bg-white rounded-2xl border border-slate-200 flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-xl">
                <HardDrive className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Storage</p>
                <p className="text-base font-bold text-slate-800">{product.specs?.storage || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Pricing Section & Call to Action */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-6 border-t border-slate-100">
            <div>
              <p className="text-slate-400 font-bold text-xs uppercase mb-1 tracking-widest">Price</p>
              <span className="text-5xl font-black text-slate-900">${product.price}</span>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full sm:flex-1 bg-slate-900 text-white h-16 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-lg active:scale-95"
            >
              <ShoppingCart size={24} /> Add to Cart
            </button>
          </div>

          {/* Service Trust Badges */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-100">
            <div className="flex flex-col items-center">
              <Truck size={22} className="mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter text-center">Fast Delivery</p>
            </div>
            <div className="flex flex-col items-center border-x border-slate-100 px-2">
              <ShieldCheck size={22} className="mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter text-center">1 Year Warranty</p>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw size={22} className="mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter text-center">Easy Returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}