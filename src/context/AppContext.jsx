import { createContext, useEffect, useState } from "react";
import { laptops } from "../assets/laptops";
import { smartphones } from "../assets/smartphones";

const initialProducts = [...laptops, ...smartphones];
export const AppContext = createContext();

export function AppProvider({ children }) {
    const [user, setUser] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadInitialData = () => {
            const savedUser = JSON.parse(localStorage.getItem("user"));
            const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
            const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
            const savedProducts = JSON.parse(localStorage.getItem("products"));

            if (savedUser) setUser(savedUser);
            setCartItems(savedCart); // تحميل السلة من التخزين
            setOrders(savedOrders);

            if (savedProducts && savedProducts.length > 0) {
                setProducts(savedProducts);
            } else {
                setProducts(initialProducts);
                localStorage.setItem("products", JSON.stringify(initialProducts));
            }
            setLoading(false);
        };
        loadInitialData();
    }, []);

    // =====================
    // منطق السلة (Cart Logic) - ده اللي كان ناقص
    // =====================
    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === product.id);
            let updatedCart;

            if (existingItem) {
                // لو المنتج موجود، زود الكمية
                updatedCart = prevItems.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            } else {
                // لو جديد، ضيفه وحط الكمية 1
                updatedCart = [...prevItems, { ...product, qty: 1 }];
            }

            localStorage.setItem("cart", JSON.stringify(updatedCart));
            return updatedCart;
        });
    };

    const removeFromCart = (id) => {
        const updatedCart = cartItems.filter((item) => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    // =====================
    // باقي الدوال الأساسية
    // =====================
    const login = (email, password) => {
        if (email === "admin@shop.com" && password === "admin123") {
            const adminUser = { name: "Administrator", email: "admin@shop.com", role: "admin" };
            setUser(adminUser);
            localStorage.setItem("user", JSON.stringify(adminUser));
            return { success: true };
        }
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const found = users.find(u => u.email === email && u.password === password);
        if (!found) return { success: false, message: "Invalid credentials" };
        setUser(found);
        localStorage.setItem("user", JSON.stringify(found));
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    };

    const checkout = (paymentMethod = "Cash on Delivery") => {
        if (cartItems.length === 0) return;
        const totalAmount = cartItems.reduce((sum, item) => {
            const price = item.discountPercentage > 0 
                ? item.price - (item.price * (item.discountPercentage / 100)) 
                : item.price;
            return sum + (price * item.qty);
        }, 0);

        const newOrder = {
            id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
            userId: user?.email,
            userName: user?.name,
            items: [...cartItems],
            total: totalAmount,
            paymentMethod,
            date: new Date().toLocaleDateString(),
            timestamp: Date.now(),
            status: "Processing"
        };

        setOrders([newOrder, ...orders]);
        localStorage.setItem("orders", JSON.stringify([newOrder, ...orders]));
        
        // تفريغ السلة بعد الأوردر
        setCartItems([]);
        localStorage.removeItem("cart");
        return true;
    };

    const getAnalytics = (timeframe = 'all') => {
        const allUsers = JSON.parse(localStorage.getItem("users")) || [];
        return { 
            totalRevenue: orders.reduce((sum, o) => sum + (o.total || 0), 0), 
            totalOrders: orders.length, 
            totalUsers: allUsers.length 
        };
    };

    return (
        <AppContext.Provider value={{
            user, loading, login, logout, 
            cartItems, products, orders, 
            addToCart, removeFromCart, checkout, getAnalytics // تأكد إن addToCart موجودة هنا
        }}>
            {children}
        </AppContext.Provider>
    );
}