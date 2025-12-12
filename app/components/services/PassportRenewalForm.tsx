'use client';

import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function PassportRenewalForm() {
    const { t, language } = useLanguage();
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedBeneficiary, setSelectedBeneficiary] = useState('self');
    const [selectedDuration, setSelectedDuration] = useState('5');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [applicationId, setApplicationId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const beneficiaries = [
        { id: 'self', name: t('passport.self'), idNumber: '1012345678', expiry: '2028-05-15' },
        { id: 'dependent1', name: t('passport.dependent'), idNumber: '1098765432', expiry: '2026-03-20' },
    ];

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);

        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                alert(t('login.title')); // Or a more specific error key
                return;
            }

            const user = JSON.parse(userStr);

            // MOCK SUBMISSION
            await new Promise(resolve => setTimeout(resolve, 2000));

            const mockAppId = 'APP-' + Math.random().toString(36).substr(2, 9).toUpperCase();

            setApplicationId(mockAppId);
            setIsSubmitted(true);

        } catch (error) {
            console.error('Error submitting renewal:', error);
            alert(t('haris.error'));
        } finally {
            setIsSubmitting(false);
        }

    };

    if (isSubmitted) {
        return (
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 p-12 text-center">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('passport.success')}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8">{t('passport.successMsg')}</p>
                <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-lg p-6 mb-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-left">
                            <span className="text-gray-500 dark:text-gray-400">{t('passport.applicationId')}:</span>
                            <p className="font-bold text-gray-900 dark:text-white">{applicationId}</p>
                        </div>
                        <div className="text-left">
                            <span className="text-gray-500 dark:text-gray-400">{t('passport.estimatedCompletion')}:</span>
                            <p className="font-bold text-gray-900 dark:text-white">7-10 {t('passport.businessDays')}</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => window.location.href = '/dashboard'}
                    className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors"
                >
                    {t('passport.backToDashboard')}
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 overflow-hidden">
            {/* Progress Steps */}
            <div className="bg-gray-50 dark:bg-zinc-900/50 p-6 border-b border-gray-100 dark:border-zinc-700">
                <div className="flex items-center justify-between max-w-2xl mx-auto">
                    {[1, 2, 3].map((step) => (
                        <div key={step} className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${currentStep >= step
                                ? 'bg-primary text-white'
                                : 'bg-gray-200 dark:bg-zinc-700 text-gray-500 dark:text-gray-400'
                                }`}>
                                {step}
                            </div>
                            {step < 3 && (
                                <div className={`w-24 h-1 mx-2 ${currentStep > step ? 'bg-primary' : 'bg-gray-200 dark:bg-zinc-700'
                                    }`}></div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex justify-between max-w-2xl mx-auto mt-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>{t('passport.beneficiary')}</span>
                    <span>{t('passport.options')}</span>
                    <span>{t('passport.confirm')}</span>
                </div>
            </div>

            {/* Step Content */}
            <div className="p-8">
                {currentStep === 1 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('passport.selectBeneficiary')}</h3>
                        <div className="space-y-4">
                            {beneficiaries.map((person) => (
                                <label
                                    key={person.id}
                                    className={`block p-6 rounded-lg border-2 cursor-pointer transition-all ${selectedBeneficiary === person.id
                                        ? 'border-primary bg-primary/5'
                                        : 'border-gray-200 dark:border-zinc-700 hover:border-primary/50'
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="beneficiary"
                                        value={person.id}
                                        checked={selectedBeneficiary === person.id}
                                        onChange={(e) => setSelectedBeneficiary(e.target.value)}
                                        className="sr-only"
                                    />
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white">{person.name}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('passport.idNumber')}: {person.idNumber}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{t('passport.currentExpiry')}</p>
                                            <p className="font-medium text-gray-900 dark:text-white">{person.expiry}</p>
                                        </div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('passport.selectDuration')}</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <label
                                className={`p-8 rounded-lg border-2 cursor-pointer transition-all text-center ${selectedDuration === '5'
                                    ? 'border-primary bg-primary/5'
                                    : 'border-gray-200 dark:border-zinc-700 hover:border-primary/50'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="duration"
                                    value="5"
                                    checked={selectedDuration === '5'}
                                    onChange={(e) => setSelectedDuration(e.target.value)}
                                    className="sr-only"
                                />
                                <div className="text-4xl font-bold text-primary mb-2">5</div>
                                <div className="text-gray-600 dark:text-gray-400 mb-4">{t('passport.years')}</div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">300 {t('passport.sar')}</div>
                            </label>
                            <label
                                className={`p-8 rounded-lg border-2 cursor-pointer transition-all text-center ${selectedDuration === '10'
                                    ? 'border-primary bg-primary/5'
                                    : 'border-gray-200 dark:border-zinc-700 hover:border-primary/50'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="duration"
                                    value="10"
                                    checked={selectedDuration === '10'}
                                    onChange={(e) => setSelectedDuration(e.target.value)}
                                    className="sr-only"
                                />
                                <div className="text-4xl font-bold text-primary mb-2">10</div>
                                <div className="text-gray-600 dark:text-gray-400 mb-4">{t('passport.years')}</div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">500 {t('passport.sar')}</div>
                            </label>
                        </div>
                    </div>
                )}

                {currentStep === 3 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('passport.confirmDetails')}</h3>
                        <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-lg p-6 space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">{t('passport.beneficiary')}:</span>
                                <span className="font-bold text-gray-900 dark:text-white">
                                    {beneficiaries.find(b => b.id === selectedBeneficiary)?.name}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">{t('passport.idNumber')}:</span>
                                <span className="font-bold text-gray-900 dark:text-white">
                                    {beneficiaries.find(b => b.id === selectedBeneficiary)?.idNumber}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">{t('passport.renewalDuration')}:</span>
                                <span className="font-bold text-gray-900 dark:text-white">{selectedDuration} {t('passport.years')}</span>
                            </div>
                            <div className="flex justify-between pt-4 border-t border-gray-200 dark:border-zinc-700">
                                <span className="text-gray-500 dark:text-gray-400">{t('passport.totalAmount')}:</span>
                                <span className="text-2xl font-bold text-primary">{selectedDuration === '5' ? '300' : '500'} {t('passport.sar')}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-100 dark:border-zinc-700">
                    <button
                        onClick={handleBack}
                        disabled={currentStep === 1}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors ${currentStep === 1
                            ? 'bg-gray-100 dark:bg-zinc-700 text-gray-400 cursor-not-allowed'
                            : 'bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-zinc-600'
                            }`}
                    >
                        {t('passport.back')}
                    </button>
                    {currentStep < 3 ? (
                        <button
                            onClick={handleNext}
                            className="px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors"
                        >
                            {t('passport.next')}
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="px-6 py-3 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? t('passport.submitting') : t('passport.submit')}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
