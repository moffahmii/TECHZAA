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

export default function Footer() {
    const [modal, setModal] = useState(null);

    return (
        <>
            <footer className="bg-white border-t border-slate-100 pt-14 pb-8">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

                        {/* Brand */}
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
                                    <a key={i} className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:bg-blue-600 hover:text-white">
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Links */}
                        <div>
                            <h4 className="text-xs font-black tracking-widest mb-5">Shop</h4>
                            <ul className="space-y-3 text-sm text-slate-500">
                                <li><Link to="/smartphones">Smartphones</Link></li>
                                <li><Link to="/laptops">Laptops</Link></li>
                                <li><Link to="/compare">Compare Devices</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="space-y-3 text-sm text-slate-500">
                            <h4 className="text-xs font-black tracking-widest mb-5">Contact</h4>

                            <div className="flex gap-2"><MapPin size={16} /> Cairo, Egypt</div>
                            <div className="flex gap-2"><Phone size={16} /> +20 123 456 789</div>
                            <div className="flex gap-2"><Mail size={16} /> support@techza.com</div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h4 className="text-xs font-black tracking-widest mb-5">Newsletter</h4>

                            <div className="flex bg-slate-50 rounded-xl overflow-hidden">
                                <input
                                    className="w-full px-3 py-2 text-sm outline-none bg-transparent"
                                    placeholder="Your email"
                                />
                                <button className="bg-blue-600 px-3 text-white">
                                    <Zap size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* bottom */}
                    <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">

                        <p>© 2026 Techza</p>

                        <div className="flex gap-6">
                            <button onClick={() => setModal("privacy")} className="hover:text-slate-900 font-bold">
                                Privacy Policy
                            </button>

                            <button onClick={() => setModal("terms")} className="hover:text-slate-900 font-bold">
                                Terms
                            </button>
                        </div>

                        <div className="flex gap-2">
                            <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" />
                            <img className="h-5" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" />
                            <img className="h-4" src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" />
                        </div>
                    </div>
                </div>
            </footer>

            {/* ================= MODAL ================= */}
            {modal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white max-w-2xl w-full rounded-2xl p-6 max-h-[80vh] overflow-y-auto">

                        <h2 className="text-2xl font-black mb-4">
                            {modal === "privacy" ? "Privacy Policy" : "Terms of Service"}
                        </h2>

                        <div className="text-sm text-slate-600 space-y-4 leading-relaxed">

                            {modal === "privacy" ? (
                                <>
                                    <p>
                                        We value your privacy and are committed to protecting your personal data.
                                        All information collected on Techza is used solely to improve your shopping experience.
                                    </p>

                                    <p>
                                        We may collect your name, email, shipping address, and order history to process purchases and provide support.
                                    </p>

                                    <p>
                                        Your data is securely stored and never sold or shared with third-party advertisers.
                                        Payment information is processed securely through trusted payment gateways.
                                    </p>

                                    <p>
                                        Cookies may be used to improve site performance and personalize content.
                                    </p>

                                    <p>
                                        You can request deletion of your account and data at any time by contacting support.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <p>
                                        By accessing Techza, you agree to use our platform responsibly and in compliance with all applicable laws.
                                    </p>

                                    <p>
                                        All products listed are subject to availability and pricing may change without prior notice.
                                    </p>

                                    <p>
                                        Orders are processed once payment is confirmed. We reserve the right to cancel suspicious or fraudulent transactions.
                                    </p>

                                    <p>
                                        Users are responsible for providing accurate shipping and contact information.
                                    </p>

                                    <p>
                                        Techza is not liable for delays caused by third-party shipping providers or payment gateways.
                                    </p>
                                </>
                            )}

                        </div>

                        <button
                            onClick={() => setModal(null)}
                            className="mt-6 w-full bg-slate-900 text-white py-2 rounded-xl"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}