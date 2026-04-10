import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Trash2, Edit3, Plus, Package, DollarSign, ShoppingBag, TrendingUp, Clock } from 'lucide-react';

export default function OwnerDashboard() {
    const { products, deleteProduct, addProduct, user, orders, getAnalytics } = useContext(AppContext);
    const [newP, setNewP] = useState({ title: '', price: '', category: 'smartphone', brand: '', thumbnail: '' });

    // استدعاء التحليلات من الـ Context
    const stats = getAnalytics();
    if (user?.role !== 'owner') return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center p-10 bg-white rounded-3xl shadow-xl">
                <h2 className="text-2xl font-black text-red-500">Access Denied</h2>
                <p className="text-slate-500 mt-2">Owners only area.</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* --- 1. Header --- */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 flex items-center gap-4">
                            <Package className="text-blue-600" size={36} /> Admin Dashboard
                        </h1>
                        <p className="text-slate-500 mt-2 font-medium text-left">Welcome back, {user.name}. Here's your business at a glance.</p>
                    </div>
                </div>

                {/* --- 2. Analytics Cards --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 text-left">
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100">
                        <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
                            <DollarSign size={24} />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Revenue</p>
                        <h3 className="text-3xl font-black text-slate-900">${stats.totalRevenue.toLocaleString()}</h3>
                    </div>

                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100">
                        <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-emerald-600">
                            <ShoppingBag size={24} />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Sales</p>
                        <h3 className="text-3xl font-black text-slate-900">{stats.totalOrders}</h3>
                    </div>

                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 lg:col-span-2 relative overflow-hidden group">
                        <TrendingUp className="absolute -right-6 -bottom-6 text-blue-50 group-hover:scale-110 transition-transform" size={150} />
                        <div className="relative z-10">
                            <div className="bg-orange-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-orange-600">
                                <TrendingUp size={24} />
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Best Selling Product</p>
                            <h3 className="text-2xl font-black text-slate-900 truncate max-w-[250px]">{stats.bestSellerName}</h3>
                            <p className="text-sm font-bold text-orange-600 mt-1">{stats.bestSellerQty} Units Sold</p>
                        </div>
                    </div>
                </div>

                {/* --- 3. Inventory & Recent Orders Layout --- */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                    
                    {/* Inventory Management (Left) */}
                    <div className="xl:col-span-2 space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-black text-slate-900">Inventory</h2>
                            <span className="text-xs font-bold bg-slate-900 text-white px-3 py-1 rounded-full">{products.length} Items</span>
                        </div>

                        {/* Add Product Inline Form */}
                        <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-3">
                            <input 
                                placeholder="Product Title" 
                                className="bg-slate-50 p-4 rounded-2xl outline-none text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all"
                                onChange={(e) => setNewP({ ...newP, title: e.target.value })}
                            />
                            <input 
                                placeholder="Price" 
                                type="number"
                                className="bg-slate-50 p-4 rounded-2xl outline-none text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all"
                                onChange={(e) => setNewP({ ...newP, price: Number(e.target.value) })}
                            />
                            <select 
                                className="bg-slate-50 p-4 rounded-2xl outline-none text-sm font-bold text-slate-500"
                                onChange={(e) => setNewP({ ...newP, category: e.target.value })}
                            >
                                <option value="smartphone">Smartphone</option>
                                <option value="laptop">Laptop</option>
                            </select>
                            <button 
                                onClick={() => addProduct(newP)}
                                className="bg-blue-600 text-white font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-900 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
                            >
                                <Plus size={20} /> Add
                            </button>
                        </div>

                        {/* Products Table */}
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    <tr>
                                        <th className="p-6">Product Info</th>
                                        <th className="p-6">Price</th>
                                        <th className="p-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 text-left">
                                    {products.map(p => (
                                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="p-6 flex items-center gap-4">
                                                <div className="w-12 h-12 bg-slate-100 rounded-xl flex-shrink-0 p-2">
                                                    <img src={p.thumbnail} className="w-full h-full object-contain" alt="" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-800 leading-none mb-1">{p.title}</p>
                                                    <p className="text-[10px] font-black text-blue-600 uppercase">{p.brand}</p>
                                                </div>
                                            </td>
                                            <td className="p-6 font-black text-slate-900">${p.price}</td>
                                            <td className="p-6 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Edit3 size={18} /></button>
                                                    <button onClick={() => deleteProduct(p.id)} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Orders (Right) */}
                    <div className="space-y-8">
                        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                            <Clock className="text-orange-500" /> Recent Sales
                        </h2>
                        <div className="space-y-4">
                            {orders.length > 0 ? orders.slice(0, 5).map(order => (
                                <div key={order.id} className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm text-left">
                                    <div className="flex justify-between items-start mb-3">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">ID: {order.id}</span>
                                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">Paid</span>
                                    </div>
                                    <p className="font-bold text-slate-800">{order.userName}</p>
                                    <div className="flex justify-between items-end mt-4">
                                        <p className="text-xs text-slate-400 font-medium">{order.date}</p>
                                        <p className="text-lg font-black text-blue-600">${order.total}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="bg-slate-100 border-2 border-dashed border-slate-200 rounded-[2rem] py-20 text-center">
                                    <p className="text-slate-400 font-bold">No orders yet.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}