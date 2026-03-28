import {
  Award,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';

function About() {
  const highlights = [
    {
      icon: Award,
      title: 'Two decades of trust',
      body: 'Anand International Pre School & Anand Classes — shaping futures in Ahmedabad since 2003.',
      accent: 'from-primary/15 to-primary/5',
      border: 'border-primary/20',
      iconBg: 'bg-primary text-white',
    },
    {
      icon: Target,
      title: 'Mission-driven coaching',
      body: 'Result-oriented teaching with personalised attention so every learner stays on track.',
      accent: 'from-secondary/20 to-secondary/5',
      border: 'border-secondary/25',
      iconBg: 'bg-secondary text-white',
    },
    {
      icon: Users,
      title: 'A learning community',
      body: 'Experienced faculty, small batches, and a supportive space where students thrive together.',
      accent: 'from-accent/30 to-accent/5',
      border: 'border-accent/40',
      iconBg: 'bg-accent text-primary',
    },
  ];

  const focusAreas = [
    { label: 'School curriculum', icon: BookOpen },
    { label: 'Competitive exams', icon: GraduationCap },
    { label: 'Foundation & concepts', icon: Sparkles },
  ];

  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-primary/[0.04] to-white" />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-gradient-to-bl from-primary/25 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-gradient-to-tr from-secondary/20 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/10">
              <Sparkles size={18} className="text-secondary" />
              <span>About Anand Classes</span>
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Where curiosity meets
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                structured excellence
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              We combine caring mentorship with disciplined academics — so students build confidence,
              clarity, and results that last.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {focusAreas.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-sm ring-1 ring-gray-100"
              >
                <Icon size={18} className="text-secondary shrink-0" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl bg-white p-1 shadow-xl ring-1 ring-gray-100">
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/40 opacity-90 blur-sm" />
              <div className="relative overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-primary/[0.08] via-white to-secondary/[0.12]">
                <div
                  className="absolute inset-0 opacity-[0.35]"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      0deg,
                      transparent,
                      transparent 11px,
                      rgba(63, 60, 140, 0.06) 11px,
                      rgba(63, 60, 140, 0.06) 12px
                    )`,
                  }}
                />
                <div className="relative p-8 md:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-primary/80">
                        Our classroom promise
                      </p>
                      <p className="mt-2 text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                        Teach. Mentor. Inspire.
                      </p>
                    </div>
                    <div className="shrink-0 rounded-2xl bg-white p-2 shadow-md ring-1 ring-gray-100">
                      <img
                        src="/image.png"
                        alt=""
                        className="h-14 w-14 rounded-lg object-contain"
                      />
                    </div>
                  </div>
                  <ul className="mt-8 space-y-4">
                    {[
                      'Small batches for doubt-solving & attention',
                      'Regular assessments & progress tracking',
                      'Faculty who invest in every student’s growth',
                    ].map((line) => (
                      <li key={line} className="flex gap-3 text-gray-700">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" />
                        <span className="leading-relaxed">{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 grid grid-cols-3 gap-3">
                    {[
                      { n: '20k+', l: 'Learners' },
                      { n: '95%', l: 'Success' },
                      { n: '50+', l: 'Mentors' },
                    ].map((s) => (
                      <div
                        key={s.l}
                        className="rounded-2xl bg-white/80 backdrop-blur px-2 py-4 text-center shadow-sm ring-1 ring-primary/10"
                      >
                        <div className="text-xl md:text-2xl font-extrabold text-gray-900">{s.n}</div>
                        <div className="text-[11px] md:text-xs font-medium text-gray-600 mt-0.5">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl border border-gray-100 bg-white/80 backdrop-blur p-8 md:p-10 shadow-sm ring-1 ring-gray-100/80">
              <p className="text-gray-700 text-lg leading-relaxed">
                Since <strong className="text-primary font-semibold">2003</strong>, we’ve been more than a
                coaching centre — we’re a partner in your child’s journey. From foundational concepts to
                competitive readiness, every lesson is designed to build understanding, not just scores.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-bold text-white shadow-md">
                  <HeartHandshake size={18} />
                  Student-first, always
                </div>
                <p className="text-sm text-gray-500 max-w-md">
                  Your goals shape our teaching — we adapt pace, style, and support to match each learner.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 md:gap-5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-b ${item.accent} ${item.border} p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg} shadow-md`}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-gray-900 leading-snug">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-20 relative rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#35327a] to-primary" />
          <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-secondary/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative px-6 py-12 md:px-12 md:py-14 lg:flex lg:items-center lg:gap-12">
            <div className="hidden lg:block shrink-0 w-1.5 self-stretch rounded-full bg-gradient-to-b from-secondary via-accent to-secondary opacity-90" />
            <div className="flex-1">
              <p className="text-accent font-bold text-sm uppercase tracking-[0.2em]">Our philosophy</p>
              <h3 className="mt-3 text-2xl md:text-3xl font-extrabold text-white leading-tight">
                Every student is unique — and deserves teaching that honours that.
              </h3>
              <p className="mt-5 text-base md:text-lg text-white/85 leading-relaxed max-w-3xl">
                Experienced faculty, focused batches, and a full curriculum come together so each learner
                gets the guidance they need — academically and personally. We don’t just deliver lessons;
                we mentor, motivate, and walk beside students toward their potential.
              </p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-secondary via-accent to-secondary" />
        </div>
      </div>
    </section>
  );
}

export default About;
