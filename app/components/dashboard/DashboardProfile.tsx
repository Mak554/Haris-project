'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';

export default function DashboardProfile() {
    const { t } = useLanguage();
    const [lastLogin, setLastLogin] = useState<string>('');

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                if (user.lastLogin) {
                    setLastLogin(user.lastLogin); // Keep as ISO string
                }
            } catch (e) {
                console.error('Error parsing user data', e);
            }
        }
    }, []);

    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const d = new Date(dateString);
        return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
    };

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 p-8 animate-fade-in">
            <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-hover rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 mx-auto shadow-lg animate-pulse-slow">
                    MA
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Mohammed Alkhateeb</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('dashboard.verified')}: 1012345678</p>
                <p className="text-xs text-green-600 font-medium bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full mt-2 inline-block">
                    ● {t('dashboard.verified')}
                </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-zinc-700 space-y-4">
                <div className="flex justify-between items-center group hover:bg-gray-50 dark:hover:bg-zinc-700/30 p-2 rounded-lg transition-colors">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{t('dashboard.email')}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">m.alkhateeb@gmail.com</span>
                </div>
                <div className="flex justify-between items-center group hover:bg-gray-50 dark:hover:bg-zinc-700/30 p-2 rounded-lg transition-colors">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{t('dashboard.phone')}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">+966 50 123 4567</span>
                </div>
                <div className="flex justify-between items-center group hover:bg-gray-50 dark:hover:bg-zinc-700/30 p-2 rounded-lg transition-colors">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{t('dashboard.lastLogin')}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors" dir="ltr">
                        <bdi>{formatDate(lastLogin || new Date().toISOString())}</bdi>
                    </span>
                </div>
            </div>

            <div className="mt-6">
                <Link
                    href="#"
                    className="block w-full text-center px-4 py-3 bg-gray-50 dark:bg-zinc-700 hover:bg-primary hover:text-white dark:hover:bg-primary text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                    {t('dashboard.editProfile')}
                </Link>
            </div>
        </div>
    );
}

