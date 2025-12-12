
'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../context/LanguageContext';
import { useDelegation } from '../../../context/DelegationContext';

// We need to unwrap params in Next.js 15+ if it's passed as a promise, 
// but since we are 'use client', we can use `useParams` or standard props if we are careful.
// Safest pattern for client components in recent Next.js is typing params as Promise or using useParams hook if we want to avoid async props issues.
// Let's use `use()` for params if it's passed as prop (feature in React 19/Next 15) or standard useParams hook.

import { useParams } from 'next/navigation';

export default function DelegationAccessPage() {
    const params = useParams();
    const router = useRouter();
    const { t } = useLanguage();
    const { setDelegationInfo } = useDelegation();
    const [delegation, setDelegation] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const token = params?.token as string;

    useEffect(() => {
        if (token) {
            // Clear any existing delegation to prevent conflicts
            setDelegationInfo(null);
            validateDelegation(token);
        }
    }, [token]);

    const validateDelegation = async (tokenData: string) => {
        try {
            const response = await fetch('/api/haris/validate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: tokenData })
            });

            const result = await response.json();

            if (result.valid) {
                const data = result.data;
                console.log('Delegation validated:', data);
                setDelegation(data);
                setDelegationInfo({
                    token: tokenData,
                    service: data.service,
                    userId: data.nationalId, // Mapping nationalId to userId
                    officeName: data.officeName || 'Riyadh Main Office', // Fallback or real data needs to be in API
                    officeNumber: data.officeNumber,
                    usedCount: 0, // Mock usage
                });
            } else {
                setError(result.error || 'Invalid delegation token');
            }
        } catch (err) {
            console.error('Delegation validation error:', err);
            setError('Failed to validate delegation');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAccessService = () => {
        if (delegation?.service) {
            router.push(`/services/${delegation.service}`);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-400">{t('haris.access.validating')}</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('haris.access.invalid')}</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
                    <button onClick={() => router.push('/')} className="inline-block px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors">{t('haris.access.home')}</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8 max-w-2xl w-full">
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl">🛡️</span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('haris.access.title')}</h1>
                    <p className="text-gray-600 dark:text-gray-400">{t('haris.access.subtitle')}</p>
                </div>

                <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-xl p-6 mb-8 space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-zinc-700">
                        <span className="text-gray-600 dark:text-gray-400">{t('haris.access.authorizedService')}</span>
                        <span className="font-bold text-gray-900 dark:text-white text-lg">
                            {delegation?.service ? t(`services.${delegation.service.split('-')[0]}`) : ''}
                        </span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-zinc-700">
                        <span className="text-gray-600 dark:text-gray-400">{t('haris.access.officeName')}</span>
                        <span className="font-bold text-gray-900 dark:text-white">{delegation?.officeName || 'Riyadh Main Office'}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-zinc-700">
                        <span className="text-gray-600 dark:text-gray-400">{t('haris.access.officeNumber')}</span>
                        <span className="font-bold text-gray-900 dark:text-white">#{delegation?.officeNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">{t('haris.access.usageCount')}</span>
                        <span className="font-bold text-gray-900 dark:text-white">{delegation?.usedCount || 0} {t('haris.access.times')}</span>
                    </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 mb-8 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">⚠️</span>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">{t('haris.access.noticeTitle')}</h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                {t('haris.access.noticeDesc')}
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleAccessService}
                    className="w-full px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                    {t('haris.access.accessBtn')} {delegation?.service ? `(${t(`services.${delegation.service.split('-')[0]}`)})` : ''}
                </button>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">{t('haris.access.poweredBy')}</p>
            </div>
        </div>
    );
}
