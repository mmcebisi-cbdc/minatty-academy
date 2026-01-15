export default function AboutPage() {
    return (
        <div className="bg-slate-50 min-h-screen py-20 px-6">
            <div className="max-w-4xl mx-auto bg-white p-12 rounded-2xl shadow-sm">
                <h1 className="text-4xl font-bold text-slate-900 mb-6">About Minatty Academy</h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                    Minatty Academy was founded with a single mission: to provide world-class education to every South African learner, regardless of their location.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                    We combine the best of traditional teaching methodologies with cutting-edge technology to create a learning environment that is engaging, effective, and accessible.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-12">
                    <div>
                        <h3 className="text-xl font-bold text-blue-900 mb-2">Our Vision</h3>
                        <p className="text-slate-600">To be the leading online high school in Africa, empowering students to achieve their full potential.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-red-900 mb-2">Our Values</h3>
                        <p className="text-slate-600">Excellence, Integrity, Innovation, and Inclusivity.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
