'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { useDelegation } from '../context/DelegationContext';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [user, setUser] = useState<any>(null);
    const { language, toggleLanguage, t } = useLanguage();
    const { isDelegated, delegationInfo } = useDelegation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const checkUser = () => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            setUser(JSON.parse(userStr));
        } else {
            setUser(null);
        }
    };

    useEffect(() => {
        checkUser(); // Initial check

        // Listen for login/logout events
        window.addEventListener('user-change', checkUser);
        return () => window.removeEventListener('user-change', checkUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        window.dispatchEvent(new Event('user-change'));
        window.location.href = '/';
    };

    return (
        <header className={`bg-white dark:bg-zinc-900 sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg border-b border-gray-200 dark:border-zinc-800' : 'border-b border-gray-100 dark:border-zinc-800'
            }`}>
            <div className="container-custom flex items-center justify-between h-20">
                {/* Logo Area */}
                <div className="flex items-center gap-4">
                    {isDelegated ? (
                        <div className="flex items-center gap-2 opacity-75 cursor-not-allowed">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
                                A
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-primary dark:text-white leading-none tracking-tight">
                                    {language === 'ar' ? 'أبشر' : 'Absher'}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                    {language === 'ar' ? 'البوابة الحكومية' : 'Government Portal'}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                                A
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-primary dark:text-white leading-none tracking-tight">
                                    {language === 'ar' ? 'أبشر' : 'Absher'}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                    {language === 'ar' ? 'البوابة الحكومية' : 'Government Portal'}
                                </span>
                            </div>
                        </Link>
                    )}
                </div>

                {/* Navigation - Desktop */}
                {!isDelegated && (
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="#" className="text-sm font-medium text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-white transition-colors relative group">
                            {t('header.individuals')}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                        </Link>
                        <Link href="#" className="text-sm font-medium text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-white transition-colors relative group">
                            {t('header.business')}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                        </Link>

                    </nav>
                )}

                {/* Delegation Info */}
                {isDelegated && delegationInfo && (
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                        <span className="text-xl">🛡️</span>
                        <div className="flex flex-col">
                            <span className="text-xs text-yellow-700 dark:text-yellow-400 font-medium">
                                {language === 'ar' ? 'وصول محدود - حريص' : 'Limited Access - Haris'}
                            </span>
                            <span className="text-xs text-yellow-600 dark:text-yellow-500">
                                {delegationInfo.service.replace('-', ' ').toUpperCase()}
                            </span>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleLanguage}
                        className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors hover:scale-105 transform duration-200"
                    >
                        {t('header.language')}
                    </button>

                    {!isDelegated && user ? (
                        <div className="flex items-center gap-3">
                            <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                                    {user.name?.charAt(0) || 'M'}
                                </div>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.name}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                            >
                                {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                            </button>
                        </div>
                    ) : !isDelegated ? (
                        <Link href="/login" className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-md transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105">
                            {t('header.login')}
                        </Link>
                    ) : null}
                </div>
            </div>
        </header>
    );
}
