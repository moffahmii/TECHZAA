import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
    Trash2, 
    Edit3, 
    Plus, 
    Package, 
    DollarSign, 
    ShoppingBag, 
    TrendingUp, 
    Clock, 
    ArrowRight, 
    Calendar,
    Users // تم إضافة أيقونة المستخدمين
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function OwnerDashboard() {
    const { products, deleteProduct, addProduct, user, orders, getAnalytics, loading } = useContext(AppContext);
    
    // حالة لإضافة منتج سريع
    const [newP, setNewP] = useState({ title: '', price: '', category: 'smartphone', brand: '', thumbnail: '', stock: '' });
    
    // حالة لتتبع فلتر الوقت للإحصائيات
    const [timeframe, setTimeframe] = useState('all');

    const navigate = useNavigate();

    // جلب الإحصائيات بناءً على الفلتر المختار
    const stats = getAnalytics(timeframe);

    // 1. حالة التحميل: منع الوميض المزعج أثناء قراءة بيانات المستخدم
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    // 2. حماية الصفحة (للمديرين فقط)
    if (!user || user.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center p-10 bg-white rounded-3xl shadow-xl border border-slate-100">
                    <h2 className="text-2xl font-black text-red-500">Access Denied</h2>
                    <p className="text-slate-500 mt-2 font-medium">Owners only area. Please login as Admin.</p>
                    <button 
                        onClick={() => navigate('/login')}
                        className="mt-6 bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-600 transition-all"
                    >
                        Go to Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-left">
            <div className="max-w-7xl mx-auto">

                {/* --- 1. Header & Quick Actions --- */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 flex items-center gap-4 mb-2">
                            <Package className="text-blue-600" size={36} /> Admin Dashboard
                        </h1>
                        <p className="text-slate-500 font-medium text-left">Welcome back, {user.name}. Here's your business at a glance.</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                        <button 
                            onClick={() => navigate('/orders')} 
                            className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg shadow-slate-200"
                        >
                            <Package size={16} /> Manage Orders
                        </button>

                        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
                            <Calendar className="text-slate-400 mx-2 flex-shrink-0" size={18} />
                            {['all', 'weekly', 'monthly'].map((tf) => (
                                <button 
                                    key={tf}
                                    onClick={() => setTimeframe(tf)}
                                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all capitalize whitespace-nowrap ${timeframe === tf ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-500 hover:bg-slate-50'}`}
                                >
                                    {tf}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- 2. Analytics Cards --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 text-left">
                    {/* Revenue Card */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
                        <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
                            <DollarSign size={24} />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenue</p>
                        <h3 className="text-3xl font-black text-slate-900">${stats.totalRevenue.toLocaleString()}</h3>
                    </div>

                    {/* Sales Card */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
                        <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-emerald-600">
                            <ShoppingBag size={24} />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sales Count</p>
                        <h3 className="text-3xl font-black text-slate-900">{stats.totalOrders}</h3>
                    </div>

                    {/* Users Card - الإضافة الجديدة */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
                        <div className="bg-purple-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-purple-600">
                            <Users size={24} />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Customers</p>
                        <h3 className="text-3xl font-black text-slate-900">{stats.totalUsers}</h3>
                    </div>

                    {/* Best Seller Card */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group transition-transform hover:-translate-y-1 duration-300">
                        <div className="relative z-10">
                            <div className="bg-orange-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-orange-600">
                                <TrendingUp size={24} />
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inventory Status</p>
                            <h3 className="text-xl font-black text-slate-900">{products.length} Products</h3>
                            <p className="text-xs font-bold text-orange-600 mt-1">Live Catalog</p>
                        </div>
                    </div>
                </div>

                {/* --- 3. Main Layout --- */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">

                    {/* Left: Quick Inventory */}
                    <div className="xl:col-span-2 space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-black text-slate-900">Recent Products</h2>
                            <button onClick={() => navigate('/dashboard/inventory')} className="text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition-colors flex items-center gap-2">
                                Full Inventory <ArrowRight size={16} />
                            </button>
                        </div>

                        {/* Quick Add Form */}
                        <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-5 gap-3">
                            <input
                                placeholder="Title"
                                className="bg-slate-50 p-4 rounded-2xl outline-none text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all"
                                onChange={(e) => setNewP({ ...newP, title: e.target.value })}
                            />
                            <input
                                placeholder="Price"
                                type="number"
                                className="bg-slate-50 p-4 rounded-2xl outline-none text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all"
                                onChange={(e) => setNewP({ ...newP, price: Number(e.target.value) })}
                            />
                            <input
                                placeholder="Stock"
                                type="number"
                                className="bg-slate-50 p-4 rounded-2xl outline-none text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all"
                                onChange={(e) => setNewP({ ...newP, stock: Number(e.target.value) })}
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

                        {/* Compact Table */}
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    <tr>
                                        <th className="p-6">Product</th>
                                        <th className="p-6">Price</th>
                                        <th className="p-6 text-center">Stock</th>
                                        <th className="p-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 text-left">
                                    {products.slice(0, 5).map(p => (
                                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="p-6 flex items-center gap-4">
                                                <div className="w-10 h-10 bg-slate-100 rounded-lg flex-shrink-0 p-1">
                                                    <img src={p.thumbnail} className="w-full h-full object-contain mix-blend-multiply" alt="" />
                                                </div>
                                                <p className="font-bold text-slate-800 text-sm truncate max-w-[120px]">{p.title}</p>
                                            </td>
                                            <td className="p-6 font-black text-slate-900 text-sm">${p.price}</td>
                                            <td className="p-6 text-center">
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-bold ${p.stock < 10 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                                                    {p.stock}
                                                </span>
                                            </td>
                                            <td className="p-6 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button className="p-2 text-slate-400 hover:text-blue-600"><Edit3 size={16} /></button>
                                                    <button onClick={() => deleteProduct(p.id)} className="p-2 text-slate-400 hover:text-red-500"><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Right: Recent Sales */}
                    <div className="space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                                <Clock className="text-orange-500" /> Recent
                            </h2>
                            <button onClick={() => navigate('/orders')} className="text-sm font-bold text-blue-600 hover:underline">All Orders</button>
                        </div>
                        <div className="space-y-4">
                            {orders.length > 0 ? orders.slice(0, 5).map(order => (
                                <div key={order.id} className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm text-left">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{order.id}</span>
                                        <span className={`text-[9px] font-black px-2 py-1 rounded-lg border uppercase ${
                                            order.status === 'Delivered' ? 'border-emerald-200 text-emerald-600 bg-emerald-50' : 'border-orange-200 text-orange-600 bg-orange-50'
                                        }`}>
                                            {order.status || 'Processing'}
                                        </span>
                                    </div>
                                    <p className="font-bold text-slate-800 text-sm truncate">{order.userName}</p>
                                    <div className="flex justify-between items-end mt-4">
                                        <p className="text-[10px] text-slate-400 font-bold">{order.date}</p>
                                        <p className="text-lg font-black text-blue-600">${order.total?.toLocaleString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="bg-slate-100 border-2 border-dashed border-slate-200 rounded-[2.5rem] py-20 text-center">
                                    <p className="text-slate-400 font-bold text-sm">No sales yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}