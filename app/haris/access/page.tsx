'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { useDelegation } from '../../context/DelegationContext';
import { Suspense } from 'react';

function DelegationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { t } = useLanguage();
    const { setDelegationInfo } = useDelegation();
    const token = searchParams.get('token');
    const [delegation, setDelegation] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (token) {
            validateDelegation(token);
        } else {
            setError('No token provided');
            setIsLoading(false);
        }
    }, [token]);

    const validateDelegation = async (token: string) => {
        try {
            // MOCK VALIDATION FOR STATIC EXPORT
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Simulate successful validation
            const data = {
                service: 'passport-renewal',
                userId: '1012345678',
                officeName: 'Riyadh Main Office',
                officeNumber: '1111',
                usedCount: 0
            };

            console.log('Delegation validated:', data);
            setDelegation(data);
            // Store delegation info in context
            setDelegationInfo({
                token,
                service: data.service,
                userId: data.userId,
                officeName: data.officeName,
                officeNumber: data.officeNumber,
                usedCount: data.usedCount,
            });
        } catch (err) {
            console.error('Delegation validation error:', err);
            setError('Failed to validate delegation');
        } finally {
            setIsLoading(false);
        }
    };

    // ... rest of the component logic ...

    // Copy the handlers from previous implementation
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
                    <p className="text-gray-600 dark:text-gray-400">Validating delegation...</p>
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
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Invalid Delegation</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
                    <a href="/" className="inline-block px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors">Go to Homepage</a>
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
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">حريص Secure Delegation</h1>
                    <p className="text-gray-600 dark:text-gray-400">You have been granted limited access to perform a specific service</p>
                </div>

                <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-xl p-6 mb-8 space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-zinc-700">
                        <span className="text-gray-600 dark:text-gray-400">Authorized Service:</span>
                        <span className="font-bold text-gray-900 dark:text-white text-lg">{delegation?.service?.replace('-', ' ').toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-zinc-700">
                        <span className="text-gray-600 dark:text-gray-400">Office Name:</span>
                        <span className="font-bold text-gray-900 dark:text-white">{delegation?.officeName}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-zinc-700">
                        <span className="text-gray-600 dark:text-gray-400">Office Number:</span>
                        <span className="font-bold text-gray-900 dark:text-white">#{delegation?.officeNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Usage Count:</span>
                        <span className="font-bold text-gray-900 dark:text-white">{delegation?.usedCount} time(s)</span>
                    </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 mb-8 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">⚠️</span>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Important Notice</h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                This delegation grants you access to <strong>ONLY</strong> the specified service above.
                                You cannot access any other services or account information. All actions are logged and monitored.
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleAccessService}
                    className="w-full px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                    Access {delegation?.service?.replace('-', ' ')} Service
                </button>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">Powered by حريص - Secure Service Delegation</p>
            </div>
        </div>
    );
}

export default function DelegationAccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <DelegationContent />
        </Suspense>
    );
}
