import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { register } = useContext(AppContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const res = register(formData);
    if (res.success) {
      alert("Account created successfully! Please login.");
      navigate('/login');
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 w-full max-w-md animate-in slide-in-from-bottom-5 duration-500">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-slate-900 mb-2">Create Account.</h2>
          <p className="text-slate-500">Join Techza and start shopping.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="relative group">
            <User className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input type="text" required placeholder="Full Name"
              className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          </div>
          <div className="relative group">
            <Mail className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input type="email" required placeholder="Email Address"
              className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input type="password" required placeholder="Password"
              className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
          </div>

          <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl active:scale-95">
            Create Account <ArrowRight size={20} />
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500 font-medium text-sm">
          Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}