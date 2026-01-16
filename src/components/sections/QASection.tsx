'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "How does online schooling work at Minatty Academy?",
        answer: "Our online schooling offers a flexible yet structured learning environment. Students access live classes, recorded lessons, and interactive content through our portal. We follow the CAPS and IEB curricula, ensuring students are prepared for national exams."
    },
    {
        question: "Is Minatty Academy accredited?",
        answer: "Yes, we are fully compliant with South African Department of Basic Education requirements and offer both CAPS (NSC) and IEB curricula."
    },
    {
        question: "What technology do I need?",
        answer: "You need a reliable computer or laptop, a stable internet connection, and a headset with a microphone. Our platform is accessible via standard web browsers."
    },
    {
        question: "Can I interact with teachers?",
        answer: "Absolutely! We prioritize interaction. Students can ask questions during live classes, join Q&A sessions, and contact teachers directly through the platform."
    }
];

export default function QASection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-16 px-6 bg-white">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center text-secondary mb-12">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
                            <button
                                className="w-full flex justify-between items-center p-6 bg-slate-50 hover:bg-slate-100 transition text-left"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="text-lg font-semibold text-secondary">{faq.question}</span>
                                {openIndex === index ? (
                                    <Minus className="text-primary" />
                                ) : (
                                    <Plus className="text-primary" />
                                )}
                            </button>
                            {openIndex === index && (
                                <div className="p-6 bg-white text-slate-600 border-t border-slate-100">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
