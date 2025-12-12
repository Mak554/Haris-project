'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
    const { t } = useLanguage();

    const services = [
        { icon: '🚗', titleKey: 'services.traffic', descKey: 'services.traffic.desc', link: '/services/traffic-violations' },
        { icon: '✈️', titleKey: 'services.passport', descKey: 'services.passport.desc', link: '/services/passport-renewal' },
        { icon: '🛡️', titleKey: 'services.haris', descKey: 'services.haris.desc', link: '/services/haris' },
        { icon: '🏛️', titleKey: 'services.civil', descKey: 'services.civil.desc', link: '/services/civil-affairs' },
        { icon: '🎓', titleKey: 'services.education', descKey: 'services.education.desc', link: '/services/education' },
    ];

    const delays = ['animate-delay-100', 'animate-delay-200', 'animate-delay-300', 'animate-delay-100', 'animate-delay-200', 'animate-delay-300'];

    return (
        <section className="py-20 bg-gray-50 dark:bg-zinc-900">
            <div className="container-custom">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        {t('services.title')}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        {t('services.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const ServiceCard = (
                            <div
                                className={`bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-zinc-700 group hover:scale-105 hover:-translate-y-2 animate-fade-in-up ${delays[index]}`}
                            >
                                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                    {t(service.titleKey)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {t(service.descKey)}
                                </p>
                            </div>
                        );

                        return service.link ? (
                            <Link key={index} href={service.link}>
                                {ServiceCard}
                            </Link>
                        ) : (
                            <div key={index}>
                                {ServiceCard}
                            </div>
                        );
                    })}
                </div>

                <div className="text-center mt-12 animate-fade-in animate-delay-400">
                    <a href="#" className="inline-block px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                        {t('services.viewAll')}
                    </a>
                </div>
            </div>
        </section>
    );
}
