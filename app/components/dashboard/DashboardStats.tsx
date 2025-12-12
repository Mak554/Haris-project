'use client';

import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';

export default function DashboardStats() {
    const { t } = useLanguage();

    const stats = [
        { labelKey: 'dashboard.violations', value: '2', icon: '🚗', color: 'text-red-600', href: '/services/traffic-violations' },
        { labelKey: 'dashboard.vehicles', value: '2', icon: '🚙', color: 'text-blue-600' },
        { labelKey: 'dashboard.dependents', value: '1', icon: '👨‍👩‍👧', color: 'text-purple-600' },
        { labelKey: 'dashboard.passportExpiry', value: '2028', icon: '✈️', color: 'text-orange-600', href: '/services/passport-renewal' },
    ];

    const delays = ['animate-delay-100', 'animate-delay-200', 'animate-delay-300', 'animate-delay-400'];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
                const Content = () => (
                    <>
                        <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">{stat.value}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">{t(stat.labelKey)}</div>
                    </>
                );

                const commonClasses = `bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 group animate-fade-in-up ${delays[index]}`;

                return stat.href ? (
                    <Link href={stat.href} key={index} className={`${commonClasses} cursor-pointer hover:scale-105 hover:-translate-y-1`}>
                        <Content />
                    </Link>
                ) : (
                    <div key={index} className={commonClasses}>
                        <Content />
                    </div>
                );
            })}
        </div>
    );
}

