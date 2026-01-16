'use client';

import { Star } from 'lucide-react';

const reviews = [
    {
        name: "Sarah M.",
        role: "Grade 10 Parent",
        content: "Minatty Academy has transformed my daughter's learning experience. The teachers are supportive and the flexibility is amazing.",
        rating: 5
    },
    {
        name: "David K.",
        role: "Grade 12 Student",
        content: "The CAPS curriculum support helped me improve my marks significantly. The live classes are very engaging.",
        rating: 5
    },
    {
        name: "Lerato P.",
        role: "Grade 9 Parent",
        content: "Affordable, high-quality education. I love how I can track my son's progress in real-time.",
        rating: 4
    }
];

export default function ReviewSection() {
    return (
        <section className="py-16 px-6 bg-muted">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center text-secondary mb-12">What Our Community Says</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={20}
                                        className={i < review.rating ? "text-primary fill-primary" : "text-slate-300"}
                                    />
                                ))}
                            </div>
                            <p className="text-slate-600 mb-6 italic">"{review.content}"</p>
                            <div>
                                <p className="font-bold text-secondary">{review.name}</p>
                                <p className="text-sm text-slate-500">{review.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
