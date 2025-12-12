'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDelegation } from '../context/DelegationContext';

interface DelegationGuardProps {
    children: React.ReactNode;
    requiredService: string;
}

export default function DelegationGuard({ children, requiredService }: DelegationGuardProps) {
    const router = useRouter();
    const { isDelegated, delegationInfo, canAccessService } = useDelegation();

    // If user is delegated, check if they can access this service
    if (isDelegated && !canAccessService(requiredService)) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                        You do not have permission to access this service.
                    </p>
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 mb-6 text-left">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                            <strong>Your delegation is only valid for:</strong><br />
                            <span className="text-primary font-bold">
                                {delegationInfo?.service?.replace('-', ' ').toUpperCase()}
                            </span>
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                            <strong>You tried to access:</strong><br />
                            <span className="text-red-600 dark:text-red-400 font-bold">
                                {requiredService.replace('-', ' ').toUpperCase()}
                            </span>
                        </p>
                    </div>
                    <button
                        onClick={() => router.push(`/services/${delegationInfo?.service}`)}
                        className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors mb-2"
                    >
                        Go to Authorized Service
                    </button>
                    <button
                        onClick={() => router.push('/')}
                        className="w-full px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-gray-900 dark:text-white font-bold rounded-lg transition-colors"
                    >
                        Go to Homepage
                    </button>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
