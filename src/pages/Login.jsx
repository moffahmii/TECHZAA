import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import toast from "react-hot-toast";

/**
 * Login Component: Handles user authentication, input validation, 
 * and conditional redirection based on user roles (Admin vs. User).
 */
export default function Login() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const { login } = useContext(AppContext);
    const navigate = useNavigate();

    /**
     * Processes form submission and handles authentication logic
     */
    const handleSubmit = (e) => {
        e.preventDefault();

        // Call authentication service from Context
        const res = login(email, pass);

        // Handle failed login attempts
        if (!res.success) {
            toast.error(res.message || "Invalid credentials");
            return;
        }

        // Handle successful login
        toast.success("Welcome back 👋");

        // Redirect based on role after a short delay for better UX
        setTimeout(() => {
            if (res.role === "admin") {
                navigate("/dashboard");
            } else {
                navigate("/");
            }
        }, 800);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#01012c] px-6">

            {/* Login Card Container */}
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md animate-in fade-in zoom-in-95 duration-300">

                <div className="text-center md:text-left">
                    <h2 className="text-4xl font-black text-slate-900 mb-2">Welcome Back</h2>
                    <p className="text-slate-500 mb-8 font-medium">
                        Access your Techza account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Email Input Field */}
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                        <input
                            type="email"
                            required
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 py-4 pl-12 pr-4 rounded-2xl outline-none border border-transparent focus:border-blue-600 focus:bg-white transition-all text-sm font-medium"
                        />
                    </div>

                    {/* Password Input Field */}
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            className="w-full bg-slate-50 py-4 pl-12 pr-4 rounded-2xl outline-none border border-transparent focus:border-blue-600 focus:bg-white transition-all text-sm font-medium"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 active:scale-[0.98] transition-all shadow-lg shadow-blue-600/20"
                    >
                        Sign In <LogIn size={20} />
                    </button>

                </form>

                {/* Optional: Registration Link */}
                <p className="text-center mt-8 text-sm text-slate-500">
                    Don't have an account?{" "}
                    <button className="text-blue-600 font-bold hover:underline">Create one</button>
                </p>
            </div>
        </div>
    );
}