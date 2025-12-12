'use client';
import { useState } from 'react';

export default function TestSMSPage() {
    const [status, setStatus] = useState('');
    const [result, setResult] = useState<any>(null);

    const testSMS = async () => {
        setStatus('Sending...');
        try {
            const res = await fetch('/api/test-sms', {
                method: 'POST',
                body: JSON.stringify({ phone: 'test' })
            });
            const data = await res.json();
            setResult(data);
            setStatus(data.success ? 'Success!' : 'Failed');
        } catch (e: any) {
            setStatus('Error: ' + e.message);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">SMS Diagnostic Tool</h1>
            <button
                onClick={testSMS}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Send Test SMS
            </button>
            <div className="mt-4">
                <p>Status: {status}</p>
                <pre className="bg-gray-100 p-4 mt-2 rounded overflow-auto">
                    {JSON.stringify(result, null, 2)}
                </pre>
            </div>
        </div>
    );
}
