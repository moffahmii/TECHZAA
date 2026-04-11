import React, { useEffect, useState } from "react";

export default function Orders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("orders")) || [];
        setOrders(data);
    }, []);

    const user = JSON.parse(localStorage.getItem("user"));

    const userOrders = orders.filter(
        (o) => o.userId === user?.email
    );

    return (
        <div className="min-h-screen bg-slate-50 pt-20 px-6">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-4xl font-black mb-10">
                    My Orders
                </h1>

                {userOrders.length === 0 ? (
                    <p className="text-slate-500">No orders yet</p>
                ) : (
                    <div className="space-y-6">
                        {userOrders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white p-6 rounded-2xl shadow"
                            >
                                <div className="flex justify-between mb-4">
                                    <p className="font-bold">
                                        Order #{order.id}
                                    </p>
                                    <span className="text-blue-600 font-bold">
                                        {order.status}
                                    </span>
                                </div>

                                <p className="text-slate-500 mb-3">
                                    Total: ${order.total}
                                </p>

                                <div className="space-y-2">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex justify-between text-sm"
                                        >
                                            <span>{item.title}</span>
                                            <span>x{item.qty}</span>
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