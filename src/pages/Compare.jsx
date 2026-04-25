import React, { useState, useEffect, useContext } from "react";
import { Trash2, ArrowLeft, Award, Zap, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

/**
 * Compare Component: Allows users to view and compare technical specifications 
 * of multiple devices, providing a smart logic for the "best pick".
 */
export default function Compare() {
  const { addToCart } = useContext(AppContext);
  const [compareItems, setCompareItems] = useState([]);

  // Load comparison list from LocalStorage on mount
  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("compareList")) || [];
    setCompareItems(list);
  }, []);

  /**
   * Removes a specific device from the comparison state and storage.
   */
  const removeFromCompare = (id) => {
    const newList = compareItems.filter((item) => item.id !== id);
    setCompareItems(newList);
    localStorage.setItem("compareList", JSON.stringify(newList));
  };

  /**
   * Smart Verdict Logic: Analyzes current items to determine winners 
   * in categories like performance (Rating) and value (Price).
   */
  const generateVerdict = () => {
    if (compareItems.length < 2) return null;

    // Highest Rated (Quality King)
    const topRated = [...compareItems].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];

    // Lowest Price (Budget King)
    const cheapest = [...compareItems].sort((a, b) => a.price - b.price)[0];

    return { topRated, cheapest };
  };

  const verdict = generateVerdict();

  return (
    <div className="min-h-screen bg-slate-50 py-14 px-6">
      <div className="max-w-7xl mx-auto text-left">

        {/* Header Navigation */}
        <div className="flex justify-between items-center mb-14">
          <div>
            <Link to="/" className="text-blue-600 flex items-center gap-2 font-bold mb-3 hover:gap-3 transition-all">
              <ArrowLeft size={18} /> Back to Shop
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">Compare Devices</h1>
          </div>
          {compareItems.length > 0 && (
            <button
              onClick={() => { setCompareItems([]); localStorage.removeItem("compareList"); }}
              className="text-red-500 font-bold hover:bg-red-50 px-5 py-2 rounded-xl transition"
            >
              Clear All
            </button>
          )}
        </div>

        {compareItems.length === 0 ? (
          /* Empty State */
          <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Your comparison list is empty</h3>
            <Link to="/smartphones" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">Browse Devices</Link>
          </div>
        ) : (
          <>
            {/* Comparison Grid Table */}
            <div className="grid grid-cols-1 md:grid-cols-[250px_repeat(auto-fit,minmax(280px,1fr))] bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden mb-10">

              {/* Row Labels (Desktop only side-bar) */}
              <div className="hidden md:block bg-slate-50 p-8 pt-[300px] space-y-14 border-r border-slate-100">
                {["Brand", "Price", "Storage", "Rating"].map((label) => (
                  <div key={label} className="font-bold text-slate-400 uppercase tracking-widest text-xs border-b pb-4">
                    {label}
                  </div>
                ))}
              </div>

              {/* Product Columns */}
              {compareItems.map((item) => (
                <div key={item.id} className="relative p-8 border-r border-slate-100">
                  <button onClick={() => removeFromCompare(item.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition">
                    <Trash2 size={20} />
                  </button>

                  <div className="text-center mb-12">
                    <img src={item.thumbnail} className="h-40 mx-auto object-contain mb-6" alt={item.title} />
                    <h3 className="text-xl font-black text-slate-900">{item.title}</h3>
                  </div>

                  <div className="space-y-12">
                    {[item.brand, `$${item.price}`, item.specs?.storage || "-", item.rating].map((val, idx) => (
                      <div key={idx} className="border-b border-slate-50 pb-4">
                        {/* Labels for Mobile View */}
                        <span className="md:hidden text-[10px] font-bold text-slate-400 uppercase">
                          {["Brand", "Price", "Storage", "Rating"][idx]}
                        </span>
                        <div className={`py-2 font-bold ${idx === 1 ? "text-blue-600 text-2xl" : "text-slate-700"}`}>
                          {val}
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={() => addToCart(item)}
                      className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-all shadow-lg shadow-blue-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Smart Verdict / AI Recommendation Section */}
            {verdict && (
              <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
                    <Zap className="text-yellow-400 fill-yellow-400" /> TECHZO Verdict
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Highest Rated Pick */}
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl"><Award /></div>
                        <h4 className="font-bold text-lg">Top Performance Choice</h4>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        If you prioritize quality and user satisfaction, <strong>{verdict.topRated.title}</strong> is our winner with a rating of <strong>{verdict.topRated.rating}/5</strong>.
                      </p>
                    </div>

                    {/* Best Value Pick */}
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl"><DollarSign /></div>
                        <h4 className="font-bold text-lg">Budget Friendly (Value)</h4>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Looking to save? <strong>{verdict.cheapest.title}</strong> is the most affordable option at <strong>${verdict.cheapest.price}</strong>, offering essential features.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Decorative background blur */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[120px] -z-0" />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}