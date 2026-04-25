import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    Phone,
    MapPin,
    Zap
} from "lucide-react";

/**
 * Footer Component: Contains brand info, navigation links, 
 * contact details, newsletter, and legal modals.
 */
export default function Footer() {
    // State to manage visibility of Privacy and Terms modals
    const [modal, setModal] = useState(null);

    return (
        <>
            <footer className="bg-white border-t border-slate-100 pt-14 pb-8">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Main Footer Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

                        {/* Column 1: Brand & Social Media */}
                        <div className="space-y-4 text-left">
                            <Link to="/" className="flex items-center gap-2">
                                <div className="bg-blue-600 p-2 rounded-xl">
                                    <span className="text-white font-black">T</span>
                                </div>
                                <span className="text-xl font-black">
                                    Tech<span className="text-blue-600">za</span>
                                </span>
                            </Link>

                            <p className="text-slate-500 text-sm">
                                Premium electronics marketplace for laptops & smartphones with trusted quality and fast delivery.
                            </p>

                            <div className="flex gap-3">
                                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                                    <a key={i} href="#" className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:bg-blue-600 hover:text-white transition-colors">
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Navigation Links */}
                        <div>
                            <h4 className="text-xs font-black tracking-widest mb-5 uppercase">Shop</h4>
                            <ul className="space-y-3 text-sm text-slate-500">
                                <li><Link to="/smartphones" className="hover:text-blue-600 transition-colors">Smartphones</Link></li>
                                <li><Link to="/laptops" className="hover:text-blue-600 transition-colors">Laptops</Link></li>
                                <li><Link to="/compare" className="hover:text-blue-600 transition-colors">Compare Devices</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Contact Information */}
                        <div className="space-y-3 text-sm text-slate-500">
                            <h4 className="text-xs font-black tracking-widest mb-5 uppercase">Contact</h4>
                            <div className="flex gap-2"><MapPin size={16} className="text-blue-600" /> Cairo, Egypt</div>
                            <div className="flex gap-2"><Phone size={16} className="text-blue-600" /> +20 123 456 789</div>
                            <div className="flex gap-2"><Mail size={16} className="text-blue-600" /> support@techza.com</div>
                        </div>

                        {/* Column 4: Newsletter Subscription */}
                        <div>
                            <h4 className="text-xs font-black tracking-widest mb-5 uppercase">Newsletter</h4>
                            <div className="flex bg-slate-50 rounded-xl overflow-hidden border border-transparent focus-within:border-blue-600 transition-all">
                                <input
                                    type="email"
                                    className="w-full px-3 py-2 text-sm outline-none bg-transparent"
                                    placeholder="Your email"
                                />
                                <button className="bg-blue-600 px-3 text-white hover:bg-blue-700 transition-colors">
                                    <Zap size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Footer Bottom Bar */}
                    <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
                        <p>© 2026 Techza. All rights reserved.</p>

                        <div className="flex gap-6">
                            <button onClick={() => setModal("privacy")} className="hover:text-slate-900 font-bold transition-colors">
                                Privacy Policy
                            </button>
                            <button onClick={() => setModal("terms")} className="hover:text-slate-900 font-bold transition-colors">
                                Terms of Service
                            </button>
                        </div>

                        {/* Payment Methods */}
                        <div className="flex gap-2 items-center">
                            <img className="h-3 opacity-70" src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
                            <img className="h-4 opacity-70" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
                            <img className="h-3 opacity-70" src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
                        </div>
                    </div>
                </div>
            </footer>

            {/* Legal Information Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white max-w-2xl w-full rounded-2xl p-8 max-h-[80vh] overflow-y-auto shadow-2xl">
                        <h2 className="text-2xl font-black mb-6">
                            {modal === "privacy" ? "Privacy Policy" : "Terms of Service"}
                        </h2>

                        <div className="text-sm text-slate-600 space-y-4 leading-relaxed">
                            {modal === "privacy" ? (
                                <>
                                    <p>We value your privacy and are committed to protecting your personal data.</p>
                                    <p>We collect your name, email, and shipping address solely to process purchases and provide support.</p>
                                    <p>Your data is securely stored and never shared with third-party advertisers.</p>
                                </>
                            ) : (
                                <>
                                    <p>By accessing Techza, you agree to use our platform responsibly and legally.</p>
                                    <p>Orders are processed upon payment confirmation. We reserve the right to cancel suspicious transactions.</p>
                                    <p>Users are responsible for providing accurate shipping and contact information.</p>
                                </>
                            )}
                        </div>

                        <button
                            onClick={() => setModal(null)}
                            className="mt-8 w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}