
import Link from 'next/link';
import Image from 'next/image';
import QASection from '@/components/sections/QASection';
import ReviewSection from '@/components/sections/ReviewSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Hero Section */}
      <section className="relative bg-white py-12 md:py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-8 relative z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-secondary">
              Unlock Your <br />
              <span className="text-primary">Potential</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-lg">
              Experience the future of high school education with Minatty Academy.
              Premium CAPS & IEB curriculums designed for the modern learner.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/enrol" className="bg-primary hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full transition transform hover:-translate-y-1 shadow-lg text-lg">
                Start Learning
              </Link>
              <Link href="/about" className="bg-slate-100 hover:bg-slate-200 text-secondary font-bold py-4 px-10 rounded-full transition text-lg">
                Learn More
              </Link>
            </div>
          </div>
          {/* Hero Image */}
          <div className="md:w-1/2 relative">
            <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl transform md:rotate-2 hover:rotate-0 transition duration-500">
              <Image
                src="/images/hero.png"
                alt="Happy confident students learning"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative blob or element could go here */}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full bg-slate-50 rounded-3xl my-10 relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="text-center mb-16 relative z-10">
          <h2 className="text-4xl font-bold text-secondary mb-4">Choose Your Path</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Flexible curriculums tailored to your future goals. Whether you choose CAPS or IEB, we support your journey to success.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition group">
            <div className="h-14 w-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <span className="text-3xl">🇿🇦</span>
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">CAPS Curriculum</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">The standard South African curriculum, ensuring compliance with national standards and seamless integration with public universities.</p>
            <ul className="space-y-3 text-slate-700 mb-8">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span>Grade 8 - 12</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span>National Senior Certificate</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span>Comprehensive Subject Choice</li>
            </ul>
            <Link href="/curriculum/caps" className="text-primary font-bold hover:text-orange-600 inline-flex items-center gap-2">View Subjects &rarr;</Link>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition group">
            <div className="h-14 w-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <span className="text-3xl">🌍</span>
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">IEB Curriculum</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">Independent Examinations Board standard, focused on critical thinking and preparing learners for global opportunities.</p>
            <ul className="space-y-3 text-slate-700 mb-8">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span>Grade 8 - 12</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span>Internationally Benchmarked</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span>Advanced Assessment</li>
            </ul>
            <Link href="/curriculum/ieb" className="text-primary font-bold hover:text-orange-600 inline-flex items-center gap-2">View Subjects &rarr;</Link>
          </div>
        </div>
      </section>

      {/* Feature / Image Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="/images/learning.png"
            alt="Student focused on online learning"
            fill
            className="object-cover"
          />
        </div>
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary">Learning That Adapts To <span className="text-primary">You</span></h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            No more rigid schedules. At Minatty Academy, you learn at your own pace with the support of expert teachers.
            Access high-quality resources, live lessons, and personalized feedback from anywhere in the world.
          </p>
          <Link href="/about" className="text-secondary font-bold border-b-2 border-primary hover:text-primary transition pb-1 inline-block">
            Discover Our Method
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <ReviewSection />

      {/* Q&A */}
      <QASection />
    </div>
  );
}
