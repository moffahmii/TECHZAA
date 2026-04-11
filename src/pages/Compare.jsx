import React, { useState, useEffect, useContext } from "react";
import { Trash2, Plus, ArrowLeft, CheckCircle2, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function Compare() {
  const { addToCart } = useContext(AppContext);
  const [compareItems, setCompareItems] = useState([]);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("compareList")) || [];
    setCompareItems(list);
  }, []);

  const removeFromCompare = (id) => {
    const newList = compareItems.filter((item) => item.id !== id);
    setCompareItems(newList);
    localStorage.setItem("compareList", JSON.stringify(newList));
  };

  const highestRated = compareItems.length > 0 ? Math.max(...compareItems.map((item) => item.rating || 0)) : null;

  return (
    <div className="min-h-screen bg-slate-50 py-14 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-14 text-left">
          <div>
            <Link to="/" className="text-blue-600 flex items-center gap-2 font-bold mb-3 hover:gap-3 transition-all"><ArrowLeft size={18} /> Back to Shop</Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">Compare Devices</h1>
          </div>
          {compareItems.length > 0 && (
            <button onClick={() => { setCompareItems([]); localStorage.removeItem("compareList"); }} className="text-red-500 font-bold hover:bg-red-50 px-5 py-2 rounded-xl transition">Clear All</button>
          )}
        </div>

        {compareItems.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Your comparison list is empty</h3>
            <Link to="/smartphones" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">Browse Devices</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-[250px_repeat(auto-fit,minmax(280px,1fr))] bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <div className="hidden md:block bg-slate-50 p-8 pt-[300px] space-y-14 border-r border-slate-100 text-left">
              {["Brand", "Price", "Storage", "Rating"].map((label) => (
                <div key={label} className="font-bold text-slate-400 uppercase tracking-widest text-xs border-b pb-4">{label}</div>
              ))}
            </div>

            {compareItems.map((item) => {
              const isBest = item.rating === highestRated;
              return (
                <div key={item.id} className={`relative p-8 border-r border-slate-100 text-left ${isBest ? "bg-emerald-50/40" : ""}`}>
                  <button onClick={() => removeFromCompare(item.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition"><Trash2 size={20} /></button>
                  <div className="text-center mb-12">
                    <img src={item.thumbnail} className="h-40 mx-auto object-contain mb-6" alt="" />
                    <h3 className="text-xl font-black text-slate-900">{item.title}</h3>
                  </div>
                  <div className="space-y-12">
                    {[item.brand, `$${item.price}`, item.specs?.storage || "-", item.rating].map((val, idx) => (
                      <div key={idx} className="border-b border-slate-50 pb-4">
                        <span className="md:hidden text-[10px] font-bold text-slate-400 uppercase">{["Brand", "Price", "Storage", "Rating"][idx]}</span>
                        <div className={`py-2 font-bold ${idx === 1 ? "text-blue-600 text-2xl" : "text-slate-700"}`}>{val}</div>
                      </div>
                    ))}
                    <button onClick={() => addToCart(item)} className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-all shadow-lg shadow-blue-200">Add to Cart</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}