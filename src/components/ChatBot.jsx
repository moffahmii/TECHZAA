import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Bot } from 'lucide-react';
import { botData } from '../assets/botData';

/**
 * ChatBot Component: A floating AI assistant that provides 
 * instant answers to common customer questions (FAQ).
 */
export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! Welcome to Techza. How can I help you today?", isBot: true }
    ]);
    const scrollRef = useRef(null);

    /**
     * Auto-scroll effect: Ensures the chat window stays focused 
     * on the latest message whenever the messages array updates.
     */
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    /**
     * Handles FAQ item selection:
     * 1. Displays user's selected question.
     * 2. Simulates a brief thinking delay.
     * 3. Displays the predefined bot answer.
     */
    const handleQuestionClick = (item) => {
        // Add user question to chat
        setMessages(prev => [...prev, { text: item.question, isBot: false }]);

        // Bot response simulation (600ms delay)
        setTimeout(() => {
            setMessages(prev => [...prev, { text: item.answer, isBot: true }]);
        }, 600);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] font-sans">

            {/* Floating Action Button (Toggle) */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-all active:scale-95 flex items-center justify-center group"
            >
                {isOpen ? (
                    <X size={28} />
                ) : (
                    <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
                )}
            </button>

            {/* Main Chat Interface */}
            {isOpen && (
                <div className="absolute bottom-20 right-0 w-[360px] max-w-[90vw] bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-5 duration-300">

                    {/* Chat Header */}
                    <div className="bg-blue-600 p-6 text-white flex items-center gap-4">
                        <div className="bg-white/20 p-2.5 rounded-2xl">
                            <Bot size={24} />
                        </div>
                        <div>
                            <h3 className="font-black text-sm tracking-tight">Techza Assistant</h3>
                            <p className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">AI Support Online</p>
                        </div>
                    </div>

                    {/* Conversation Display Area */}
                    <div
                        ref={scrollRef}
                        className="flex-1 h-96 overflow-y-auto p-5 space-y-4 bg-slate-50 scroll-smooth"
                    >
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.isBot
                                        ? 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                                        : 'bg-blue-600 text-white shadow-lg shadow-blue-100 rounded-tr-none'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Suggestion Chips: FAQ Quick Actions */}
                    <div className="p-5 bg-white border-t border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest px-1">Common Questions</p>
                        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pb-2 custom-scrollbar">
                            {botData.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => handleQuestionClick(item)}
                                    className="text-[11px] font-bold bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-100 px-3 py-2 rounded-xl transition-all text-slate-600 whitespace-nowrap"
                                >
                                    {item.question}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Chat Window Footer */}
                    <div className="p-4 bg-slate-50 text-center">
                        <p className="text-[10px] text-slate-400 font-medium">Choose a question above for instant help</p>
                    </div>
                </div>
            )}
        </div>
    );
}