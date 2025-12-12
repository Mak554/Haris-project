'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface Violation {
    id: string;
    type: string;
    location: string;
    date: string;
    amount: number;
    status: string;
}

export default function ViolationList() {
    const { t } = useLanguage();
    const [violations, setViolations] = useState<Violation[]>([]);
    const [selectedViolations, setSelectedViolations] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPaying, setIsPaying] = useState(false);

    useEffect(() => {
        fetchViolations();
    }, []);

    const fetchViolations = async () => {
        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) return;

            const user = JSON.parse(userStr);
            const response = await fetch(`/api/violations?userId=${user.id}`);
            const data = await response.json();

            setViolations(data.violations || []);
        } catch (error) {
            console.error('Error fetching violations:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleSelection = (id: string) => {
        if (selectedViolations.includes(id)) {
            setSelectedViolations(selectedViolations.filter(v => v !== id));
        } else {
            setSelectedViolations([...selectedViolations, id]);
        }
    };

    const handlePayment = async () => {
        if (selectedViolations.length === 0) return;

        setIsPaying(true);
        try {
            const response = await fetch('/api/violations', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ violationIds: selectedViolations }),
            });

            if (response.ok) {
                // Refresh violations list
                await fetchViolations();
                setSelectedViolations([]);
                alert('Payment successful! Violations have been marked as paid.');
            }
        } catch (error) {
            console.error('Error processing payment:', error);
            alert('Payment failed. Please try again.');
        } finally {
            setIsPaying(false);
        }
    };

    // Add Violation Logic
    const [showAddModal, setShowAddModal] = useState(false);
    const [newViolation, setNewViolation] = useState({ type: 'Speeding', location: '', amount: 300 });

    const handleAddViolation = async () => {
        try {
            await fetch('/api/violations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newViolation)
            });
            setShowAddModal(false);
            fetchViolations();
        } catch (error) {
            alert('Failed to add violation');
        }
    };

    const totalAmount = violations
        .filter(v => selectedViolations.includes(v.id))
        .reduce((sum, v) => sum + v.amount, 0);

    if (isLoading) {
        return (
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 p-12 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-gray-500 dark:text-gray-400">Loading violations...</p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-zinc-700 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Your Violations</h3>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{t('violations.yourViolations')}</h3>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="px-4 py-2 bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors"
                    >
                        + {t('violations.add')}
                    </button>

                    <div className="text-sm text-gray-500 dark:text-gray-400">
                        {t('violations.selectedTotal')}: <span className="font-bold text-primary dark:text-white text-lg">{totalAmount} {t('passport.sar')}</span>
                    </div>
                    <button
                        onClick={handlePayment}
                        disabled={totalAmount === 0 || isPaying}
                        className={`px-6 py-2 rounded-lg font-bold text-white transition-all ${totalAmount > 0 && !isPaying ? 'bg-primary hover:bg-primary-hover shadow-md' : 'bg-gray-300 dark:bg-zinc-700 cursor-not-allowed'
                            }`}
                    >
                        {isPaying ? t('passport.submitting') : t('violations.payNow')}
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-zinc-900/50 text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 font-medium">{t('violations.select')}</th>
                            <th className="px-6 py-4 font-medium">{t('violations.type')}</th>
                            <th className="px-6 py-4 font-medium">{t('violations.location')}</th>
                            <th className="px-6 py-4 font-medium">{t('violations.date')}</th>
                            <th className="px-6 py-4 font-medium">{t('violations.amount')}</th>
                            <th className="px-6 py-4 font-medium">{t('violations.status')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-zinc-700">
                        {violations.map((violation) => (
                            <tr key={violation.id} className="hover:bg-gray-50 dark:hover:bg-zinc-700/30 transition-colors">
                                <td className="px-6 py-4">
                                    {violation.status === 'Unpaid' && (
                                        <input
                                            type="checkbox"
                                            checked={selectedViolations.includes(violation.id)}
                                            onChange={() => toggleSelection(violation.id)}
                                            className="w-5 h-5 rounded text-primary focus:ring-primary border-gray-300 cursor-pointer"
                                        />
                                    )}
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{violation.type}</td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{violation.location}</td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{new Date(violation.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">{violation.amount} {t('passport.sar')}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${violation.status === 'Paid'
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                        }`}>
                                        {violation.status === 'Paid' ? t('violations.paid') : t('violations.unpaid')}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Violation Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-6 w-full max-w-md">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">{t('violations.addTitle')}</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm mb-1 text-gray-700 dark:text-gray-300">{t('violations.typeLabel')}</label>
                                <select
                                    className="w-full p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent dark:text-white"
                                    value={newViolation.type}
                                    onChange={e => setNewViolation({ ...newViolation, type: e.target.value })}
                                >
                                    <option value="Speeding">Speeding</option>
                                    <option value="Illegal Parking">Illegal Parking</option>
                                    <option value="Running Red Light">Running Red Light</option>
                                    <option value="No License">No License</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-gray-700 dark:text-gray-300">Location</label>
                                <input
                                    className="w-full p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent dark:text-white"
                                    value={newViolation.location}
                                    onChange={e => setNewViolation({ ...newViolation, location: e.target.value })}
                                    placeholder="e.g. Damascus St"
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-gray-700 dark:text-gray-300">Amount (SAR)</label>
                                <input
                                    type="number"
                                    className="w-full p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent dark:text-white"
                                    value={newViolation.amount}
                                    onChange={e => setNewViolation({ ...newViolation, amount: parseInt(e.target.value) })}
                                />
                            </div>
                            <div className="flex gap-2 pt-4">
                                <button
                                    onClick={() => setShowAddModal(false)}
                                    className="flex-1 py-2 bg-gray-200 dark:bg-zinc-700 rounded text-gray-800 dark:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddViolation}
                                    className="flex-1 py-2 bg-primary text-white rounded font-bold"
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
