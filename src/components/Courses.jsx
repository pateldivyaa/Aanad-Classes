import { ArrowRight, BookOpen, Check, GraduationCap, Languages, Sparkles } from 'lucide-react';

function Courses() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const courses = [
    {
      tag: 'Foundation',
      icon: BookOpen,
      title: 'Std 1st to 10th',
      subtitle: 'Strong basics for every grade',
      description:
        'All-subject support with regular tests, doubt sessions, and structured study material — built for clarity and confidence.',
      features: ['All subjects', 'Weekly tests', 'Doubt clearing', 'Printed notes'],
      theme: {
        bar: 'from-primary to-[#2f2c6a]',
        glow: 'from-primary/30',
        ring: 'ring-primary/15',
        btn: 'bg-primary hover:bg-[#35327a] text-white',
        iconBg: 'bg-primary text-white',
      },
    },
    {
      tag: 'Senior school',
      icon: GraduationCap,
      title: '11th & 12th',
      subtitle: 'Science & Commerce',
      description:
        'Board-focused teaching with competitive exam orientation, mocks, and career guidance when you need it.',
      features: ['Board prep', 'Competitive edge', 'Mock series', 'Career guidance'],
      theme: {
        bar: 'from-secondary to-orange-600',
        glow: 'from-secondary/35',
        ring: 'ring-secondary/20',
        btn: 'bg-secondary hover:bg-orange-600 text-white',
        iconBg: 'bg-secondary text-white',
      },
    },
    {
      tag: 'Your language',
      icon: Languages,
      title: 'Medium options',
      subtitle: 'Gujarati & English',
      description:
        'Learn in the medium that fits your school — with flexible batches and the same high standard of teaching.',
      features: ['Gujarati medium', 'English medium', 'Flexible batches', 'Same faculty quality'],
      theme: {
        bar: 'from-accent to-yellow-400',
        glow: 'from-accent/40',
        ring: 'ring-accent/30',
        btn: 'bg-primary hover:bg-[#35327a] text-white',
        iconBg: 'bg-accent text-primary',
      },
    },
  ];

  const FeaturedIcon = courses[0].icon;

  return (
    <section id="courses" className="relative py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50" />
      <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 h-72 w-[min(100%,56rem)] rounded-full bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/15 blur-3xl opacity-80" />
      <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-gradient-to-tl from-secondary/20 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/10">
              <Sparkles size={18} className="text-secondary" />
              <span>Programs & batches</span>
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Courses built for
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                real classroom results
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              From primary foundations to senior boards — pick the track that matches your goals. Every program
              includes mentoring, assessments, and material aligned with how we teach at Anand Classes.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            {['Small batches', 'Expert faculty', 'Regular tests'].map((label) => (
              <span
                key={label}
                className="inline-flex items-center rounded-full border border-gray-200 bg-white/90 px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm"
              >
                <span className="mr-2 h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <article className="lg:col-span-5 flex">
            <div className="relative flex flex-1 flex-col rounded-3xl bg-white p-1 shadow-xl ring-1 ring-gray-100">
              <div
                className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${courses[0].theme.glow} to-transparent opacity-90 blur-sm`}
              />
              <div className="relative flex flex-1 flex-col overflow-hidden rounded-[1.35rem] ring-1 ring-gray-100">
                <div
                  className={`relative px-8 pb-8 pt-10 text-white bg-gradient-to-br ${courses[0].theme.bar}`}
                >
                  <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                    {courses[0].tag}
                  </p>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-extrabold leading-tight">{courses[0].title}</h3>
                      <p className="mt-2 text-sm font-medium text-white/90">{courses[0].subtitle}</p>
                    </div>
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${courses[0].theme.iconBg} shadow-lg`}
                    >
                      <FeaturedIcon size={28} strokeWidth={2} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col bg-gradient-to-b from-gray-50/80 to-white px-8 pb-8 pt-6">
                  <p className="text-gray-600 leading-relaxed">{courses[0].description}</p>
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {courses[0].features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-medium text-gray-800 ring-1 ring-gray-100"
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-md transition-colors ${courses[0].theme.btn}`}
                  >
                    Enquire for this program
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="lg:col-span-7 grid gap-6 md:gap-8">
            {courses.slice(1).map((course) => {
              const Icon = course.icon;
              return (
                <article
                  key={course.title}
                  className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg ring-1 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${course.theme.ring}`}
                >
                  <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_220px] md:items-stretch">
                    <div className="p-8 md:p-9">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-600">
                          {course.tag}
                        </span>
                      </div>
                      <div className="mt-4 flex items-start gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md ${course.theme.iconBg}`}
                        >
                          <Icon size={24} strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900">{course.title}</h3>
                          <p className="mt-1 text-sm font-semibold text-secondary">{course.subtitle}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-gray-600 leading-relaxed">{course.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {course.features.map((f) => (
                          <span
                            key={f}
                            className="inline-flex items-center gap-1.5 rounded-full border border-gray-100 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700"
                          >
                            <Check size={14} className="text-secondary" />
                            {f}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={scrollToContact}
                        className={`mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-sm transition-colors ${course.theme.btn}`}
                      >
                        Get details
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>

                    <div
                      className={`relative min-h-[140px] md:min-h-full bg-gradient-to-br ${course.theme.bar} p-6 text-white md:flex md:flex-col md:justify-between`}
                    >
                      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_45%)]" />
                      <div className="relative">
                        <p className="text-xs font-bold uppercase tracking-widest text-white/75">Includes</p>
                        <p className="mt-2 text-lg font-extrabold leading-snug">
                          Mentoring + mocks + study plan
                        </p>
                      </div>
                      <div className="relative mt-6 md:mt-0 flex items-center gap-2 text-sm font-semibold text-white/95">
                        <Sparkles size={18} className="text-accent shrink-0" />
                        Same Anand Classes quality
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-12 md:mt-16 relative overflow-hidden rounded-3xl shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#35327a] to-primary" />
          <div className="pointer-events-none absolute -right-10 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-secondary/30 blur-3xl" />
          <div className="relative flex flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-9">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <Sparkles className="text-accent" size={24} />
              </div>
              <div>
                <p className="text-accent text-xs font-bold uppercase tracking-[0.2em]">Admissions</p>
                <p className="mt-1 text-xl md:text-2xl font-extrabold text-white">New batches starting soon</p>
                <p className="mt-1 text-sm text-white/85 max-w-xl">
                  Reserve a seat or ask for timings — we’ll help you pick the right batch and medium.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/10 transition-colors hover:bg-orange-600"
            >
              Contact to enroll
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-secondary via-accent to-secondary" />
        </div>
      </div>
    </section>
  );
}

export default Courses;
