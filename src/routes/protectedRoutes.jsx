import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function ProtectedRoute({ children }) {
    const { user, loading } = useContext(AppContext);

    // 1. لو الـ Context لسه بيقرأ من الـ LocalStorage، اظهر علامة تحميل
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    // 2. لو خلص تحميل ومالقاش يوزر، يطرده للـ Login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 3. لو فيه يوزر، يفتح الصفحة بسلام
    return children;
}