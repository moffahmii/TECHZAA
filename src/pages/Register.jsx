import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { register } = useContext(AppContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(u => u.email === formData.email);

    if (exists) {
      alert("Email already exists");
      return;
    }

    users.push({
      ...formData,
      role: "user"
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">

      <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-black">Create Account</h2>
          <p className="text-slate-500">Join us and start shopping</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">

          <Input icon={<User />} placeholder="Full Name"
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <Input icon={<Mail />} placeholder="Email"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <Input icon={<Lock />} type="password" placeholder="Password"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all">
            Create Account <ArrowRight />
          </button>

        </form>

        <p className="text-center mt-6 text-sm">
          Already have account?{" "}
          <Link className="text-blue-600 font-bold" to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

// reusable input
function Input({ icon, ...props }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-4 text-slate-400">
        {icon}
      </div>
      <input
        {...props}
        className="w-full bg-slate-50 py-4 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
}