'use client';

import { useLanguage } from '../../context/LanguageContext';

export default function ActiveServices() {
    const { t } = useLanguage();

    const activities = [
        { titleKey: 'activity.drivingLicense', statusKey: 'activity.ready', date: '23 Nov 2025', typeKey: 'activity.traffic' },
        { titleKey: 'activity.familyVisa', statusKey: 'activity.processing', date: '20 Nov 2025', typeKey: 'activity.passport' },
        { titleKey: 'activity.addressUpdate', statusKey: 'activity.completed', date: '15 Nov 2025', typeKey: 'activity.civil' },
    ];

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-zinc-700 flex justify-between items-center">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{t('dashboard.recentActivities')}</h3>
                <button className="text-sm text-primary hover:text-primary-hover font-medium">{t('dashboard.viewAll')}</button>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-zinc-700">
                {activities.map((item, index) => {
                    const status = t(item.statusKey);
                    return (
                        <div key={index} className="p-4 hover:bg-gray-50 dark:hover:bg-zinc-700/50 transition-colors flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`w-2 h-2 rounded-full ${item.statusKey === 'activity.completed' ? 'bg-green-500' :
                                        item.statusKey === 'activity.processing' ? 'bg-yellow-500' : 'bg-blue-500'
                                    }`}></div>
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">{t(item.titleKey)}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{t(item.typeKey)} • {item.date}</p>
                                </div>
                            </div>
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${item.statusKey === 'activity.completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                    item.statusKey === 'activity.processing' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                }`}>
                                {status}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
