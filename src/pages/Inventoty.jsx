import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Trash2, Edit3, ArrowLeft, Package, Search, Filter, AlertCircle, X, Percent } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function InventoryPage() {
    const { products, deleteProduct, applyDiscount, user } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    // 1. حالة الـ Modal الجديدة
    const [modalConfig, setModalConfig] = useState({ isOpen: false, productId: null, value: '' });
    const [discountError, setDiscountError] = useState('');

    const navigate = useNavigate();

    // حماية الصفحة (للمديرين فقط)
    if (user?.role !== 'admin') return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center p-10 bg-white rounded-3xl shadow-xl">
                <h2 className="text-2xl font-black text-red-500">Access Denied</h2>
            </div>
        </div>
    );

    // --- دوال التحكم في الـ Modal ---
    const openDiscountModal = (id) => {
        setModalConfig({ isOpen: true, productId: id, value: '' });
        setDiscountError('');
    };

    const closeDiscountModal = () => {
        setModalConfig({ isOpen: false, productId: null, value: '' });
        setDiscountError('');
    };

    const confirmCustomDiscount = () => {
        const num = Number(modalConfig.value);
        if (!isNaN(num) && num > 0 && num <= 100) {
            applyDiscount(modalConfig.productId, num);
            closeDiscountModal();
        } else {
            setDiscountError("Please enter a valid number between 1 and 100.");
        }
    };

    // فلترة المنتجات
    const filteredProducts = products.filter(p => {
        const matchesSearch = p.title?.toLowerCase().includes(searchTerm.toLowerCase());
        const safeCategory = (p.category || 'uncategorized').toLowerCase();
        const matchesCategory = filterCategory === 'all' || safeCategory === filterCategory.toLowerCase();
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-left relative">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* --- Header & Navigation --- */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors mb-4"
                        >
                            <ArrowLeft size={16} /> Back to Dashboard
                        </button>
                        <h1 className="text-4xl font-black text-slate-900 flex items-center gap-4">
                            <Package className="text-blue-600" size={36} /> Full Inventory
                        </h1>
                        <p className="text-slate-500 mt-2 font-medium">Manage your complete product catalog, stock levels, and pricing.</p>
                    </div>

                    {/* إحصائيات سريعة */}
                    <div className="flex gap-4">
                        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm">
                            <p className="text-[10px] font-black text-slate-400 uppercase">Total Items</p>
                            <p className="text-xl font-black text-slate-900">{products.length}</p>
                        </div>
                        <div className="bg-red-50 px-6 py-3 rounded-2xl border border-red-100 shadow-sm">
                            <p className="text-[10px] font-black text-red-400 uppercase">Low Stock</p>
                            <p className="text-xl font-black text-red-600">
                                {products.filter(p => p.stock < 10).length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* --- Controls (Search & Filter) --- */}
                <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search products by name..."
                            className="w-full bg-slate-50 p-4 pl-12 rounded-2xl outline-none text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="relative flex-shrink-0">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select
                            className="w-full md:w-48 bg-slate-50 p-4 pl-12 rounded-2xl outline-none text-sm font-bold text-slate-600 focus:ring-2 focus:ring-blue-600 transition-all appearance-none"
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            <option value="smartphone">Smartphones</option>
                            <option value="laptop">Laptops</option>
                            <option value="uncategorized">Uncategorized</option>
                        </select>
                    </div>
                </div>

                {/* --- Full Inventory Table --- */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl overflow-x-auto">
                    <table className="w-full text-left min-w-[800px]">
                        <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                            <tr>
                                <th className="p-6">Product</th>
                                <th className="p-6">Category</th>
                                <th className="p-6">Price</th>
                                <th className="p-6 text-center">Sold</th>
                                <th className="p-6 text-center">Stock Level</th>
                                <th className="p-6 text-center">Status</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-left">
                            {filteredProducts.length > 0 ? filteredProducts.map(p => (
                                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="p-6 flex items-center gap-4">
                                        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex-shrink-0 p-2 relative">
                                            <img
                                                src={p.thumbnail || 'https://via.placeholder.com/150?text=No+Image'}
                                                className="w-full h-full object-contain"
                                                alt={p.title || 'Product Image'}
                                            />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 leading-tight mb-1 truncate max-w-[200px]">{p.title}</p>
                                            <p className="text-[10px] font-black text-blue-600 uppercase tracking-wide">{p.brand || 'Unknown'}</p>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl capitalize">
                                            {p.category || 'Uncategorized'}
                                        </span>
                                    </td>
                                    <td className="p-6 font-black text-slate-900">
                                        ${p.price}
                                        {p.discountPercentage > 0 && (
                                            <span className="block text-[10px] text-red-500 mt-1">-{p.discountPercentage}% OFF</span>
                                        )}
                                    </td>

                                    <td className="p-6 text-center font-bold text-emerald-600">{p.sold || 0}</td>

                                    <td className="p-6 text-center">
                                        <span className={`font-black text-lg ${p.stock < 10 ? 'text-red-600' : 'text-slate-700'}`}>
                                            {p.stock || 0}
                                        </span>
                                    </td>

                                    <td className="p-6 text-center">
                                        {p.stock === 0 ? (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-lg uppercase tracking-tighter">
                                                Out of Stock
                                            </span>
                                        ) : p.stock < 10 ? (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg uppercase tracking-tighter">
                                                <AlertCircle size={12} /> Low Stock
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg uppercase tracking-tighter">
                                                In Stock
                                            </span>
                                        )}
                                    </td>

                                    <td className="p-6">
                                        <div className="flex items-center justify-end gap-2 text-right">

                                            {/* زر الخصم المعدل لفتح الـ Modal */}
                                            {p.discountPercentage > 0 ? (
                                                <button
                                                    onClick={() => applyDiscount(p.id, 0)}
                                                    className="p-2.5 text-[10px] font-bold bg-slate-100 text-slate-500 hover:bg-slate-200 rounded-xl transition-all"
                                                    title="Remove Discount"
                                                >
                                                    Remove Sale
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => openDiscountModal(p.id)}
                                                    className="p-2.5 text-[10px] font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl transition-all"
                                                    title="Add Custom Discount"
                                                >
                                                    Add Sale %
                                                </button>
                                            )}

                                            <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all" title="Edit Product">
                                                <Edit3 size={18} />
                                            </button>
                                            <button onClick={() => deleteProduct(p.id)} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Delete Product">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="7" className="p-20 text-center">
                                        <div className="flex flex-col items-center justify-center text-slate-400">
                                            <Package size={48} className="mb-4 opacity-20" />
                                            <p className="text-lg font-bold">No products found</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ========================================= */}
            {/* --- Discount Modal (نافذة الخصم المخصصة) --- */}
            {/* ========================================= */}
            {modalConfig.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">

                    {/* Modal Box */}
                    <div className="bg-white rounded-[2rem] p-6 w-full max-w-sm shadow-2xl transform transition-all animate-in fade-in zoom-in-95 duration-200">

                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600">
                                    <Percent size={20} />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-900 text-lg">Add Discount</h3>
                                    <p className="text-xs font-medium text-slate-500">Apply a sale percentage.</p>
                                </div>
                            </div>
                            <button
                                onClick={closeDiscountModal}
                                className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mb-6 relative">
                            <input
                                type="number"
                                autoFocus
                                placeholder="e.g. 15"
                                className="w-full bg-slate-50 p-4 rounded-2xl outline-none text-xl font-black text-slate-900 focus:ring-2 focus:ring-blue-600 transition-all border border-slate-100 pr-12"
                                value={modalConfig.value}
                                onChange={(e) => setModalConfig({ ...modalConfig, value: e.target.value })}
                                onKeyDown={(e) => e.key === 'Enter' && confirmCustomDiscount()}
                            />
                            <Percent size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />

                            {/* رسالة الخطأ */}
                            {discountError && (
                                <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1">
                                    <AlertCircle size={12} /> {discountError}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={closeDiscountModal}
                                className="flex-1 p-4 rounded-2xl font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmCustomDiscount}
                                className="flex-1 p-4 rounded-2xl font-black text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-600/20"
                            >
                                Apply Sale
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}       