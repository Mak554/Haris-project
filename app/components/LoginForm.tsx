'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
    const [nationalId, setNationalId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // MOCK LOGIN FOR STATIC EXPORT
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

            // Simple mock validation (accept specific credentials or any for demo)
            if (nationalId === '1012345678' && password === 'password123') {
                const mockUser = {
                    id: nationalId,
                    name: "Mohammed Alkhateeb", // Demo Name
                    role: "user",
                    lastLogin: new Date().toISOString()
                };

                // Store user data in localStorage
                localStorage.setItem('user', JSON.stringify(mockUser));

                // Notify other components
                window.dispatchEvent(new Event('user-change'));

                // Redirect to dashboard
                router.push('/dashboard');
            } else {
                setError('Invalid credentials (Try ID: 1012345678, Pass: password123)');
                setIsLoading(false);
            }

        } catch (err) {
            setError('An error occurred. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-white dark:bg-zinc-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-zinc-700">
            {/* Header */}
            <div className="bg-primary p-6 text-center">
                <h2 className="text-2xl font-bold text-white mb-2">Login</h2>
                <p className="text-primary-foreground/80 text-sm text-gray-200">Access your personal dashboard</p>
            </div>

            {/* Form */}
            <div className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            National ID / Iqama Number
                        </label>
                        <input
                            type="text"
                            id="username"
                            value={nationalId}
                            onChange={(e) => setNationalId(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="e.g. 1012345678"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="rounded text-primary focus:ring-primary border-gray-300" />
                            <span className="text-gray-600 dark:text-gray-400">Remember me</span>
                        </label>
                        <Link href="#" className="text-primary hover:text-primary-hover font-medium">
                            Forgot Password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Logging in...' : 'Login'}
                    </button>

                    <div className="relative flex items-center justify-center my-4">
                        <div className="border-t border-gray-200 dark:border-zinc-700 w-full absolute"></div>
                        <span className="bg-white dark:bg-zinc-800 px-3 text-xs text-gray-500 relative">OR</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-haris-chat'))}
                        className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all transform active:scale-[0.98] flex justify-center items-center gap-2"
                    >
                        <span>خدمة حريص 🛡️</span>
                        <span>Haris Service</span>
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Don't have an account?{' '}
                        <Link href="#" className="text-accent hover:text-accent-hover font-bold">
                            Register New Account
                        </Link>
                    </p>
                </div>

                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-xs text-blue-800 dark:text-blue-400 font-medium mb-1">Demo Credentials:</p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">ID: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded">1012345678</code></p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">Password: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded">password123</code></p>
                </div>
            </div>
        </div>
    );
}
