
import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-1 mb-6">
                            <span className="text-xl font-bold text-white">Minatty Academy</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Empowering the next generation of leaders through accessible, premium online education.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6 text-blue-400">Programs</h4>
                        <ul className="space-y-4 text-slate-300 text-sm">
                            <li><Link href="/programs/caps" className="hover:text-white transition">CAPS Curriculum</Link></li>
                            <li><Link href="/programs/ieb" className="hover:text-white transition">IEB Curriculum</Link></li>
                            <li><Link href="/subjects" className="hover:text-white transition">Subjects</Link></li>
                            <li><Link href="/pricing" className="hover:text-white transition">Pricing & Fees</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6 text-blue-400">Support</h4>
                        <ul className="space-y-4 text-slate-300 text-sm">
                            <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition">FAQs</Link></li>
                            <li><Link href="/tech-check" className="hover:text-white transition">System Requirements</Link></li>
                            <li><Link href="/login" className="hover:text-white transition">Student Portal</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6 text-blue-400">Connect</h4>
                        <div className="flex gap-4 mb-6">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition">
                                <Twitter size={18} />
                            </a>
                        </div>
                        <p className="text-slate-500 text-xs">
                            &copy; {new Date().getFullYear()} Minatty Academy.
                        </p>
                    </div>
                </div>
                <div className="border-t border-slate-800 pt-8 text-center text-slate-600 text-xs">
                    Built with Love in South Africa.
                </div>
            </div>
        </footer>
    );
}
