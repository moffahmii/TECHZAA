// src/context/AppContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { smartphones as initialPhones } from '../assets/smartphones';
import { laptops as initialLaptops } from '../assets/laptops';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // --- 1. States ---
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('loggedUser')) || null);
    const [products, setProducts] = useState(JSON.parse(localStorage.getItem('products')) || [...initialPhones, ...initialLaptops]);
    const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem('cart')) || []);
    const [registeredUsers, setRegisteredUsers] = useState(JSON.parse(localStorage.getItem('techza_users')) || []);

    // الحالة الجديدة للأوردرات (الطلبات)
    const [orders, setOrders] = useState(JSON.parse(localStorage.getItem('techza_orders')) || []);

    // --- 2. Side Effects ---
    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('techza_users', JSON.stringify(registeredUsers));
    }, [registeredUsers]);

    useEffect(() => {
        localStorage.setItem('techza_orders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // --- 3. Auth Functions ---
    const register = (newUser) => {
        if (newUser.email === "admin@techza.com" || registeredUsers.find(u => u.email === newUser.email)) {
            return { success: false, message: "Email already registered!" };
        }
        const userWithRole = { ...newUser, role: 'client', id: Date.now() };
        setRegisteredUsers([...registeredUsers, userWithRole]);
        return { success: true };
    };

    const login = (email, password) => {
        if (email === "admin@techza.com" && password === "admin123") {
            const admin = { email, role: 'owner', name: 'Mohamed Admin' };
            setUser(admin);
            localStorage.setItem('loggedUser', JSON.stringify(admin));
            return { success: true, role: 'owner' };
        }
        const foundUser = registeredUsers.find(u => u.email === email && u.password === password);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem('loggedUser', JSON.stringify(foundUser));
            return { success: true, role: 'client' };
        }
        return { success: false, message: "Invalid credentials" };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('loggedUser');
    };

    // --- 4. CRUD Functions ---
    const addProduct = (newProd) => setProducts([...products, { ...newProd, id: Date.now() }]);
    const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));
    const updateProduct = (updatedP) => setProducts(products.map(p => p.id === updatedP.id ? updatedP : p));

    // --- 5. Order Management (New) ---
    const completeOrder = () => {
        if (cartItems.length === 0) return { success: false };

        const newOrder = {
            id: `ORD-${Date.now()}`,
            userName: user?.name || "Guest",
            items: cartItems,
            total: cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0),
            date: new Date().toLocaleDateString(),
            timestamp: Date.now()
        };

        setOrders([newOrder, ...orders]); // إضافة الأوردر الجديد في الأول
        setCartItems([]); // تصفير السلة
        return { success: true };
    };

    // --- 6. Analytics Logic (Calculated on the fly) ---
    const getAnalytics = () => {
        const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

        // حساب المنتج الأكثر مبيعاً
        const salesCount = {};
        orders.forEach(order => {
            order.items.forEach(item => {
                salesCount[item.title] = (salesCount[item.title] || 0) + item.qty;
            });
        });

        const bestSeller = Object.entries(salesCount).sort((a, b) => b[1] - a[1])[0] || ["N/A", 0];

        return {
            totalRevenue,
            totalOrders: orders.length,
            bestSellerName: bestSeller[0],
            bestSellerQty: bestSeller[1]
        };
    };

    return (
        <AppContext.Provider value={{
            user, login, logout, register,
            products, addProduct, deleteProduct, updateProduct,
            cartItems, setCartItems, // أضفنا setCartItems عشان نتحكم في السلة
            orders, completeOrder, getAnalytics
        }}>
            {children}
        </AppContext.Provider>
    );
};