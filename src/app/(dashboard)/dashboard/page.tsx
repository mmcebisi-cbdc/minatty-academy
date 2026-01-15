
export default function DashboardHome() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Welcome back, get ready to learn!</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700">Current Average</h3>
                        <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">+2.4%</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-900">78%</p>
                    <p className="text-sm text-slate-500 mt-1">Across 6 Subjects</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700">Assignments Due</h3>
                        <span className="text-orange-600 bg-orange-50 px-2 py-1 rounded text-xs font-bold">Urgent</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-900">3</p>
                    <p className="text-sm text-slate-500 mt-1">Next due: Tomorrow, 2pm</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700">Attendance</h3>
                    </div>
                    <p className="text-3xl font-bold text-slate-900">95%</p>
                    <p className="text-sm text-slate-500 mt-1">Term 1</p>
                </div>
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Lessons */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800">Recent Lessons</h3>
                        <button className="text-blue-600 text-sm hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {[
                            { subject: 'Mathematics', title: 'Algebraic Expressions', time: '2 hours ago', color: 'bg-blue-500' },
                            { subject: 'Physical Sciences', title: 'Newton\'s Laws', time: 'Yesterday', color: 'bg-red-500' },
                            { subject: 'English', title: 'Poetry Analysis', time: '2 days ago', color: 'bg-yellow-500' },
                        ].map((lesson, i) => (
                            <div key={i} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition">
                                <div className={`w-10 h-10 rounded-lg ${lesson.color} flex items-center justify-center text-white font-bold text-xs`}>
                                    {lesson.subject.substring(0, 2)}
                                </div>
                                <div>
                                    <h4 className="font-medium text-slate-900">{lesson.title}</h4>
                                    <p className="text-xs text-slate-500">{lesson.subject} • {lesson.time}</p>
                                </div>
                                <button className="ml-auto px-3 py-1 text-sm border border-slate-200 rounded hover:bg-white hover:border-slate-300">
                                    Review
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Schedule */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="font-bold text-slate-800">Upcoming Live Classes</h3>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="text-center w-12">
                                <span className="block text-xs font-bold text-slate-400">TODAY</span>
                                <span className="block text-xl font-bold text-slate-900">14:00</span>
                            </div>
                            <div className="flex-1 bg-blue-50 p-3 rounded-lg border border-blue-100">
                                <h4 className="font-bold text-blue-900">Geography: Map Work</h4>
                                <p className="text-sm text-blue-700 mb-2">Mrs. Dlamini • Zoom</p>
                                <button className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded hover:bg-blue-700">Join Class</button>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="text-center w-12">
                                <span className="block text-xs font-bold text-slate-400">TOM</span>
                                <span className="block text-xl font-bold text-slate-900">09:00</span>
                            </div>
                            <div className="flex-1 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                <h4 className="font-bold text-slate-900">Life Orientation</h4>
                                <p className="text-sm text-slate-600">Mr. Naidoo • Google Meet</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
