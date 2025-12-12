'use client';

import ServiceHeader from "../../components/services/ServiceHeader";
import { useLanguage } from "../../context/LanguageContext";

import AuthGuard from "../../components/AuthGuard";

export default function EducationServicesPage() {
    const { t } = useLanguage();

    return (
        <AuthGuard>
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 pb-20">
                <ServiceHeader
                    title={t('services.education')}
                    description={t('services.education.desc')}
                    breadcrumbs={[
                        { label: t('header.individuals'), href: '/' },
                        { label: t('services.education'), href: '/services/education' },
                    ]}
                />
                <div className="container-custom -mt-10 relative z-10">
                    <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm p-8 text-center">
                        <div className="text-6xl mb-4">🎓</div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('services.education')}</h2>
                        <p className="text-gray-600 dark:text-gray-400">Service coming soon.</p>
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
}
