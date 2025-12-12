'use client';

import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter, usePathname } from 'next/navigation';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    actions?: Array<{ label: string; action: string; data?: any }>;
}

export default function ChatAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { language } = useLanguage();
    const router = useRouter();
    const pathname = usePathname();

    const isLoginPage = pathname === '/login' || pathname === '/';

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            // Welcome message based on language
            const welcomeMessage = language === 'ar'
                ? "مرحباً! أنا مساعدك الذكي في بوابة أبشر. كيف يمكنني مساعدتك اليوم؟"
                : "Hello! I'm your Absher assistant. How can I help you today?";

            const actions = language === 'ar' ? [
                { label: '🛡️ خدمة حريص', action: 'haris_info' },
                { label: '🚗 دفع المخالفات', action: 'pay_violations' },
                { label: '✈️ تجديد الجواز', action: 'renew_passport' },
                { label: '🆔 تجديد الرخصة', action: 'renew_license' },
                { label: '📋 التحقق من الحالة', action: 'check_status' },
            ] : [
                { label: '🛡️ Haris Service', action: 'haris_info' },
                { label: '🚗 Pay Violations', action: 'pay_violations' },
                { label: '✈️ Renew Passport', action: 'renew_passport' },
                { label: '🆔 Renew License', action: 'renew_license' },
                { label: '📋 Check Status', action: 'check_status' },
            ];

            addAssistantMessage(welcomeMessage, actions);
        }
    }, [isOpen]);

    // Reset messages when language changes while chat is open
    useEffect(() => {
        if (isOpen && messages.length > 0) {
            setMessages([]);
            const welcomeMessage = language === 'ar'
                ? "مرحباً! أنا مساعدك الذكي في بوابة أبشر. كيف يمكنني مساعدتك اليوم؟"
                : "Hello! I'm your Absher assistant. How can I help you today?";

            const actions = language === 'ar' ? [
                { label: '🛡️ خدمة حريص', action: 'haris_info' },
                { label: '🚗 دفع المخالفات', action: 'pay_violations' },
                { label: '✈️ تجديد الجواز', action: 'renew_passport' },
                { label: '🆔 تجديد الرخصة', action: 'renew_license' },
                { label: '📋 التحقق من الحالة', action: 'check_status' },
            ] : [
                { label: '🛡️ Haris Service', action: 'haris_info' },
                { label: '🚗 Pay Violations', action: 'pay_violations' },
                { label: '✈️ Renew Passport', action: 'renew_passport' },
                { label: '🆔 Renew License', action: 'renew_license' },
                { label: '📋 Check Status', action: 'check_status' },
            ];

            setTimeout(() => addAssistantMessage(welcomeMessage, actions), 100);
        }
    }, [language]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const addAssistantMessage = (content: string, actions?: Array<{ label: string; action: string; data?: any }>) => {
        const newMessage: Message = {
            id: Date.now().toString(),
            role: 'assistant',
            content,
            timestamp: new Date(),
            actions,
        };
        setMessages(prev => [...prev, newMessage]);
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        try {
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : null;

            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: input,
                    userId: user?.id,
                    conversationHistory: messages.map(m => ({ role: m.role, content: m.content })),
                    language,
                }),
            });

            const data = await response.json();

            setIsTyping(false);
            addAssistantMessage(data.message, data.actions);

            if (data.redirect) {
                setTimeout(() => {
                    router.push(data.redirect);
                }, 1500);
            }
        } catch (error) {
            setIsTyping(false);
            const errorMsg = language === 'ar' ? 'عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.' : 'Sorry, I encountered an error. Please try again.';
            addAssistantMessage(errorMsg);
        }
    };

    const handleAction = async (action: string, data?: any) => {
        console.log('Chatbot Action Triggered:', action, data);
        if (action === 'haris_info') {
            setIsOpen(false);
            router.push('/services/haris');
            return;
        }
        if (action === 'pay_violations') {
            setIsOpen(false);
            router.push('/services/traffic-violations');
            return;
        }
        if (action === 'renew_passport') {
            setIsOpen(false);
            router.push('/services/passport-renewal');
            return;
        }
        if (action === 'renew_license' || action === 'check_status') {
            setIsOpen(false);
            router.push('/dashboard');
            return;
        }

        setIsTyping(true);

        try {
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : null;

            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action,
                    userId: user?.id,
                    data,
                    language,
                }),
            });

            const result = await response.json();

            setIsTyping(false);
            addAssistantMessage(result.message, result.actions);

            if (result.redirect) {
                setTimeout(() => {
                    router.push(result.redirect);
                }, 1500);
            }
        } catch (error) {
            setIsTyping(false);
            const errorMsg = language === 'ar' ? 'عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.' : 'Sorry, I encountered an error. Please try again.';
            addAssistantMessage(errorMsg);
        }
    };

    return (
        <>
            {/* Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className={`fixed bottom-6 right-6 w-16 h-16 ${isLoginPage ? 'bg-primary hover:bg-primary-hover' : 'bg-green-600 hover:bg-green-700'} text-white rounded-full shadow-lg flex items-center justify-center transition-all transform hover:scale-110 z-50`}
                >
                    {isLoginPage ? (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                        </svg>
                    ) : (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                        </svg>
                    )}
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200 dark:border-zinc-700">
                    {/* Header */}
                    <div className="bg-primary text-white p-4 rounded-t-2xl flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold">{language === 'ar' ? 'مساعد أبشر (v2.2)' : 'Absher Assistant (v2.2)'}</h3>
                                <p className="text-xs text-white/80">{language === 'ar' ? 'متصل' : 'Online'}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] ${message.role === 'user' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-zinc-700 text-gray-900 dark:text-white'} rounded-2xl p-3`}>
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                    {message.actions && (
                                        <div className="mt-3 space-y-2">
                                            {message.actions.map((action, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => handleAction(action.action, action.data)}
                                                    className="w-full text-left px-3 py-2 bg-white dark:bg-zinc-600 text-gray-900 dark:text-white rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-zinc-500 transition-colors"
                                                >
                                                    {action.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                    <p className="text-xs opacity-60 mt-1">{message.timestamp.toLocaleTimeString()}</p>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 dark:bg-zinc-700 rounded-2xl p-3">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200 dark:border-zinc-700">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder={language === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim()}
                                className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
