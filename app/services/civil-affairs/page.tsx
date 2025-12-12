'use client';

import ServiceHeader from "../../components/services/ServiceHeader";
import { useLanguage } from "../../context/LanguageContext";

import AuthGuard from "../../components/AuthGuard";

export default function CivilAffairsPage() {
    const { t } = useLanguage();

    return (
        <AuthGuard>
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 pb-20">
                <ServiceHeader
                    title={t('services.civil')}
                    description={t('services.civil.desc')}
                    breadcrumbs={[
                        { label: t('header.individuals'), href: '/' },
                        { label: t('services.civil'), href: '/services/civil-affairs' },
                    ]}
                />
                <div className="container-custom -mt-10 relative z-10">
                    <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm p-8 text-center">
                        <div className="text-6xl mb-4">🏛️</div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('services.civil')}</h2>
                        <p className="text-gray-600 dark:text-gray-400">Service coming soon.</p>
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
}
