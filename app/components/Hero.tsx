'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

const SERVICES = [
    { id: 'passport', titleEn: 'Passport Renewal', titleAr: 'تجديد الجواز', url: '/services/passport-renewal', keywords: ['passport', 'renewal', 'جواز', 'تجديد'] },
    { id: 'traffic', titleEn: 'Traffic Violations', titleAr: 'المخالفات المرورية', url: '/services/traffic-violations', keywords: ['traffic', 'violation', 'fine', 'مرور', 'مخالفات', 'مخالفة'] },
    { id: 'civil', titleEn: 'Civil Affairs', titleAr: 'الأحوال المدنية', url: '/services/civil-affairs', keywords: ['civil', 'affairs', 'id', 'card', 'أحوال', 'احوال', 'هوية', 'بطاقة'] },
    { id: 'education', titleEn: 'Education Services', titleAr: 'الخدمات التعليمية', url: '/services/education', keywords: ['education', 'school', 'university', 'degree', 'تعليم', 'مدرسة', 'جامعة', 'شهادة'] },
    { id: 'haris', titleEn: 'Haris Delegation', titleAr: 'خدمة حريص', url: '/services/haris', keywords: ['haris', 'delegation', 'authorization', 'حريص', 'تفويض', 'وكالة'] },
];

export default function Hero() {
    const { t, language } = useLanguage();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<typeof SERVICES>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim().length > 0) {
            const lowerQuery = query.toLowerCase();
            const filtered = SERVICES.filter(service =>
                service.keywords.some(k => k.includes(lowerQuery)) ||
                service.titleEn.toLowerCase().includes(lowerQuery) ||
                service.titleAr.includes(lowerQuery)
            );
            setSuggestions(filtered);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const handleSearch = (url?: string) => {
        if (url) {
            router.push(url);
            return;
        }

        if (!searchQuery.trim()) return;

        // Navigate to first suggestion if available, otherwise just refresh/fallback
        if (suggestions.length > 0) {
            router.push(suggestions[0].url);
        } else {
            // Fallback
            router.push('/dashboard');
        }
    };

    return (
        <section className="bg-gradient-to-br from-primary via-primary to-primary-hover text-white py-20 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
            </div>

            <div className="container-custom relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in">
                        {t('hero.title')}
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 text-white/90 animate-fade-in animate-delay-100">
                        {t('hero.subtitle')}
                    </p>

                    {/* Search Bar */}
                    <div className="flex gap-3 max-w-2xl mx-auto animate-fade-in-up animate-delay-200">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={handleSearchInput}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                onFocus={() => searchQuery.trim().length > 0 && setShowSuggestions(true)}
                                placeholder={t('hero.search')}
                                className="w-full px-6 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-accent/50 shadow-lg transition-all duration-300 hover:shadow-xl"
                            />

                            {/* Suggestions Dropdown */}
                            {showSuggestions && suggestions.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white text-gray-900 rounded-xl shadow-xl overflow-hidden z-50 animate-fade-in origin-top">
                                    {suggestions.map((service) => (
                                        <div
                                            key={service.id}
                                            onMouseDown={(e) => {
                                                e.preventDefault(); // Prevent input blur
                                                setSearchQuery(language === 'ar' ? service.titleAr : service.titleEn);
                                                handleSearch(service.url);
                                            }}
                                            className="p-4 hover:bg-gray-50 cursor-pointer flex justify-between items-center border-b border-gray-100 last:border-0 transition-colors"
                                        >
                                            <div className="flex flex-col text-start">
                                                <span className="font-bold text-primary">{language === 'ar' ? service.titleAr : service.titleEn}</span>
                                            </div>
                                            <span className="text-gray-400 text-sm transform rtl:rotate-180">↗</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => handleSearch()}
                            className="px-8 py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                        >
                            {t('hero.searchBtn')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
