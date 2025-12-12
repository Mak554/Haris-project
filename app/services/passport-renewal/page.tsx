'use client';

import ServiceHeader from "../../components/services/ServiceHeader";
import PassportRenewalForm from "../../components/services/PassportRenewalForm";
import DelegationGuard from "../../components/DelegationGuard";
import { useLanguage } from "../../context/LanguageContext";

import AuthGuard from "../../components/AuthGuard";

export default function PassportRenewalPage() {
    const { t } = useLanguage();

    return (
        <AuthGuard>
            <DelegationGuard requiredService="passport-renewal">
                <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 pb-20">
                    <ServiceHeader
                        title={t('passport.title')}
                        description={t('passport.subtitle')}
                        breadcrumbs={[
                            { label: t('header.individuals'), href: '/' },
                            { label: t('dashboard.profile'), href: '/dashboard' },
                            { label: t('passport.title'), href: '/services/passport-renewal' },
                        ]}
                    />

                    <div className="container-custom -mt-10 relative z-10">
                        <PassportRenewalForm />

                        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                            <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">📋 {t('passport.title')}</h4>
                            <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-2">
                                <li>• Passport renewal is available 6 months before expiry date</li>
                                <li>• Processing time is typically 7-10 business days</li>
                                <li>• You will be notified via SMS when your passport is ready for collection</li>
                                <li>• Original passport must be presented during collection</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </DelegationGuard>
        </AuthGuard>
    );
}
