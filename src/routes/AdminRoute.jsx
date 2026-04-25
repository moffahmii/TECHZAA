import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext"; // تأكد من المسار الصح للكونتكست

export default function AdminRoute({ children }) {
    // 1. اقرأ اليوزر من الكونتكست مش من اللوكال ستوريدج
    const { user } = useContext(AppContext);

    // 2. حالة التحميل: لو الـ App لسه بيقوم (Initial Load) واليوزر لسه null
    // بنستنى أجزاء من الثانية لحد ما الـ useEffect اللي في AppContext يخلص
    if (user === undefined) {
        return null; // أو حط Spinner/Loading
    }

    // 3. الحماية: لو مفيش يوزر أو اليوزر مش أدمن، يطرده للهوم
    if (!user || user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    // 4. لو كله تمام، افتح الصفحة
    return children;
}