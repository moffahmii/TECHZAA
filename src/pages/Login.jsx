import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const { login } = useContext(AppContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = login(email, pass);
        if (res.role === 'owner') navigate('/dashboard');
        else navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 w-full max-w-md animate-in fade-in zoom-in duration-500">
                <h2 className="text-4xl font-black text-slate-900 mb-2">Welcome Back.</h2>
                <p className="text-slate-500 mb-10 font-medium">Enter your details to access Techza.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative">
                        <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input type="email" required placeholder="Email Address" onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all" />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input type="password" required placeholder="Password" onChange={(e) => setPass(e.target.value)}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all" />
                    </div>
                    <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-slate-900 transition-all shadow-xl shadow-blue-200">
                        Sign In <LogIn size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
}