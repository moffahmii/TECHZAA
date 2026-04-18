import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import toast from "react-hot-toast";

export default function Login() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const { login } = useContext(AppContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const res = login(email, pass);

        if (!res.success) {
            toast.error(res.message);
            return;
        }

        toast.success("Welcome back 👋");

        setTimeout(() => {
            if (res.role === "owner") navigate("/dashboard");
            else navigate("/");
        }, 800);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#01012c] px-6">

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md">

                <h2 className="text-4xl font-black mb-2">Welcome Back</h2>
                <p className="text-slate-500 mb-8">
                    Login to your account
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="relative">
                        <Mail className="absolute left-4 top-4 text-slate-400" />
                        <input
                            type="email"
                            placeholder="Email"
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 py-4 pl-12 rounded-2xl"
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-4 top-4 text-slate-400" />
                        <input
                            type="password"
                            placeholder="Password"
                            onChange={(e) => setPass(e.target.value)}
                            className="w-full bg-slate-50 py-4 pl-12 rounded-2xl"
                        />
                    </div>

                    <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900">
                        Sign In <LogIn />
                    </button>

                </form>
            </div>
        </div>
    );
}