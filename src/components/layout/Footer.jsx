import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight, Zap } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* --- Main Footer Grid --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    
                    {/* Column 1: Brand Info */}
                    <div className="space-y-6 text-left">
                        <Link to="/" className="group flex items-center gap-2">
                            <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                                <span className="text-white font-black text-xl italic">T</span>
                            </div>
                            <span className="text-2xl font-black tracking-tight text-gray-900">
                                Tech<span className="text-blue-600">za</span>
                            </span>
                        </Link>
                        <p className="text-slate-500 leading-relaxed text-sm">
                            Your ultimate destination for the latest premium smartphones and high-performance laptops. Innovation delivered to your doorstep.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                                <a key={index} href="#" className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="text-left">
                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em] mb-8">Shop Categories</h4>
                        <ul className="space-y-4">
                            {['Smartphones', 'Laptops', 'Compare Tool', 'Special Offers'].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-slate-500 hover:text-blue-600 font-bold text-sm transition-colors flex items-center gap-2 group">
                                        <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="text-left">
                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em] mb-8">Get in Touch</h4>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4 text-sm text-slate-500 font-medium">
                                <MapPin size={20} className="text-blue-600 shrink-0" />
                                <span>123 Tech Avenue, New Cairo,<br /> Egypt</span>
                            </li>
                            <li className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                                <Phone size={20} className="text-blue-600 shrink-0" />
                                <span>+20 123 456 7890</span>
                            </li>
                            <li className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                                <Mail size={20} className="text-blue-600 shrink-0" />
                                <span>support@techza.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="text-left">
                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em] mb-8">Newsletter</h4>
                        <p className="text-sm text-slate-500 mb-6">Subscribe to get notified about sales and new tech arrivals.</p>
                        <div className="relative group">
                            <input 
                                type="email" 
                                placeholder="Your Email" 
                                className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-6 pr-12 text-sm focus:ring-2 focus:ring-blue-600 transition-all outline-none font-medium"
                            />
                            <button className="absolute right-2 top-2 bg-blue-600 text-white p-2 rounded-xl hover:bg-slate-900 transition-all">
                                <Zap size={18} />
                            </button>
                        </div>
                    </div>

                </div>

                {/* --- Footer Bottom Bar --- */}
                <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                        © 2026 Techza Inc. Built with Passion by <span className="text-slate-900">Mohamed Fahmy</span>
                    </p>
                    
                    <div className="flex items-center gap-8">
                        <Link to="/privacy" className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">Terms of Service</Link>
                    </div>

                    {/* Payment Icons */}
                    <div className="flex gap-3 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5" />
                    </div>
                </div>

            </div>
        </footer>
    );
}