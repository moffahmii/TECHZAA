import React, { useState, useEffect } from "react";
import {
  Trash2,
  Plus,
  ArrowLeft,
  CheckCircle2,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Compare() {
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

  const clearAll = () => {
    setCompareItems([]);
    localStorage.removeItem("compareList");
  };

  // 🔥 تحديد أعلى Rating تلقائيًا
  const highestRated =
    compareItems.length > 0
      ? Math.max(...compareItems.map((item) => item.rating || 0))
      : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-14 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-center mb-14">
          <div>
            <Link
              to="/"
              className="text-blue-600 flex items-center gap-2 font-bold mb-3 hover:gap-3 transition-all"
            >
              <ArrowLeft size={18} /> Back to Shop
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">
              Compare Devices
            </h1>
          </div>

          {compareItems.length > 0 && (
            <button
              onClick={clearAll}
              className="text-red-500 font-bold hover:bg-red-50 px-5 py-2 rounded-xl transition"
            >
              Clear All
            </button>
          )}
        </div>

        {/* ================= EMPTY STATE ================= */}
        {compareItems.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-200 shadow-sm">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-slate-50">
              <Plus size={36} className="text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">
              Your comparison list is empty
            </h3>
            <p className="text-slate-500 mb-6">
              Add devices to compare specs side by side.
            </p>
            <Link
              to="/smartphones"
              className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg"
            >
              Browse Devices
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">

            <div className="grid grid-cols-1 md:grid-cols-[250px_repeat(auto-fit,minmax(280px,1fr))] bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">

              {/* ================= LABELS COLUMN ================= */}
              <div className="hidden md:block bg-slate-50 p-8 pt-[300px] space-y-14 border-r border-slate-100">
                {["Brand", "Price", "Storage", "RAM", "Rating"].map((label) => (
                  <div
                    key={label}
                    className="font-bold text-slate-400 uppercase tracking-widest text-xs border-b pb-4"
                  >
                    {label}
                  </div>
                ))}
              </div>

              {/* ================= PRODUCTS ================= */}
              {compareItems.map((item) => {
                const isBest = item.rating === highestRated;

                return (
                  <div
                    key={item.id}
                    className={`relative p-8 border-r border-slate-100 transition-all duration-300 ${isBest ? "bg-emerald-50/40" : ""
                      }`}
                  >
                    {/* Best Badge */}
                    {isBest && (
                      <div className="absolute top-4 left-4 flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        <Star size={12} /> Best Choice
                      </div>
                    )}

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCompare(item.id)}
                      className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition"
                    >
                      <Trash2 size={20} />
                    </button>

                    {/* Image & Title */}
                    <div className="text-center mb-12">
                      <div className="h-52 flex items-center justify-center mb-6">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          loading="lazy"
                          className="max-h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <h3 className="text-xl font-black text-slate-900">
                        {item.title}
                      </h3>
                    </div>

                    {/* Specs */}
                    <div className="space-y-12">
                      {[
                        item.brand,
                        `$${item.price}`,
                        item.specs?.storage || "-",
                        item.specs?.ram || "-",
                      ].map((value, index) => (
                        <div key={index} className="border-b border-slate-50 pb-4">
                          <span className="md:hidden text-[10px] font-bold text-slate-400 uppercase">
                            {["Brand", "Price", "Storage", "RAM"][index]}
                          </span>
                          <div
                            className={`py-2 ${index === 1
                                ? "text-blue-600 font-black text-2xl"
                                : "text-slate-700 font-medium"
                              }`}
                          >
                            {value}
                          </div>
                        </div>
                      ))}

                      {/* Rating */}
                      <div className="border-b border-slate-50 pb-4">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold">
                          <CheckCircle2 size={16} />
                          {item.rating || 0} / 5.0
                        </div>
                      </div>

                      {/* CTA */}
                      <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 hover:-translate-y-1 active:scale-95 transition-all shadow-lg shadow-blue-200">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* ================= EMPTY SLOT ================= */}
              {compareItems.length === 1 && (
                <div className="flex flex-col items-center justify-center p-8 border-dashed border-2 border-slate-100 m-6 rounded-[2rem] bg-slate-50">
                  <div className="bg-white p-6 rounded-full mb-4 shadow">
                    <Plus size={32} className="text-slate-300" />
                  </div>
                  <Link
                    to="/smartphones"
                    className="text-sm font-bold text-blue-600 hover:underline"
                  >
                    Add another device
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}