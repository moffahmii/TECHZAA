import { Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Compare from "../pages/Compare";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Smartphones from "../pages/smartphone";
import Laptops from "../pages/Laptops";
import Orders from "../pages/Orders";
import Profile from "../pages/Profile";

import ProtectedRoute from "./protectedRoutes";
import AdminRoute from "./AdminRoute";
import OwnerDashboard from "../pages/OwnerDashboard";
import InventoryPage from "../pages/Inventoty";

/**
 * AppRoutes Component: Defines the application's routing structure.
 * Organized into Public, Authenticated (Protected), and Administrative routes.
 */
export default function AppRoutes() {
    return (
        <Routes>
            {/* Main Layout wrapper for public-facing pages */}
            <Route element={<PublicLayout />}>

                {/* 🌐 Public Routes: Accessible to all visitors */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/smartphones" element={<Smartphones />} />
                <Route path="/laptops" element={<Laptops />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/compare" element={<Compare />} />

                {/* 🔑 Authentication Routes: Login and Registration */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* 🔐 Protected Routes: Require an active user session */}
                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <ProtectedRoute>
                            <Orders />
                        </ProtectedRoute>
                    }
                />

                {/* 👑 Admin Routes: Restricted to users with administrative privileges */}
                <Route
                    path="/dashboard"
                    element={
                        <AdminRoute>
                            <OwnerDashboard />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/dashboard/inventory"
                    element={
                        <AdminRoute>
                            <InventoryPage />
                        </AdminRoute>
                    }
                />

            </Route>
        </Routes>
    );
}