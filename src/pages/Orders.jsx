import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Package, Clock, CheckCircle, Truck } from "lucide-react";

/**
 * Orders Component: Displays a list of orders. 
 * Admins can manage all system orders and update their status, 
 * while regular users can only view their own personal purchase history.
 */
export default function Orders() {
    // Access global state and order management functions from AppContext
    const { orders, user, updateOrderStatus } = useContext(AppContext);

    /**
     * Filter Logic: 
     * Admins see everything. 
     * Users see only orders matching their email or user ID.
     */
    const displayOrders = user?.role === "admin"
        ? orders
        : orders.filter((o) => o.userName === user?.email || o.userId === user?.email);

    /**
     * Styling helper for order status badges
     * @param {string} status - Current order status
     */
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Shipped': return 'bg-blue-50 text-blue-600 border-blue-200';
            case 'Delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
            case 'Cancelled': return 'bg-red-50 text-red-600 border-red-200';
            default: return 'bg-orange-50 text-orange-600 border-orange-200'; // Default: Processing
        }
    };

    /**
     * Icon helper for order status representation
     */
    const getStatusIcon = (status) => {
        switch (status) {
            case 'Shipped': return <Truck size={16} />;
            case 'Delivered': return <CheckCircle size={16} />;
            default: return <Clock size={16} />;
        }
    };

    // Guest protection gate
    if (!user) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <h2 className="text-xl font-bold text-slate-400">Please login to view orders.</h2>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 pt-20 px-6 pb-20 font-sans text-left">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-4xl font-black mb-10 flex items-center gap-4 text-slate-900">
                    <Package className="text-blue-600" size={36} />
                    {user?.role === "admin" ? "Manage All Orders" : "My Orders"}
                </h1>

                {displayOrders.length === 0 ? (
                    /* Empty Orders State */
                    <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2rem] py-20 text-center">
                        <Package size={48} className="mx-auto mb-4 text-slate-300" />
                        <p className="text-slate-400 font-bold text-lg">No orders found in your history.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {displayOrders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                            >
                                {/* Card Header: Basic Order Info */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-slate-50">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                            Order Reference
                                        </p>
                                        <p className="font-bold text-slate-900 text-lg">{order.id}</p>
                                        <p className="text-xs font-medium text-slate-500 mt-1">{order.date}</p>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">

                                        {/* Status Management Section */}
                                        <div className="flex flex-col">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 hidden md:block">Current Status</p>

                                            {user?.role === 'admin' ? (
                                                /* Admin View: Status Control Dropdown */
                                                <select
                                                    value={order.status || 'Processing'}
                                                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                    className={`font-bold text-sm outline-none px-4 py-2 rounded-xl appearance-none cursor-pointer border ${getStatusStyle(order.status || 'Processing')} transition-all`}
                                                >
                                                    <option value="Processing">Processing</option>
                                                    <option value="Shipped">Shipped</option>
                                                    <option value="Delivered">Delivered</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                            ) : (
                                                /* User View: Static Status Badge */
                                                <span className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border ${getStatusStyle(order.status || 'Processing')}`}>
                                                    {getStatusIcon(order.status)} {order.status || 'Processing'}
                                                </span>
                                            )}
                                        </div>

                                        <div className="text-left md:text-right">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Paid</p>
                                            <p className="text-2xl font-black text-blue-600">${Number(order.total).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Item List: Summary of products in the order */}
                                <div className="space-y-3">
                                    {order.items?.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-xl p-1 flex-shrink-0">
                                                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm text-slate-800">{item.title}</p>
                                                    <p className="text-[10px] font-black text-slate-400 uppercase">Quantity: {item.qty}</p>
                                                </div>
                                            </div>
                                            <p className="font-bold text-slate-900">${(item.price * item.qty).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}