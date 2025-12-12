'use client';

import ServiceHeader from "../../components/services/ServiceHeader";
import ViolationList from "../../components/services/ViolationList";
import DelegationGuard from "../../components/DelegationGuard";
import { useLanguage } from "../../context/LanguageContext";

import AuthGuard from "../../components/AuthGuard";

export default function TrafficViolationsPage() {
    const { t } = useLanguage();

    return (
        <AuthGuard>
            <DelegationGuard requiredService="traffic-violations">
                <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 pb-20">
                    <ServiceHeader
                        title={t('violations.title')}
                        description={t('violations.subtitle')}
                        breadcrumbs={[
                            { label: t('header.individuals'), href: '/' },
                            { label: t('dashboard.profile'), href: '/dashboard' },
                            { label: t('violations.title'), href: '/services/traffic-violations' },
                        ]}
                    />

                    <div className="container-custom -mt-10 relative z-10">
                        <ViolationList />

                    </div>
                </div>
            </DelegationGuard>
        </AuthGuard>
    );
}
