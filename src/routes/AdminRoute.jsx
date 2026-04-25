import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

/**
 * AdminRoute Component: A wrapper for protected dashboard routes.
 * It ensures that only authenticated users with the 'admin' role can access specific views.
 */
export default function AdminRoute({ children }) {
    // Access global user state from AppContext
    const { user, loading } = useContext(AppContext);

    /**
     * Handle Loading State: Prevents premature redirection while the application 
     * is still retrieving user data from LocalStorage.
     */
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    /**
     * Authorization Guard: 
     * If no user exists or the user does not have an 'admin' role, 
     * redirect them to the home page immediately.
     */
    if (!user || user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    /**
     * Access Granted: Render the requested administrative component.
     */
    return children;
}