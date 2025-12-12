'use client';

import { useState } from 'react';

export default function TestDelegationPage() {
    const [delegationLink, setDelegationLink] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCopyLink = async (link: string) => {
        try {
            // Try modern clipboard API first
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(link);
                alert('Link copied to clipboard!');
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

                try {
                    document.execCommand('copy');
                    alert('Link copied to clipboard!');
                } catch (err) {
                    console.error('Fallback copy failed:', err);
                    prompt('Copy this link:', link);
                } finally {
                    document.body.removeChild(textArea);
                }
            }
        } catch (error) {
            console.error('Error copying to clipboard:', error);
            prompt('Copy this link:', link);
        }
    };

    const createDelegation = async (service: string) => {
        setLoading(true);
        try {
            const expiresAt = new Date();
            expiresAt.setHours(expiresAt.getHours() + 24);

            const response = await fetch('/api/haris/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: '1234567890',
                    service,
                    officeName: 'Test Company',
                    officeNumber: '12345',
                    expiresAt: expiresAt.toISOString(),
                    usageLimit: 'multiple'
                })
            });

            const data = await response.json();
            if (data.token) {
                const link = `${window.location.origin}/haris/access/${data.token}`;
                setDelegationLink(link);
            }
        } catch (error) {
            console.error('Error creating delegation:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 py-12">
            <div className="container-custom max-w-2xl">
                <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        Test Delegation Links
                    </h1>

                    <div className="space-y-4 mb-8">
                        <button
                            onClick={() => createDelegation('passport-renewal')}
                            disabled={loading}
                            className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors disabled:opacity-50"
                        >
                            Create Passport Renewal Delegation
                        </button>

                        <button
                            onClick={() => createDelegation('traffic-violations')}
                            disabled={loading}
                            className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors disabled:opacity-50"
                        >
                            Create Traffic Violations Delegation
                        </button>
                    </div>

                    {delegationLink && (
                        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                            <h3 className="font-bold text-green-900 dark:text-green-300 mb-2">
                                Delegation Link Created!
                            </h3>
                            <p className="text-sm text-green-800 dark:text-green-400 mb-4 break-all">
                                {delegationLink}
                            </p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => window.open(delegationLink, '_blank')}
                                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors"
                                >
                                    Open Link
                                </button>
                                <button
                                    onClick={() => handleCopyLink(delegationLink)}
                                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg transition-colors"
                                >
                                    Copy Link
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                        <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">
                            Testing Instructions
                        </h3>
                        <ol className="text-sm text-blue-800 dark:text-blue-400 space-y-2 list-decimal list-inside">
                            <li>Click one of the buttons above to create a delegation link</li>
                            <li>Open the generated link in a new tab</li>
                            <li>Click "Access Service" on the delegation page</li>
                            <li>Verify you can access the authorized service</li>
                            <li>Try navigating to a different service - should see "Access Denied"</li>
                            <li>Try navigating to /dashboard - should redirect back to authorized service</li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
}
