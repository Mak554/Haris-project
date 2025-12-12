'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DelegationInfo {
    token: string;
    service: string;
    userId: string;
    officeName: string;
    officeNumber: string;
    usedCount: number;
}

interface DelegationContextType {
    isDelegated: boolean;
    delegationInfo: DelegationInfo | null;
    setDelegationInfo: (info: DelegationInfo | null) => void;
    clearDelegation: () => void;
    canAccessService: (service: string) => boolean;
    canAccessDashboard: () => boolean;
}

const DelegationContext = createContext<DelegationContextType | undefined>(undefined);

export function DelegationProvider({ children }: { children: ReactNode }) {
    const [delegationInfo, setDelegationInfoState] = useState<DelegationInfo | null>(null);

    // Load delegation info from sessionStorage on mount
    useEffect(() => {
        const stored = sessionStorage.getItem('delegation_info');
        if (stored) {
            try {
                setDelegationInfoState(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse delegation info:', e);
                sessionStorage.removeItem('delegation_info');
            }
        }
    }, []);

    const setDelegationInfo = (info: DelegationInfo | null) => {
        setDelegationInfoState(info);
        if (info) {
            sessionStorage.setItem('delegation_info', JSON.stringify(info));
        } else {
            sessionStorage.removeItem('delegation_info');
        }
    };

    // POLLING: Check if delegation is still valid every 4 seconds
    useEffect(() => {
        if (!delegationInfo) return;

        const checkStatus = async () => {
            try {
                const response = await fetch('/api/haris/validate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token: delegationInfo.token })
                });
                const result = await response.json();

                if (!result.valid) {
                    console.log('Delegation revoked or expired. Logging out...');
                    clearDelegation();
                    if (!window.location.pathname.includes('/haris/access')) {
                        window.location.href = '/'; // Force reload/redirect
                    }
                }
            } catch (error) {
                console.error('Validation check failed', error);
            }
        };

        // Initial check
        checkStatus();

        // Interval check
        const interval = setInterval(checkStatus, 4000);
        return () => clearInterval(interval);
    }, [delegationInfo?.token]); // Dependencies: active token

    const clearDelegation = () => {
        setDelegationInfoState(null);
        sessionStorage.removeItem('delegation_info');
    };

    const canAccessService = (service: string): boolean => {
        if (!delegationInfo) return true; // Not delegated, allow access
        return delegationInfo.service === service;
    };

    const canAccessDashboard = (): boolean => {
        // Delegated users cannot access dashboard
        return !delegationInfo;
    };

    return (
        <DelegationContext.Provider
            value={{
                isDelegated: !!delegationInfo,
                delegationInfo,
                setDelegationInfo,
                clearDelegation,
                canAccessService,
                canAccessDashboard,
            }}
        >
            {children}
        </DelegationContext.Provider>
    );
}

export function useDelegation() {
    const context = useContext(DelegationContext);
    if (context === undefined) {
        throw new Error('useDelegation must be used within a DelegationProvider');
    }
    return context;
}
