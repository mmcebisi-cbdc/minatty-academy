export default function ContactPage() {
    return (
        <div className="bg-slate-50 min-h-screen py-20 px-6">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">

                <div className="space-y-8">
                    <h1 className="text-4xl font-bold text-slate-900">Get in Touch</h1>
                    <p className="text-lg text-slate-600">
                        Have questions about our curriculum or enrolment process? Our admissions team is here to help.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-slate-700">
                            <div className="font-bold w-24">Email:</div>
                            <div>admissions@minatty.co.za</div>
                        </div>
                        <div className="flex items-center gap-4 text-slate-700">
                            <div className="font-bold w-24">WhatsApp:</div>
                            <div>+27 12 345 6789</div>
                        </div>
                        <div className="flex items-center gap-4 text-slate-700">
                            <div className="font-bold w-24">Hours:</div>
                            <div>Mon - Fri, 08:00 - 17:00</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                            <input className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-blue-500" placeholder="Your Name" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                            <input className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-blue-500" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                            <textarea className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-blue-500 h-32" placeholder="How can we help?" />
                        </div>
                        <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">
                            Send Message
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}
