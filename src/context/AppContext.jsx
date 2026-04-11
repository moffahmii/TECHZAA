import { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
    const [user, setUser] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);

    // =====================
    // 1. التحميل الأولي للبيانات
    // =====================
    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem("user"));
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
        const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

        if (savedUser) setUser(savedUser);
        setCartItems(savedCart);
        setOrders(savedOrders);
        setProducts(savedProducts);
    }, []);

    // =====================
    // 2. نظام المصادقة (Auth)
    // =====================
    const login = (email, password) => {
        // حساب الأدمن الثابت
        if (email === "admin@shop.com" && password === "admin123") {
            const adminUser = {
                name: "Administrator",
                email: "admin@shop.com",
                role: "admin",
            };
            saveUserSession(adminUser);
            return { success: true, user: adminUser };
        }

        // البحث في المستخدمين العاديين
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const found = users.find(u => u.email === email && u.password === password);

        if (!found) return { success: false, message: "Invalid credentials" };

        const sessionUser = {
            name: found.name,
            email: found.email,
            role: found.role || "user",
        };

        saveUserSession(sessionUser);
        return { success: true, user: sessionUser };
    };

    const saveUserSession = (userData) => {
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    };

    // =====================
    // 3. منطق السلة (Cart)
    // =====================
    const syncCart = (updatedCart) => {
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const addToCart = (product) => {
        const existing = cartItems.find(item => item.id === product.id);
        let updated;
        if (existing) {
            updated = cartItems.map(item =>
                item.id === product.id ? { ...item, qty: item.qty + 1 } : item
            );
        } else {
            updated = [...cartItems, { ...product, qty: 1 }];
        }
        syncCart(updated);
    };

    const removeFromCart = (id) => {
        syncCart(cartItems.filter(item => item.id !== id));
    };

    const updateQty = (id, qty) => {
        syncCart(cartItems.map(item =>
            item.id === id ? { ...item, qty: Math.max(1, qty) } : item
        ));
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem("cart");
    };

    // =====================
    // 4. إدارة المنتجات والأوامر (Dashboard)
    // =====================
    const addProduct = (newP) => {
        const productWithId = { ...newP, id: Date.now() };
        const updated = [productWithId, ...products];
        setProducts(updated);
        localStorage.setItem("products", JSON.stringify(updated));
    };

    const deleteProduct = (id) => {
        const updated = products.filter(p => p.id !== id);
        setProducts(updated);
        localStorage.setItem("products", JSON.stringify(updated));
    };

    const getAnalytics = () => {
        const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
        const totalOrders = orders.length;

        // حساب الأكثر مبيعاً
        const salesMap = {};
        orders.forEach(order => {
            order.items?.forEach(item => {
                salesMap[item.title] = (salesMap[item.title] || 0) + item.qty;
            });
        });

        let bestSellerName = "N/A";
        let bestSellerQty = 0;

        Object.entries(salesMap).forEach(([name, qty]) => {
            if (qty > bestSellerQty) {
                bestSellerQty = qty;
                bestSellerName = name;
            }
        });

        return { totalRevenue, totalOrders, bestSellerName, bestSellerQty };
    };

    return (
        <AppContext.Provider
            value={{
                user, login, logout,
                cartItems, addToCart, removeFromCart, updateQty, clearCart,
                products, addProduct, deleteProduct,
                orders, getAnalytics
            }}
        >
            {children}
        </AppContext.Provider>
    );
}