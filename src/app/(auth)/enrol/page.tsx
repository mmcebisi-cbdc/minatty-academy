'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EnrolPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        grade: '8', // Default
        curriculum: 'CAPS', // Default
        parentName: '',
        parentEmail: '',
        parentPhone: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    role: 'student',
                    grade: formData.grade,
                    curriculum: formData.curriculum,
                    parentEmail: formData.parentEmail // We'll just store email for now in core User model
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Enrolment failed');

            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-red-600 max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Student Enrolment</h1>
                <p className="text-slate-500">Join Minatty Academy today</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Personal Details */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Learner Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                            <input
                                name="name"
                                required
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500"
                                placeholder="John Doe"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500"
                                placeholder="student@example.com"
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Create Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500"
                            placeholder="••••••••"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Academic Details */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Academic Selection</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Grade</label>
                            <select
                                name="grade"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500 bg-white"
                                onChange={handleChange}
                                value={formData.grade}
                            >
                                {[8, 9, 10, 11, 12].map(g => <option key={g} value={g}>Grade {g}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Curriculum</label>
                            <select
                                name="curriculum"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500 bg-white"
                                onChange={handleChange}
                                value={formData.curriculum}
                            >
                                <option value="CAPS">CAPS</option>
                                <option value="IEB">IEB</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Parent Details */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Parent/Guardian Info</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Guardian Name</label>
                            <input
                                name="parentName"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Guardian Email</label>
                            <input
                                type="email"
                                name="parentEmail"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-red-500"
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition transform hover:scale-[1.01] shadow-md"
                >
                    {loading ? 'Processing Enrolment...' : 'Complete Enrolment'}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
                Already enrolled?{' '}
                <Link href="/login" className="text-blue-600 font-bold hover:underline">
                    Sign In
                </Link>
            </div>
        </div>
    );
}
