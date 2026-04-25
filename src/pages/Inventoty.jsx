import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Trash2, Edit3, ArrowLeft, Package, Search, Filter, AlertCircle, X, Percent } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * InventoryPage Component: A dedicated dashboard for Admins to manage 
 * the product catalog, adjust stock, and apply discounts via a custom modal.
 */
export default function InventoryPage() {
    const { products, deleteProduct, applyDiscount, user } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    // Modal state management for custom discount input
    const [modalConfig, setModalConfig] = useState({ isOpen: false, productId: null, value: '' });
    const [discountError, setDiscountError] = useState('');

    const navigate = useNavigate();

    // Security Gate: Ensure only Admins can access this view
    if (user?.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center p-10 bg-white rounded-3xl shadow-xl">
                    <h2 className="text-2xl font-black text-red-500">Access Denied</h2>
                </div>
            </div>
        );
    }

    // --- Modal Controls ---
    const openDiscountModal = (id) => {
        setModalConfig({ isOpen: true, productId: id, value: '' });
        setDiscountError('');
    };

    const closeDiscountModal = () => {
        setModalConfig({ isOpen: false, productId: null, value: '' });
        setDiscountError('');
    };

    /**
     * Validates and applies the custom discount percentage
     */
    const confirmCustomDiscount = () => {
        const num = Number(modalConfig.value);
        if (!isNaN(num) && num > 0 && num <= 100) {
            applyDiscount(modalConfig.productId, num);
            closeDiscountModal();
        } else {
            setDiscountError("Please enter a valid number between 1 and 100.");
        }
    };

    // Filter Logic: Filters by product name and selected category
    const filteredProducts = products.filter(p => {
        const matchesSearch = p.title?.toLowerCase().includes(searchTerm.toLowerCase());
        const safeCategory = (p.category || 'uncategorized').toLowerCase();
        const matchesCategory = filterCategory === 'all' || safeCategory === filterCategory.toLowerCase();
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-left relative">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* --- Page Header & Analytics Widgets --- */}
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
                        <p className="text-slate-500 mt-2 font-medium">Manage your complete product catalog and pricing.</p>
                    </div>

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

                {/* --- Search and Filter Controls --- */}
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
                            className="w-full md:w-48 bg-slate-50 p-4 pl-12 rounded-2xl outline-none text-sm font-bold text-slate-600 appearance-none cursor-pointer"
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

                {/* --- Main Data Table --- */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl overflow-x-auto">
                    <table className="w-full text-left min-w-[800px]">
                        <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                            <tr>
                                <th className="p-6">Product</th>
                                <th className="p-6">Category</th>
                                <th className="p-6">Price</th>
                                <th className="p-6 text-center">Sold</th>
                                <th className="p-6 text-center">Stock</th>
                                <th className="p-6 text-center">Status</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredProducts.length > 0 ? filteredProducts.map(p => (
                                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="p-6 flex items-center gap-4">
                                        <div className="w-14 h-14 bg-slate-100 rounded-2xl p-2">
                                            <img src={p.thumbnail} className="w-full h-full object-contain" alt="" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 leading-tight truncate max-w-[180px]">{p.title}</p>
                                            <p className="text-[10px] font-black text-blue-600 uppercase tracking-wide">{p.brand}</p>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl capitalize">
                                            {p.category}
                                        </span>
                                    </td>
                                    <td className="p-6 font-black text-slate-900">
                                        ${p.price}
                                        {p.discountPercentage > 0 && (
                                            <span className="block text-[10px] text-red-500">-{p.discountPercentage}% OFF</span>
                                        )}
                                    </td>
                                    <td className="p-6 text-center font-bold text-emerald-600">{p.sold || 0}</td>
                                    <td className="p-6 text-center font-black text-lg">{p.stock || 0}</td>
                                    <td className="p-6 text-center">
                                        {p.stock === 0 ? (
                                            <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-lg">Out of Stock</span>
                                        ) : p.stock < 10 ? (
                                            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg">Low Stock</span>
                                        ) : (
                                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">Healthy</span>
                                        )}
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {p.discountPercentage > 0 ? (
                                                <button onClick={() => applyDiscount(p.id, 0)} className="p-2.5 text-[10px] font-bold bg-slate-100 text-slate-500 hover:bg-slate-200 rounded-xl transition-all">Remove Sale</button>
                                            ) : (
                                                <button onClick={() => openDiscountModal(p.id)} className="p-2.5 text-[10px] font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl transition-all">Add Sale %</button>
                                            )}
                                            <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Edit3 size={18} /></button>
                                            <button onClick={() => deleteProduct(p.id)} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="7" className="p-20 text-center text-slate-400">
                                        <Package size={48} className="mx-auto mb-4 opacity-20" />
                                        <p className="text-lg font-bold">No products found</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- Discount Input Modal --- */}
            {modalConfig.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-[2rem] p-6 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600"><Percent size={20} /></div>
                                <h3 className="font-black text-slate-900 text-lg">Add Discount</h3>
                            </div>
                            <button onClick={closeDiscountModal} className="text-slate-400 hover:text-slate-700 transition-colors"><X size={20} /></button>
                        </div>

                        <div className="mb-6 relative">
                            <input
                                type="number"
                                autoFocus
                                className="w-full bg-slate-50 p-4 rounded-2xl outline-none text-xl font-black text-slate-900 border border-slate-100 pr-12"
                                value={modalConfig.value}
                                onChange={(e) => setModalConfig({ ...modalConfig, value: e.target.value })}
                                onKeyDown={(e) => e.key === 'Enter' && confirmCustomDiscount()}
                            />
                            <Percent size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            {discountError && <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1"><AlertCircle size={12} /> {discountError}</p>}
                        </div>

                        <div className="flex gap-3">
                            <button onClick={closeDiscountModal} className="flex-1 p-4 rounded-2xl font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all">Cancel</button>
                            <button onClick={confirmCustomDiscount} className="flex-1 p-4 rounded-2xl font-black text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">Apply Sale</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}