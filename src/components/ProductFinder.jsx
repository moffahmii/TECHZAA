import React, { useState } from 'react';
import { smartphones } from '../assets/smartphones';
import { laptops } from '../assets/laptops';
import { Sparkles, Camera, Gamepad2, Briefcase, Rocket, RefreshCw } from 'lucide-react';

/**
 * ProductFinder Component: A multi-step quiz that recommends 
 * products based on category, user goals, and budget.
 */
export default function ProductFinder() {
    const [step, setStep] = useState(1);
    const [preferences, setPreferences] = useState({ category: '', goal: '', budget: '' });
    const [recommendations, setRecommendations] = useState([]);

    // Merge all available data sources
    const allProducts = [...smartphones, ...laptops];

    /**
     * Logic to filter and sort products based on selected preferences
     * @param {Object} finalPrefs - The accumulated user choices
     */
    const handleRecommendation = (finalPrefs) => {
        let results = allProducts.filter(p => {
            // 1. Filter by Category
            if (finalPrefs.category !== 'both' && p.category !== finalPrefs.category) return false;

            // 2. Filter by Budget Ranges
            if (finalPrefs.budget === 'budget' && p.price > 600) return false;
            if (finalPrefs.budget === 'mid' && (p.price < 600 || p.price > 1200)) return false;
            if (finalPrefs.budget === 'premium' && p.price < 1200) return false;

            return true;
        });

        // 3. Smart Filtering based on User Goal
        if (finalPrefs.goal === 'photography') {
            // Sort by highest rating for best camera experience
            results = results.sort((a, b) => b.rating - a.rating);
        } else if (finalPrefs.goal === 'gaming') {
            // Filter for high performance specs (RAM)
            results = results.filter(p => p.specs.ram.includes('16GB') || p.specs.ram.includes('12GB'));
        }

        // Show top 3 matching results
        setRecommendations(results.slice(0, 3));
        setStep(4);
    };

    return (
        <div className="max-w-4xl mx-auto p-6 min-h-[500px] flex flex-col justify-center">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-8 md:p-12 relative overflow-hidden">

                {/* Step 1: Category Selection */}
                {step === 1 && (
                    <div className="animate-in fade-in slide-in-from-right-5">
                        <h2 className="text-3xl font-black text-slate-900 mb-8">What are you looking for?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {['smartphone', 'laptop', 'both'].map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => { setPreferences({ ...preferences, category: cat }); setStep(2); }}
                                    className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-600 hover:bg-blue-50 transition-all text-center capitalize font-bold text-slate-600 hover:text-blue-600"
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 2: Goal/Priority Selection */}
                {step === 2 && (
                    <div className="animate-in fade-in slide-in-from-right-5">
                        <h2 className="text-3xl font-black text-slate-900 mb-8">What's your main priority?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { id: 'photography', label: 'Capture amazing photos', icon: <Camera /> },
                                { id: 'gaming', label: 'Heavy gaming & performance', icon: <Gamepad2 /> },
                                { id: 'work', label: 'Work & Professional use', icon: <Briefcase /> },
                                { id: 'daily', label: 'Daily casual use', icon: <Rocket /> },
                            ].map((goal) => (
                                <button
                                    key={goal.id}
                                    onClick={() => { setPreferences({ ...preferences, goal: goal.id }); setStep(3); }}
                                    className="flex items-center gap-4 p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-600 transition-all font-bold text-slate-600 hover:text-blue-600"
                                >
                                    <span className="text-blue-500">{goal.icon}</span>
                                    {goal.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 3: Budget Range Selection */}
                {step === 3 && (
                    <div className="animate-in fade-in slide-in-from-right-5">
                        <h2 className="text-3xl font-black text-slate-900 mb-8">Choose your budget range</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {[
                                { id: 'budget', label: 'Value for Money (Under $600)' },
                                { id: 'mid', label: 'The Sweet Spot ($600 - $1200)' },
                                { id: 'premium', label: 'High-end Premium (Above $1200)' },
                            ].map((b) => (
                                <button
                                    key={b.id}
                                    onClick={() => handleRecommendation({ ...preferences, budget: b.id })}
                                    className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-600 text-left font-bold text-slate-600 hover:text-blue-600"
                                >
                                    {b.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 4: Final Recommendations Result */}
                {step === 4 && (
                    <div className="animate-in zoom-in-95 duration-500 text-center">
                        <div className="inline-flex p-3 bg-blue-100 text-blue-600 rounded-full mb-4">
                            <Sparkles size={32} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 mb-2">Our Best Picks for You</h2>
                        <p className="text-slate-500 mb-8">Based on your preferences, these will suit you perfectly.</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            {recommendations.map(p => (
                                <div key={p.id} className="p-4 rounded-[2rem] border border-blue-100 bg-blue-50/50 hover:shadow-lg transition-shadow">
                                    <img src={p.thumbnail} alt={p.title} className="h-32 mx-auto object-contain mb-4 mix-blend-multiply" />
                                    <h4 className="font-bold text-slate-900 text-sm">{p.title}</h4>
                                    <p className="text-blue-600 font-black mt-1">${p.price}</p>
                                </div>
                            ))}
                        </div>

                        {/* Reset Quiz */}
                        <button
                            onClick={() => setStep(1)}
                            className="flex items-center gap-2 mx-auto text-slate-400 hover:text-blue-600 font-bold transition"
                        >
                            <RefreshCw size={18} /> Retake Quiz
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}