'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface Delegation {
    id: string;
    service: string;
    serviceName: string;
    officeName: string;
    officeNumber: string;
    expiresAt: string;
    status: 'active' | 'expired' | 'used' | 'revoked';
    link: string;
    usageLimit: 'single' | 'multiple';
    usedCount: number;
}

const STORAGE_KEY = 'haris_delegations';

export default function HarisService() {
    const { t } = useLanguage();
    const [selectedService, setSelectedService] = useState('');
    const [officeName, setOfficeName] = useState('');
    const [officeNumber, setOfficeNumber] = useState('');
    const [officeLocation, setOfficeLocation] = useState('');
    const [isValidOffice, setIsValidOffice] = useState(false);
    const [expiresInHours, setExpiresInHours] = useState(24);
    const [usageLimit, setUsageLimit] = useState<'single' | 'multiple'>('single');
    const [isGenerating, setIsGenerating] = useState(false);
    const [showLinkModal, setShowLinkModal] = useState(false);
    const [generatedLink, setGeneratedLink] = useState('');
    const [delegations, setDelegations] = useState<Delegation[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    // Persist delegations whenever they change
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(delegations));
        }
    }, [delegations, mounted]);

    // Verified offices database
    const verifiedOffices: Record<string, { name: string; location: string }> = {
        '1111': { name: t('haris.office.1111'), location: 'Al-Hofuf' },
        '2222': { name: t('haris.office.2222'), location: 'Riyadh' },
        '3333': { name: t('haris.office.3333'), location: 'Jeddah' },
        '4444': { name: t('haris.office.4444'), location: 'Dammam' },
        '5555': { name: t('haris.office.5555'), location: 'Al-Khobar' },
    };

    const availableServices = [
        { value: 'passport-renewal', label: t('services.passport') },
        { value: 'traffic-violations', label: t('services.traffic') },
        { value: 'license-renewal', label: t('activity.drivingLicense') },
        { value: 'vehicle-registration', label: t('violations.vehicleRegistration') },
    ];

    // Validate office number and auto-fill office info
    const handleOfficeNumberChange = (value: string) => {
        setOfficeNumber(value);

        if (verifiedOffices[value]) {
            setOfficeName(verifiedOffices[value].name);
            setOfficeLocation(verifiedOffices[value].location);
            setIsValidOffice(true);
        } else {
            setOfficeName('');
            setOfficeLocation('');
            setIsValidOffice(false);
        }
    };


    const handleGenerateLink = async () => {
        if (!selectedService || !officeNumber || !isValidOffice) {
            alert(t('haris.error'));
            return;
        }

        setIsGenerating(true);

        try {
            // Call API to create delegation
            const response = await fetch('/api/haris/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nationalId: '1234567890', // In real app, get from auth context
                    service: selectedService,
                    officeNumber: officeNumber
                })
            });

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error || 'Failed to create delegation');
            }
            // URL-Safe Base64 is already safe, but good practice to ensure no double encoding issues if we change later.
            // Since we are using URL-safe chars (-_) we don't strictly need encodeURIComponent but it's safe.
            const link = `${window.location.origin}/haris/access/${data.token}`;
            setGeneratedLink(link);
            setShowLinkModal(true);

            // Add to delegations list
            const serviceName = availableServices.find(s => s.value === selectedService)?.label || selectedService;
            const newDelegation: Delegation = {
                id: data.token, // Use token as ID
                service: selectedService,
                serviceName,
                officeName,
                officeNumber,
                expiresAt: new Date(Date.now() + expiresInHours * 60 * 60 * 1000).toISOString(),
                status: 'active',
                link,
                usageLimit,
                usedCount: 0,
            };
            setDelegations([newDelegation, ...delegations]);

            // Reset form
            setSelectedService('');
            setOfficeName('');
            setOfficeNumber('');
            setExpiresInHours(24);
            setUsageLimit('single');

        } catch (error: any) {
            console.error('Error generating delegation:', error);
            alert(`Error: ${error.message}`);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopyLink = async (link: string) => {
        try {
            // Try modern clipboard API first
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(link);
                alert(t('haris.linkCopied'));
            } else {
                // Fallback method for older browsers or insecure contexts
                const textArea = document.createElement('textarea');
                textArea.value = link;
                textArea.style.position = 'fixed';
                textArea.style.left = '-999999px';
                textArea.style.top = '-999999px';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                alert(t('haris.linkCopied'));
            }
        } catch (error) {
            console.error('Error copying to clipboard:', error);
            prompt(t('haris.copyManually') || 'Copy this link:', link);
        }
    };

    const handleRevoke = async (delegationId: string) => {
        if (!confirm(t('haris.revokeConfirm'))) return;

        try {
            // Call API to revoke
            await fetch('/api/haris/revoke', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: delegationId })
            });

            setDelegations(delegations.map(d =>
                d.id === delegationId ? { ...d, status: 'revoked' } : d
            ));
            alert(t('haris.revoked'));

            // Force logout removed as per user request
        } catch (error) {
            console.error('Revoke failed', error);
            alert('Failed to revoke');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30';
            case 'expired': return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30';
            case 'used': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30';
            case 'revoked': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30';
            default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30';
        }
    };

    return (
        <div className="space-y-8">
            {/* How It Works */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('haris.howItWorks')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((step) => (
                        <div key={step} className="text-center">
                            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                                {step}
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                {t(`haris.step${step}`)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Important Note */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-start gap-3">
                    <div className="text-2xl">ℹ️</div>
                    <div>
                        <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">{t('haris.whatIs')}</h4>
                        <p className="text-blue-800 dark:text-blue-200">{t('haris.whatIsDesc')}</p>
                    </div>
                </div>
            </div>

            {/* Create Delegation Form */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('haris.createDelegation')}</h3>
                <div className="space-y-6">
                    {/* Service Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            {t('haris.selectService')}
                        </label>
                        <select
                            value={selectedService}
                            onChange={(e) => setSelectedService(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                            <option value="">{t('haris.selectServicePlaceholder')}</option>
                            {availableServices.map((service) => (
                                <option key={service.value} value={service.value}>
                                    {service.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Office Number */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            {t('haris.officeNumber')}
                        </label>
                        <input
                            type="text"
                            value={officeNumber}
                            onChange={(e) => handleOfficeNumberChange(e.target.value)}
                            placeholder={t('haris.officeNumberPlaceholder')}
                            className={`w-full px-4 py-3 rounded-lg border ${officeNumber && !isValidOffice
                                ? 'border-red-500 dark:border-red-500'
                                : officeNumber && isValidOffice
                                    ? 'border-green-500 dark:border-green-500'
                                    : 'border-gray-300 dark:border-zinc-600'
                                } bg-white dark:bg-zinc-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent`}
                        />

                        {/* Office Info Display */}
                        {isValidOffice && officeName && (
                            <div className="mt-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                                <div className="flex items-start gap-2">
                                    <div className="text-xl">✅</div>
                                    <div className="flex-1">
                                        <p className="font-bold text-green-900 dark:text-green-300">{officeName}</p>
                                        <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                                            📍 {t('haris.location')}: {officeLocation}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Invalid Office Warning */}
                        {officeNumber && !isValidOffice && (
                            <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                                <p className="text-sm text-red-700 dark:text-red-400">
                                    {t('haris.invalidOffice')}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                {t('haris.expiresIn')}
                            </label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min="1"
                                    max="168"
                                    value={expiresInHours}
                                    onChange={(e) => setExpiresInHours(parseInt(e.target.value))}
                                    className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                                <span className="text-gray-600 dark:text-gray-400">{t('haris.hours')}</span>
                            </div>
                        </div>

                        {/* Usage Limit */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                {t('haris.usageLimit')}
                            </label>
                            <div className="flex gap-4">
                                <label className="flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="usageLimit"
                                        value="single"
                                        checked={usageLimit === 'single'}
                                        onChange={() => setUsageLimit('single')}
                                        className="mr-2"
                                    />
                                    <span className="text-gray-700 dark:text-gray-300">{t('haris.singleUse')}</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="usageLimit"
                                        value="multiple"
                                        checked={usageLimit === 'multiple'}
                                        onChange={() => setUsageLimit('multiple')}
                                        className="mr-2"
                                    />
                                    <span className="text-gray-700 dark:text-gray-300">{t('haris.multipleUse')}</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Generate Button */}
                    <button
                        onClick={handleGenerateLink}
                        disabled={isGenerating || !selectedService || !officeNumber || !isValidOffice}
                        className="w-full px-6 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? t('haris.generating') : t('haris.generateLink')}
                    </button>
                </div>
            </div>

            {/* Active Delegations */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('haris.activeDelegations')}</h3>
                {delegations.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📋</div>
                        <p className="text-gray-600 dark:text-gray-400 font-medium">{t('haris.noDelegations')}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">{t('haris.noDelegationsDesc')}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-zinc-700">
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">{t('haris.service')}</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">{t('haris.office')}</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">{t('haris.expires')}</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">{t('haris.status')}</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">{t('haris.actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {delegations.map((delegation) => (
                                    <tr key={delegation.id} className="border-b border-gray-100 dark:border-zinc-700/50">
                                        <td className="py-4 px-4 text-gray-900 dark:text-white">{delegation.serviceName}</td>
                                        <td className="py-4 px-4 text-gray-900 dark:text-white">
                                            <div>{delegation.officeName}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">#{delegation.officeNumber}</div>
                                        </td>
                                        <td className="py-4 px-4 text-gray-600 dark:text-gray-400 text-sm">
                                            {new Date(delegation.expiresAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(delegation.status)}`}>
                                                {t(`haris.${delegation.status}`)}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleCopyLink(delegation.link)}
                                                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-sm hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                                                >
                                                    {t('haris.copyLink')}
                                                </button>
                                                {delegation.status === 'active' ? (
                                                    <button
                                                        onClick={() => handleRevoke(delegation.id)}
                                                        className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                                                    >
                                                        {t('haris.revoke')}
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => {
                                                            if (confirm(t('haris.deleteConfirm'))) {
                                                                setDelegations(delegations.filter(d => d.id !== delegation.id));
                                                            }
                                                        }}
                                                        className="px-3 py-1 bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-400 rounded-lg text-sm hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                                    >
                                                        {t('haris.delete')}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Security Tips */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-8 border border-yellow-200 dark:border-yellow-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <span>⚠️</span>
                    {t('haris.securityTips')}
                </h3>
                <ul className="space-y-2">
                    {[1, 2, 3, 4, 5].map((tip) => (
                        <li key={tip} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                            <span className="text-yellow-600 dark:text-yellow-400 mt-1">•</span>
                            <span>{t(`haris.tip${tip}`)}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Link Generated Modal */}
            {showLinkModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-zinc-800 rounded-2xl p-8 max-w-2xl w-full shadow-2xl">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('haris.linkGenerated')}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{t('haris.linkGeneratedDesc')}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-lg p-4 mb-6">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                {t('haris.secureLink')}
                            </label>
                            {/* Debug Info */}
                            <div className="mb-4 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-xs text-blue-800 dark:text-blue-300">
                                SMS Status: Sent ✅<br />
                                (Check your phone +1 840...3290)
                            </div>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={generatedLink}
                                    readOnly
                                    className="flex-1 px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-600 rounded-lg text-gray-900 dark:text-white text-sm"
                                />
                                <button
                                    onClick={() => handleCopyLink(generatedLink)}
                                    className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
                                >
                                    {t('haris.copyLink')}
                                </button>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                                setShowLinkModal(false);
                                // Force logout removed as per user request
                                // localStorage.removeItem('user');
                                // window.dispatchEvent(new Event('user-change'));
                                // window.location.href = '/';
                            }}
                            className="w-full px-6 py-3 bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-zinc-600 transition-colors"
                        >
                            {t('haris.close')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
