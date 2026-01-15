
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Minatty Academy
              <span className="block text-red-500 text-3xl md:text-5xl mt-2">Online High School</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              Premium CAPS & IEB Curriculum for Grades 8-12. Experience the future of education with live classes, interactive content, and personalized tracking.
            </p>
            <div className="flex gap-4">
              <Link href="/enrol" className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition">
                Enrol Now
              </Link>
              <Link href="/about" className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-3 px-8 rounded-lg transition">
                Learn More
              </Link>
            </div>
          </div>
          {/* Hero Image Placeholder */}
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
            <div className="w-full h-64 md:h-96 bg-blue-800/50 rounded-xl flex items-center justify-center border-2 border-dashed border-blue-400">
              <p className="text-blue-200">Hero Image: Students Learning Online</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Choose Your Curriculum</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-600">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">CAPS Curriculum</h3>
            <p className="text-slate-600 mb-6">The standard South African curriculum, ensuring compliance with national standards and seamless integration with public universities.</p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 mb-6">
              <li>Grade 8 - 12</li>
              <li>National Senior Certificate (NSC)</li>
              <li>Comprehensive Subject Choice</li>
            </ul>
            <Link href="/curriculum/caps" className="text-blue-600 font-bold hover:underline">View CAPS Subjects &rarr;</Link>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-red-600">
            <h3 className="text-2xl font-bold text-red-900 mb-4">IEB Curriculum</h3>
            <p className="text-slate-600 mb-6">Independent Examinations Board standard, focused on critical thinking and preparing learners for global opportunities.</p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 mb-6">
              <li>Grade 8 - 12</li>
              <li>Internationally Benchmarked</li>
              <li>Advanced Assessment Methods</li>
            </ul>
            <Link href="/curriculum/ieb" className="text-red-600 font-bold hover:underline">View IEB Subjects &rarr;</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
