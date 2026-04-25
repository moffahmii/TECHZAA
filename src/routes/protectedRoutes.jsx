import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

/**
 * ProtectedRoute Component: A higher-order component (HOC) wrapper 
 * that restricts access to authenticated users only.
 */
export default function ProtectedRoute({ children }) {
    // Retrieve authentication and loading states from global context
    const { user, loading } = useContext(AppContext);

    /**
     * Handle Loading State: 
     * Displays a spinner while the app retrieves user session from LocalStorage.
     * Prevents flickering and incorrect redirection during initial boot.
     */
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    /**
     * Authentication Guard: 
     * If loading is complete and no user session exists, 
     * redirect to the login page with the 'replace' prop to clear history.
     */
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    /**
     * Access Granted: Render the protected children components.
     */
    return children;
}