'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ServiceHeader from '../../components/services/ServiceHeader';
import HarisService from '../../components/services/HarisService';
import { useLanguage } from '../../context/LanguageContext';

export default function HarisPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const user = localStorage.getItem('user');
        if (!user) {
            router.push('/login');
        } else {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, [router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 py-12">
            <div className="container-custom">
                <ServiceHeader
                    icon="🛡️"
                    title={t('haris.title')}
                    subtitle={t('haris.subtitle')}
                />
                <HarisService />
            </div>
        </div>
    );
}
