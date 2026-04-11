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
import ProtectedRoute from "./protectedRoutes";
import OwnerDashboard from "../pages/OwnerDashboard";
import AdminRoute from "./AdminRoute";
import Orders from "../pages/Orders";



export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<PublicLayout />}>

                {/* public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/smartphones" element={<Smartphones />} />
                <Route path="/laptops" element={<Laptops />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/dashboard" element={<OwnerDashboard />} />


                {/* 🔐 protected */}
                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                {/* 👑 admin only */}
                <Route
                    path="/dashboard"
                    element={
                        <AdminRoute>
                            <OwnerDashboard />
                        </AdminRoute>
                    }
                />

                {/* auth */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

            </Route>
        </Routes>
    );
}