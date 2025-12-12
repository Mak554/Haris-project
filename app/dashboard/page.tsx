'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardProfile from "../components/dashboard/DashboardProfile";
import DashboardStats from "../components/dashboard/DashboardStats";
import ActiveServices from "../components/dashboard/ActiveServices";
import { useLanguage } from "../context/LanguageContext";
import { useDelegation } from '../context/DelegationContext';
import AuthGuard from "../components/AuthGuard";

export default function DashboardPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const { isDelegated, delegationInfo } = useDelegation();

    // Block delegated users from accessing dashboard
    useEffect(() => {
        if (isDelegated) {
            // Redirect to their authorized service
            router.push(`/services/${delegationInfo?.service}`);
        }
    }, [isDelegated, delegationInfo, router]);

    return (
        <AuthGuard>
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 py-8">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar - Profile */}
                        <aside className="w-full lg:w-1/4">
                            <DashboardProfile />
                        </aside>

                        {/* Main Content */}
                        <main className="w-full lg:w-3/4 space-y-8">
                            {/* Welcome Message */}
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dashboard.welcome')}, Mohammed</h1>
                                <p className="text-gray-500 dark:text-gray-400">{t('dashboard.welcomeMsg')}</p>
                            </div>

                            {/* Stats Grid */}
                            <DashboardStats />

                            {/* Recent Activity & Notifications */}
                            <div className="grid grid-cols-1 gap-8">
                                <ActiveServices />
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
}
