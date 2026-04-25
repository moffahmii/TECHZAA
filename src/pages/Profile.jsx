import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { User, MapPin, Phone, FileText, Package, Save, CheckCircle, Truck, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Profile Component: Manages user account settings, shipping information,
 * and provides a snapshot of recent order history.
 */
export default function Profile() {
    const { user, updateProfile, orders } = useContext(AppContext);
    const navigate = useNavigate();

    // Local state for profile form fields
    const [formData, setFormData] = useState({
        phone: "",
        address: "",
        notes: ""
    });
    const [isSaved, setIsSaved] = useState(false);

    /**
     * Sync local state with user data from context on mount or user change.
     */
    useEffect(() => {
        if (user) {
            setFormData({
                phone: user.phone || "",
                address: user.address || "",
                notes: user.notes || ""
            });
        }
    }, [user]);

    // Filter orders to show only those belonging to the current user
    const myOrders = orders.filter((o) => o.userName === user?.name || o.userId === user?.email);

    /**
     * Handles the form submission to update profile details.
     */
    const handleSave = (e) => {
        e.preventDefault();
        updateProfile(formData);
        setIsSaved(true);
        // Reset the success message visibility after 3 seconds
        setTimeout(() => setIsSaved(false), 3000);
    };

    // Protection gate
    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-50 pt-24 px-6 pb-20 font-sans text-left">
            <div className="max-w-6xl mx-auto">
                
                <h1 className="text-4xl font-black mb-10 flex items-center gap-4 text-slate-900">
                    <User className="text-blue-600" size={36} /> My Profile
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    
                    {/* --- Left Column: Shipping & Account Settings Form --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <form onSubmit={handleSave} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-black text-slate-900 mb-6 border-b border-slate-100 pb-4">
                                Shipping Details
                            </h2>

                            {/* Read-only Personal Info Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                                    <input 
                                        type="text" 
                                        value={user.name} 
                                        disabled 
                                        className="w-full bg-slate-100 p-4 rounded-2xl outline-none text-sm font-bold text-slate-500 cursor-not-allowed border border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                                    <input 
                                        type="email" 
                                        value={user.email} 
                                        disabled 
                                        className="w-full bg-slate-100 p-4 rounded-2xl outline-none text-sm font-bold text-slate-500 cursor-not-allowed border border-transparent"
                                    />
                                </div>
                            </div>

                            {/* Editable Shipping Fields */}
                            <div className="space-y-6">
                                {/* Phone Number Input */}
                                <div>
                                    <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        <Phone size={14} /> Phone Number
                                    </label>
                                    <input 
                                        type="tel" 
                                        placeholder="e.g. +20 123 456 7890" 
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        className="w-full bg-slate-50 p-4 rounded-2xl outline-none text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 transition-all border border-transparent focus:bg-white"
                                    />
                                </div>

                                {/* Address Textarea */}
                                <div>
                                    <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        <MapPin size={14} /> Delivery Address
                                    </label>
                                    <textarea 
                                        rows="3"
                                        placeholder="Street name, Building, City..." 
                                        value={formData.address}
                                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                                        className="w-full bg-slate-50 p-4 rounded-2xl outline-none text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 transition-all border border-transparent focus:bg-white resize-none"
                                    />
                                </div>

                                {/* Delivery Notes */}
                                <div>
                                    <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        <FileText size={14} /> Additional Notes
                                    </label>
                                    <textarea 
                                        rows="2"
                                        placeholder="e.g. Call before arrival, leave with security..." 
                                        value={formData.notes}
                                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                                        className="w-full bg-slate-50 p-4 rounded-2xl outline-none text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 transition-all border border-transparent focus:bg-white resize-none"
                                    />
                                </div>
                            </div>

                            {/* Form Actions and Success Feedback */}
                            <div className="mt-8 flex items-center justify-between">
                                {isSaved ? (
                                    <span className="text-emerald-600 font-bold flex items-center gap-2 animate-pulse">
                                        <CheckCircle size={20} /> Changes Saved Successfully
                                    </span>
                                ) : (
                                    <div /> 
                                )}
                                
                                <button 
                                    type="submit"
                                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-slate-900 active:scale-95 transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
                                >
                                    <Save size={20} /> Update Profile
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* --- Right Column: Recent Activity / Orders Sidebar --- */}
                    <div className="space-y-6">
                        <div className="bg-slate-900 p-8 rounded-[2rem] shadow-xl text-white">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-black flex items-center gap-3">
                                    <Package className="text-blue-400" /> Recent Orders
                                </h2>
                                <button onClick={() => navigate('/orders')} className="text-xs font-bold text-slate-300 hover:text-white underline">
                                    View All
                                </button>
                            </div>

                            {myOrders.length === 0 ? (
                                <div className="text-center py-10 bg-slate-800/50 rounded-2xl border border-slate-700 border-dashed">
                                    <p className="text-slate-400 font-bold text-sm">No orders yet.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {myOrders.slice(0, 3).map(order => (
                                        <div 
                                            key={order.id} 
                                            onClick={() => navigate('/orders')}
                                            className="bg-slate-800 p-4 rounded-2xl flex items-center justify-between hover:bg-slate-700 transition-colors cursor-pointer"
                                        >
                                            <div>
                                                <p className="font-bold text-sm">{order.id}</p>
                                                <p className="text-[10px] text-slate-400 mt-1">{order.date}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg ${
                                                    order.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400' : 
                                                    order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-400' : 
                                                    'bg-orange-500/20 text-orange-400'
                                                }`}>
                                                    {order.status || 'Processing'}
                                                </span>
                                                <p className="font-black mt-1 text-sm">${order.total?.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}