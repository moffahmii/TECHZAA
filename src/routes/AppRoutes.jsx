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
import Profile from "../pages/Profile"; // ✅ تمت إضافة استيراد صفحة البروفايل هنا

import ProtectedRoute from "./protectedRoutes";
import AdminRoute from "./AdminRoute";
import OwnerDashboard from "../pages/OwnerDashboard";
import InventoryPage from "../pages/Inventoty"; // راجع اسم الملف الفعلي عندك (Inventoty ولا Inventory)

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<PublicLayout />}>

                {/* 🌐 Public Routes (متاحة للجميع) */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/smartphones" element={<Smartphones />} />
                <Route path="/laptops" element={<Laptops />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/compare" element={<Compare />} />

                {/* 🔑 Auth Routes (تسجيل الدخول) */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* 🔐 Protected Routes (لازم يوزر مسجل أو أدمن) */}
                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />
                
                {/* مسار البروفايل الجديد */}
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

                {/* 👑 Admin Only Routes (للمديرين فقط) */}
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