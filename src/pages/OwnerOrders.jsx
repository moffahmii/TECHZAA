import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Package, Clock, CheckCircle, Truck } from 'lucide-react';

/**
 * Orders Component: Displays a list of orders.
 * Filters orders based on user role (Admin sees all, Users see only their own).
 */
export default function Orders() {
    const { orders, user, updateOrderStatus } = useContext(AppContext);

    /**
     * Filter orders based on user permissions.
     * Admin sees the full list, while standard users see their specific history.
     */
    const displayOrders = user?.role === 'admin'
        ? orders
        : orders.filter(o => o.userName === user?.name || o.userId === user?.email);

    /**
     * Helper to determine badge color based on order status.
     */
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Shipped': return 'bg-blue-50 text-blue-600';
            case 'Delivered': return 'bg-emerald-50 text-emerald-600';
            case 'Cancelled': return 'bg-red-50 text-red-600';
            default: return 'bg-orange-50 text-orange-600'; // Default: Processing
        }
    };

    /**
     * Helper to determine which icon to show for order status.
     */
    const getStatusIcon = (status) => {
        switch (status) {
            case 'Shipped': return <Truck size={14} />;
            case 'Delivered': return <CheckCircle size={14} />;
            default: return <Clock size={14} />;
        }
    };

    // Protection gate: Only logged-in users can view this page.
    if (!user) return (
        <div className="min-h-[70vh] flex items-center justify-center">
            <h2 className="text-xl font-bold text-slate-400">Please login to view orders.</h2>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-left">
            <div className="max-w-5xl mx-auto space-y-8">

                {/* Page Title */}
                <h1 className="text-4xl font-black text-slate-900 flex items-center gap-4">
                    <Package className="text-blue-600" size={36} />
                    {user?.role === 'admin' ? 'Manage All Orders' : 'My Orders'}
                </h1>

                <div className="space-y-6">
                    {displayOrders.length > 0 ? displayOrders.map(order => (
                        <div key={order.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm transition-all hover:shadow-md">

                            {/* Order Summary Header */}
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-slate-50">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
                                    <p className="font-bold text-slate-900">{order.id}</p>
                                    <p className="text-xs font-medium text-slate-500 mt-1">{order.date}</p>
                                </div>

                                <div className="flex items-center gap-4">
                                    {/* Admin View: Interactive Status Control | User View: Static Badge */}
                                    {user?.role === 'admin' ? (
                                        <select
                                            value={order.status || 'Processing'}
                                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                            className={`font-bold text-sm outline-none px-4 py-2 rounded-xl appearance-none cursor-pointer border-2 border-transparent focus:border-slate-200 ${getStatusStyle(order.status || 'Processing')}`}
                                        >
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    ) : (
                                        <span className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold capitalize ${getStatusStyle(order.status || 'Processing')}`}>
                                            {getStatusIcon(order.status)} {order.status || 'Processing'}
                                        </span>
                                    )}

                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Paid</p>
                                        <p className="text-2xl font-black text-blue-600">${order.total?.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            {/* List of Ordered Products */}
                            <div className="space-y-3">
                                {order.items?.map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
                                        <div className="flex items-center gap-4">
                                            <img src={item.thumbnail} alt={item.title} className="w-10 h-10 object-contain mix-blend-multiply" />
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
                    )) : (
                        /* Empty State Display */
                        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2rem] py-20 text-center">
                            <Package size={48} className="mx-auto mb-4 text-slate-300" />
                            <p className="text-slate-400 font-bold text-lg">No orders found.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}