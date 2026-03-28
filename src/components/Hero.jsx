import { ArrowRight, Sparkles } from 'lucide-react';

function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-24 md:pt-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10"></div>
      <div className="pointer-events-none absolute -top-20 -right-24 h-72 w-72 md:h-[420px] md:w-[420px] rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 md:h-[420px] md:w-[420px] rounded-full bg-gradient-to-tr from-secondary/30 to-primary/30 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white text-primary px-3 py-1.5 rounded-full font-semibold text-xs shadow-sm ring-1 ring-gray-100">
              <Sparkles size={16} className="text-secondary" />
              <span>Trusted Coaching • Since 2003</span>
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900">
              Excel in Studies with
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Anand Classes
              </span>
            </h1>
            <p className="mt-5 text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Personalized attention, proven results, and expert mentors for school and competitive exams. Build a strong foundation the right way.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={scrollToContact}
                className="group inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-white font-semibold shadow-sm hover:bg-secondary transition-colors duration-300"
              >
                Enroll Now
                <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('courses');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-primary ring-1 ring-primary/30 hover:bg-primary/5 transition-colors duration-300"
              >
                View Courses
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              <div className="rounded-xl bg-white/80 backdrop-blur p-4 text-center shadow-sm ring-1 ring-gray-100">
                <div className="text-2xl md:text-3xl font-extrabold text-gray-900">20k+</div>
                <div className="text-xs text-gray-600 mt-1">Students Taught</div>
              </div>
              <div className="rounded-xl bg-white/80 backdrop-blur p-4 text-center shadow-sm ring-1 ring-gray-100">
                <div className="text-2xl md:text-3xl font-extrabold text-gray-900">95%</div>
                <div className="text-xs text-gray-600 mt-1">Success Rate</div>
              </div>
              <div className="rounded-xl bg-white/80 backdrop-blur p-4 text-center shadow-sm ring-1 ring-gray-100">
                <div className="text-2xl md:text-3xl font-extrabold text-gray-900">50+</div>
                <div className="text-xs text-gray-600 mt-1">Expert Mentors</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-secondary/20 blur-xl"></div>
            <div className="relative rounded-3xl bg-gray-50 shadow-xl ring-1 ring-gray-100 overflow-hidden">
              <img
                src="/hero-flyer.png"
                alt="Anand Classes — English medium admissions, Std 1st to 12th, Science and Commerce, branch locations"
                className="w-full h-auto min-h-[280px] max-h-[520px] md:max-h-[560px] object-contain object-center bg-gradient-to-b from-white to-gray-50"
                onError={(e) => {
                  const el = e.currentTarget;
                  if (el.src.includes('hero-flyer')) {
                    el.src = '/image2.webp';
                  } else if (el.src.includes('image2.webp')) {
                    el.src = '/image.png';
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="bg-gradient-to-r from-primary to-secondary h-1 w-full"></div>
        <div className="bg-white h-12"></div>
      </div>
    </section>
  );
}

export default Hero;
