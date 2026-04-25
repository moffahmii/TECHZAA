import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";

/**
 * Register Component: Handles new user account creation.
 * Checks for existing emails and persists new users to LocalStorage.
 */
export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  /**
   * Processes registration:
   * 1. Validates if the email is already taken.
   * 2. Saves the new user with a default 'user' role.
   */
  const handleRegister = (e) => {
    e.preventDefault();

    // Fetch existing users or initialize empty array
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Duplicate email check
    const exists = users.find(u => u.email === formData.email);

    if (exists) {
      toast.error("This email is already registered!");
      return;
    }

    // Add new user to the list
    users.push({
      ...formData,
      role: "user"
    });

    localStorage.setItem("users", JSON.stringify(users));

    toast.success("Account created successfully! Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#01012c] px-6 py-12">
      
      {/* Registration Card */}
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md animate-in fade-in zoom-in-95 duration-300">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-slate-900 mb-2">Create Account</h2>
          <p className="text-slate-500 font-medium">Join us and start shopping today</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">

          {/* User Information Inputs */}
          <Input 
            icon={<User size={20} />} 
            placeholder="Full Name"
            required
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <Input 
            icon={<Mail size={20} />} 
            type="email"
            placeholder="Email Address"
            required
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <Input 
            icon={<Lock size={20} />} 
            type="password" 
            placeholder="Password"
            required
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all active:scale-[0.98] shadow-lg shadow-blue-600/10"
          >
            Create Account 
          </button>

        </form>

        {/* Navigation to Login */}
        <p className="text-center mt-8 text-sm text-slate-500">
          Already have an account?{" "}
          <Link className="text-blue-600 font-bold hover:underline" to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

/**
 * Reusable Input Component: A styled input wrapper with an icon.
 */
function Input({ icon, ...props }) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
        {icon}
      </div>
      <input
        {...props}
        className="w-full bg-slate-50 py-4 pl-12 pr-4 rounded-2xl outline-none border border-transparent focus:border-blue-600 focus:bg-white transition-all text-sm font-medium"
      />
    </div>
  );
}