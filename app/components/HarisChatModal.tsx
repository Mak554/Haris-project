'use client';

import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    actions?: Array<{ label: string; action: string; data?: any }>;
}

export default function HarisChatModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [step, setStep] = useState('init');
    const [data, setData] = useState<any>({});
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { language, t } = useLanguage();

    useEffect(() => {
        const handleOpen = () => {
            setIsOpen(true);
            setMessages([]);
            setStep('init');
            setData({});

            addAssistantMessage(t('haris.chat.welcome'));
        };

        window.addEventListener('open-haris-chat', handleOpen);
        return () => window.removeEventListener('open-haris-chat', handleOpen);
    }, [language, t]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const addAssistantMessage = (content: string, actions?: Array<{ label: string; action: string; data?: any }>) => {
        setMessages(prev => [...prev, {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            role: 'assistant',
            content,
            timestamp: new Date(),
            actions,
        }]);
    };

    const handleFlow = async (userInput: string) => {
        // Step 1: ID Input
        if (step === 'init') {
            setData({ ...data, nationalId: userInput });
            setStep('password');
            addAssistantMessage(t('haris.chat.enterPassword'));
            return;
        }

        // Step 2: Password Input (Authentication)
        if (step === 'password') {
            setIsTyping(true);
            try {
                // MOCK AUTH FOR STATIC EXPORT
                await new Promise(resolve => setTimeout(resolve, 1000));

                // Mock success if password is not empty
                if (userInput) {
                    const mockUser = { id: data.nationalId };
                    setIsTyping(false);

                    // Auth Success
                    setData({ ...data, userId: mockUser.id });
                    setStep('service');
                    const actions = [
                        { label: t('services.passport'), action: 'select_service', data: 'passport-renewal' },
                        { label: t('activity.drivingLicense'), action: 'select_service', data: 'license-renewal' },
                        { label: t('services.traffic'), action: 'select_service', data: 'traffic-violations' }
                    ];
                    addAssistantMessage(t('haris.chat.authSuccess'), actions);
                } else {
                    setIsTyping(false);
                    setStep('init');
                    addAssistantMessage(t('haris.chat.invalidCreds'));
                }
            } catch (e) {
                setIsTyping(false);
                addAssistantMessage(t('haris.chat.systemError'));
            }
            return;
        }

        // Step 3: Office Number Input
        if (step === 'office') {
            setIsTyping(true);
            try {
                // In a real app, this would be an API call
                const validOffices: Record<string, string> = {
                    '1111': t('haris.office.1111'),
                    '2222': t('haris.office.2222'),
                    '3333': t('haris.office.3333'),
                    '4444': t('haris.office.4444')
                };
                const officeName = validOffices[userInput];

                setIsTyping(false);
                if (officeName) {
                    setData({ ...data, officeNumber: userInput, officeName });
                    setStep('confirm');

                    const msg = t('haris.chat.officeDetails')
                        .replace('{name}', officeName)
                        .replace('{number}', userInput);

                    const actions = [
                        { label: t('haris.chat.yesGenerate'), action: 'generate_link' },
                        { label: t('haris.chat.cancel'), action: 'cancel' }
                    ];
                    addAssistantMessage(msg, actions);
                } else {
                    addAssistantMessage(t('haris.chat.invalidOffice'));
                }
            } catch (e) {
                setIsTyping(false);
            }
            return;
        }
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            role: 'user',
            content: input,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        await handleFlow(input);
    };
    const handleAction = async (action: string, actionData?: any) => {
        if (action === 'select_service') {
            setData({ ...data, service: actionData });
            setStep('office');
            addAssistantMessage(t('haris.chat.officePrompt'));
        } else if (action === 'generate_link') {
            setIsTyping(true);
            try {
                // MOCK CREATE API
                await new Promise(resolve => setTimeout(resolve, 1500));

                const mockToken = Math.random().toString(36).substr(2, 8);
                const link = `${window.location.origin}/haris/access?token=${mockToken}`;

                setIsTyping(false);
                const msg = t('haris.chat.linkGenerated').replace('{link}', link);

                addAssistantMessage(msg);
                setStep('completed');

            } catch (e) {
                setIsTyping(false);
                addAssistantMessage(t('haris.chat.systemError'));
            }
        } else if (action === 'cancel') {
            setIsOpen(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 w-full h-full z-[100] bg-white dark:bg-zinc-800 flex flex-col transition-all duration-300">
            {/* Header */}
            <div className="bg-green-600 text-white p-4 flex justify-between items-center shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
                        🛡️
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">{t('haris.chat.title')}</h3>
                        <p className="text-xs text-white/80">{t('haris.chat.subtitle')}</p>
                    </div>
                </div>
                <button
                    onClick={() => setIsOpen(false)}
                    className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-3xl mx-auto w-full">
                {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] ${message.role === 'user' ? 'bg-green-600 text-white' : 'bg-gray-100 dark:bg-zinc-700 text-gray-900 dark:text-white'} rounded-2xl p-4 shadow-sm text-lg`}>
                            <p className="whitespace-pre-wrap">{message.content}</p>
                            {message.actions && (
                                <div className="mt-4 space-y-2">
                                    {message.actions.map((action, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleAction(action.action, action.data)}
                                            className="w-full text-left px-4 py-3 bg-white dark:bg-zinc-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-500 transition-colors border border-gray-200 dark:border-zinc-500 font-medium"
                                        >
                                            {action.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                            <p className="text-xs opacity-60 mt-2 text-right">{message.timestamp.toLocaleTimeString()}</p>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 dark:bg-zinc-700 rounded-2xl p-4">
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
            <div className="p-4 border-t border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900">
                <div className="max-w-3xl mx-auto w-full flex gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={t('haris.chat.inputPlaceholder')}
                        className="flex-1 px-6 py-4 rounded-xl border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-900 dark:text-white text-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm"
                        autoFocus
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div >
    );
}
