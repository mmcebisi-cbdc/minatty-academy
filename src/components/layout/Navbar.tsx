'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20"> {/* Increased height for logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative h-12 w-12">
                                <Image
                                    src="/images/logo.png"
                                    alt="Minatty Academy Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-2xl font-bold text-secondary hidden sm:block">Minatty Academy</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/about" className="text-slate-600 hover:text-primary font-medium transition">
                            About
                        </Link>
                        <div className="relative group">
                            <button className="text-slate-600 hover:text-primary font-medium transition flex items-center">
                                Programs
                            </button>
                            {/* Dropdown would go here */}
                        </div>
                        <Link href="/contact" className="text-slate-600 hover:text-primary font-medium transition">
                            Contact
                        </Link>
                        <div className="flex items-center gap-4 ml-4">
                            <Link href="/login" className="text-secondary font-bold hover:text-primary transition">
                                Login
                            </Link>
                            <Link href="/enrol" className="bg-primary hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full transition transform hover:scale-105 shadow-md">
                                Enrol Now
                            </Link>
                        </div>
                    </div>

                    {/* Mobile button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-600 hover:text-secondary focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <Link href="/about" className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">
                            About
                        </Link>
                        <Link href="/programs" className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">
                            Programs
                        </Link>
                        <Link href="/contact" className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">
                            Contact
                        </Link>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
                            <Link href="/login" className="block w-full text-center px-4 py-2 text-secondary font-bold border border-slate-200 rounded-lg">
                                Login
                            </Link>
                            <Link href="/enrol" className="block w-full text-center px-4 py-2 bg-primary text-white font-bold rounded-lg shadow-sm">
                                Enrol Now
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
