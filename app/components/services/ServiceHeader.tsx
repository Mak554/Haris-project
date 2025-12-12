import Link from 'next/link';

interface ServiceHeaderProps {
    icon?: string;
    title: string;
    subtitle?: string;
    description?: string;
    breadcrumbs?: { label: string; href: string }[];
}

export default function ServiceHeader({ icon, title, subtitle, description, breadcrumbs }: ServiceHeaderProps) {
    return (
        <div className="bg-primary text-white py-12">
            <div className="container-custom">
                {/* Breadcrumbs */}
                {breadcrumbs && breadcrumbs.length > 0 && (
                    <nav className="flex items-center text-sm text-primary-foreground/80 mb-6 text-gray-300">
                        {breadcrumbs.map((crumb, index) => (
                            <div key={index} className="flex items-center">
                                {index > 0 && <span className="mx-2">/</span>}
                                {index === breadcrumbs.length - 1 ? (
                                    <span className="font-medium text-white">{crumb.label}</span>
                                ) : (
                                    <Link href={crumb.href} className="hover:text-white transition-colors">
                                        {crumb.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>
                )}

                {icon && <div className="text-6xl mb-4">{icon}</div>}
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
                <p className="text-lg text-gray-200 max-w-2xl">{subtitle || description}</p>
            </div>
        </div>
    );
}
