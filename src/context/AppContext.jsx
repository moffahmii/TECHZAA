import { createContext, useEffect, useState } from "react";
import { laptops } from "../assets/laptops";
import { smartphones } from "../assets/smartphones";

const initialProducts = [...laptops, ...smartphones];
export const AppContext = createContext();

/**
 * AppProvider: The central state management for the application.
 * Handles authentication, cart operations, orders, and data persistence.
 */
export function AppProvider({ children }) {
    const [user, setUser] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    /**
     * Initialization: Loads data from localStorage on app start.
     * Synchronizes products, user session, cart, and order history.
     */
    useEffect(() => {
        const loadInitialData = () => {
            const savedUser = JSON.parse(localStorage.getItem("user"));
            const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
            const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
            const savedProducts = JSON.parse(localStorage.getItem("products"));

            if (savedUser) setUser(savedUser);
            setCartItems(savedCart);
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

    /**
     * Adds a product to the cart or increments quantity if it exists.
     * Persists the updated cart to localStorage.
     */
    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === product.id);
            let updatedCart;

            if (existingItem) {
                updatedCart = prevItems.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            } else {
                updatedCart = [...prevItems, { ...product, qty: 1 }];
            }

            localStorage.setItem("cart", JSON.stringify(updatedCart));
            return updatedCart;
        });
    };

    /**
     * Removes an item entirely from the shopping cart.
     */
    const removeFromCart = (id) => {
        const updatedCart = cartItems.filter((item) => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    /**
     * Authentication logic for both Admin and standard Users.
     */
    const login = (email, password) => {
        // Handle Admin Hardcoded Credentials
        if (email === "admin@shop.com" && password === "admin123") {
            const adminUser = { name: "Administrator", email: "admin@shop.com", role: "admin" };
            setUser(adminUser);
            localStorage.setItem("user", JSON.stringify(adminUser));
            return { success: true };
        }

        // Handle Regular Users from localStorage
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const found = users.find(u => u.email === email && u.password === password);

        if (!found) return { success: false, message: "Invalid credentials" };

        setUser(found);
        localStorage.setItem("user", JSON.stringify(found));
        return { success: true };
    };

    /**
     * Clears user session and removes data from storage.
     */
    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    };

    /**
     * Processes the checkout by calculating totals, creating an order,
     * and clearing the shopping cart.
     */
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

        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));

        // Clear cart after successful order
        setCartItems([]);
        localStorage.removeItem("cart");
        return true;
    };

    /**
     * Provides basic business analytics for the Admin dashboard.
     */
    const getAnalytics = () => {
        const allUsers = JSON.parse(localStorage.getItem("users")) || [];
        return {
            totalRevenue: orders.reduce((sum, o) => sum + (o.total || 0), 0),
            totalOrders: orders.length,
            totalUsers: allUsers.length
        };
    };

    return (
        <AppContext.Provider value={{
            user,
            loading,
            login,
            logout,
            cartItems,
            products,
            orders,
            addToCart,
            removeFromCart,
            checkout,
            getAnalytics
        }}>
            {children}
        </AppContext.Provider>
    );
}