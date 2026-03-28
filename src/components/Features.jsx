import { ArrowRight, Eye, Sparkles, TrendingUp, UserCheck, Users } from 'lucide-react';

function Features() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: UserCheck,
      title: 'Experienced teachers',
      description:
        'Highly qualified faculty with years of classroom experience — clear explanations, patient doubt-solving, and consistent mentoring.',
      stat: '50+ mentors',
      theme: {
        card: 'from-primary/[0.08] via-white to-white',
        border: 'border-primary/15',
        iconWrap: 'bg-gradient-to-br from-primary to-[#2f2c6a] text-white shadow-lg shadow-primary/25',
        tag: 'bg-primary/10 text-primary',
        accent: 'text-primary',
      },
    },
    {
      icon: Users,
      title: 'Small batch size',
      description:
        'Limited students per batch so every learner gets room to ask, practise, and improve without getting lost in the crowd.',
      stat: 'Focused groups',
      theme: {
        card: 'from-secondary/[0.08] via-white to-white',
        border: 'border-secondary/20',
        iconWrap: 'bg-gradient-to-br from-secondary to-orange-600 text-white shadow-lg shadow-secondary/25',
        tag: 'bg-secondary/10 text-secondary',
        accent: 'text-secondary',
      },
    },
    {
      icon: Eye,
      title: 'Personal attention',
      description:
        'We track strengths and gaps — adapting pace and support so each student feels seen, not just taught.',
      stat: '1:1 guidance',
      theme: {
        card: 'from-accent/15 via-white to-white',
        border: 'border-accent/35',
        iconWrap: 'bg-gradient-to-br from-accent to-yellow-400 text-primary shadow-lg shadow-accent/30',
        tag: 'bg-accent/25 text-primary',
        accent: 'text-primary',
      },
    },
    {
      icon: TrendingUp,
      title: 'Result oriented',
      description:
        'Structured tests, feedback loops, and a proven track record — academics that translate into outcomes you can measure.',
      stat: 'Proven outcomes',
      theme: {
        card: 'from-primary/[0.06] via-secondary/[0.04] to-white',
        border: 'border-primary/10',
        iconWrap: 'bg-gradient-to-br from-primary via-primary to-secondary text-white shadow-lg',
        tag: 'bg-gradient-to-r from-primary/10 to-secondary/10 text-primary',
        accent: 'text-primary',
      },
    },
  ];

  const FeaturedIcon = features[0].icon;

  return (
    <section id="features" className="relative py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-primary/[0.03] to-white" />
      <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-gradient-to-bl from-secondary/15 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-72 w-72 rounded-full bg-gradient-to-tr from-primary/20 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/10">
              <Sparkles size={18} className="text-secondary" />
              <span>Why Anand Classes</span>
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Built for learning that
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                actually shows up in results
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-xl">
              Teaching, attention, and accountability — woven into how we run every batch. Here’s what stays
              constant across every class.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[#2a275f] p-8 text-white shadow-xl ring-1 ring-primary/20">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-secondary/30 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">At a glance</p>
                  <p className="mt-2 text-2xl font-extrabold leading-tight">
                    Mentors + structure + care — in every session.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Weekly tests', 'Doubt support', 'Progress checks'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold ring-1 ring-white/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-16 grid gap-5 md:gap-6 lg:grid-cols-12 lg:grid-rows-3">
          <article
            className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-8 shadow-lg ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-5 lg:row-span-3 ${features[0].theme.card} ${features[0].theme.border}`}
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_20%_0%,rgba(63,60,140,0.12),transparent_45%)]" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${features[0].theme.iconWrap}`}
                >
                  <FeaturedIcon size={28} strokeWidth={2} />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${features[0].theme.tag}`}
                >
                  {features[0].stat}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-extrabold text-gray-900">{features[0].title}</h3>
              <p className="mt-3 flex-1 text-gray-600 leading-relaxed">{features[0].description}</p>
              <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary opacity-80" />
            </div>
          </article>

          {features.slice(1).map((f, idx) => {
            const Icon = f.icon;
            const rowPlacement =
              idx === 0 ? 'lg:col-start-6 lg:row-start-1' : idx === 1 ? 'lg:col-start-6 lg:row-start-2' : 'lg:col-start-6 lg:row-start-3';
            return (
              <article
                key={f.title}
                className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-7 md:p-8 shadow-md ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-7 ${rowPlacement} ${f.theme.card} ${f.theme.border}`}
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${f.theme.iconWrap}`}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-extrabold text-gray-900 capitalize">{f.title}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${f.theme.tag}`}
                      >
                        {f.stat}
                      </span>
                    </div>
                    <p className="mt-3 text-gray-600 leading-relaxed">{f.description}</p>
                  </div>
                </div>
                <div
                  className={`pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-70 transition-opacity group-hover:opacity-100 ${
                    idx === 0 ? 'from-secondary to-orange-400' : idx === 1 ? 'from-accent to-yellow-300' : 'from-primary to-secondary'
                  }`}
                />
              </article>
            );
          })}
        </div>

        <div className="mt-14 md:mt-16 relative overflow-hidden rounded-3xl shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-orange-500 to-secondary" />
          <div className="pointer-events-none absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
          <div className="relative flex flex-col gap-5 px-6 py-9 md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">Next step</p>
              <h3 className="mt-2 text-2xl md:text-3xl font-extrabold text-white">Ready to start your journey?</h3>
              <p className="mt-2 text-sm md:text-base text-white/90 max-w-xl">
                Join thousands of learners who’ve trained with Anand Classes — talk to us about batches, timings,
                and the right program.
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-primary shadow-lg transition-colors hover:bg-gray-50"
            >
              Get started today
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-primary via-accent to-primary" />
        </div>
      </div>
    </section>
  );
}

export default Features;
