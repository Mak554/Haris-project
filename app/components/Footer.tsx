import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-primary text-white py-16 mt-auto">
            <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Column 1: About */}
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                        <span className="text-xl font-bold">Absher Portal</span>
                    </div>
                    <p className="text-gray-200 text-sm max-w-md leading-relaxed">
                        The official e-services portal for the Kingdom of Saudi Arabia. Providing secure, efficient, and accessible government services for individuals, businesses, and government sectors.
                    </p>
                </div>

                {/* Column 2: Links */}
                <div>
                    <h4 className="font-bold mb-6 text-accent">Quick Links</h4>
                    <ul className="space-y-3 text-sm text-gray-200">
                        <li><Link href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">About Absher</Link></li>
                        <li><Link href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Terms of Use</Link></li>
                        <li><Link href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Column 3: Connect */}
                <div>
                    <h4 className="font-bold mb-6 text-accent">Connect With Us</h4>
                    <div className="flex gap-4">
                        {/* Social Placeholders */}
                        <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                            <span className="sr-only">Twitter</span>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                        </a>
                        <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                            <span className="sr-only">Facebook</span>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="container-custom mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-300">
                <p>&copy; {new Date().getFullYear()} Absher Portal. All rights reserved. (v2.1)</p>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-white transition-colors">Accessibility</Link>
                    <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                </div>
            </div>
        </footer>
    );
}
