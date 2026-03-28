import { ArrowRight, Building2, Clock, ExternalLink, MapPin, Navigation, Phone, Sparkles } from 'lucide-react';

function Branches() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const branches = [
    {
      name: 'Vastral Main Branch',
      location: 'Vastral, Ahmedabad',
      timing: 'Mon–Sat: 8:00 AM – 8:00 PM',
      contact: '9974283879',
      description: 'Our flagship centre with modern classrooms and a focused learning environment.',
      badge: 'Flagship',
      theme: {
        header: 'from-primary via-[#35327a] to-primary',
        glow: 'from-primary/30',
        ring: 'ring-primary/15',
        pill: 'bg-white/15 text-white ring-1 ring-white/25',
      },
    },
    {
      name: 'Vastral Branch 2',
      location: 'Vastral Circle, Ahmedabad',
      timing: 'Mon–Sat: 9:00 AM – 7:00 PM',
      contact: '9879730210',
      description: 'Close to Vastral Circle — easy to reach after school hours.',
      badge: 'Branch',
      theme: {
        header: 'from-secondary to-orange-600',
        glow: 'from-secondary/25',
        ring: 'ring-secondary/20',
        pill: 'bg-secondary/10 text-secondary',
      },
    },
    {
      name: 'Vastral Branch 3',
      location: 'Near Vastral BRTS, Ahmedabad',
      timing: 'Mon–Sat: 8:30 AM – 7:30 PM',
      contact: '9898421992',
      description: 'Walkable from the BRTS — ideal for students using public transport.',
      badge: 'Branch',
      theme: {
        header: 'from-accent to-yellow-400',
        glow: 'from-accent/30',
        ring: 'ring-accent/25',
        pill: 'bg-accent/30 text-primary',
      },
    },
  ];

  const mapsUrl = (query) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  const InfoRow = ({ icon: Icon, label, children }) => (
    <div className="flex gap-4 rounded-2xl bg-gray-50/90 px-4 py-3 ring-1 ring-gray-100">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
        <Icon size={18} className="text-secondary" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">{label}</p>
        <div className="mt-0.5 text-sm font-semibold text-gray-900">{children}</div>
      </div>
    </div>
  );

  const [flagship, ...rest] = branches;

  return (
    <section id="branches" className="relative py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-96 rounded-full bg-gradient-to-tl from-secondary/15 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/10">
              <Sparkles size={18} className="text-secondary" />
              <span>Visit us in Ahmedabad</span>
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Our branches —
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                three convenient locations
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Same teaching standards at every centre — pick the spot that fits your route, timing, and commute.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-gray-100">
              <Building2 size={20} className="text-primary" />
              <div>
                <p className="text-xs font-bold text-gray-500">Network</p>
                <p className="text-sm font-extrabold text-gray-900">3 centres • Vastral</p>
              </div>
            </div>
          </div>
        </div>

        <article
          className={`relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ${flagship.theme.ring}`}
        >
          <div
            className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${flagship.theme.glow} to-transparent blur-3xl`}
          />
          <div className={`relative grid gap-0 lg:grid-cols-12`}>
            <div
              className={`relative lg:col-span-5 px-8 py-10 md:px-10 md:py-12 text-white bg-gradient-to-br ${flagship.theme.header}`}
            >
              <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.35),transparent_50%)]" />
              <div className="relative">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${flagship.theme.pill}`}
                >
                  {flagship.badge}
                </span>
                <div className="mt-6 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                    <MapPin size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold leading-tight">{flagship.name}</h3>
                    <p className="mt-2 text-sm font-medium text-white/90">{flagship.location}</p>
                  </div>
                </div>
                <p className="mt-6 text-sm md:text-base leading-relaxed text-white/90">{flagship.description}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['Parking nearby', 'Doubts & tests', 'Regular batches'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-black/10 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/15"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-7 p-8 md:p-10 bg-gradient-to-b from-white to-gray-50/80">
              <div className="grid gap-3 sm:gap-4">
                <InfoRow icon={MapPin} label="Address">
                  {flagship.location}
                </InfoRow>
                <InfoRow icon={Clock} label="Timings">
                  {flagship.timing}
                </InfoRow>
                <InfoRow icon={Phone} label="Call">
                  <a href={`tel:${flagship.contact}`} className="hover:text-secondary transition-colors">
                    {flagship.contact}
                  </a>
                </InfoRow>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={mapsUrl(flagship.location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#35327a]"
                >
                  <Navigation size={18} />
                  Open in Maps
                  <ExternalLink size={16} className="opacity-80" />
                </a>
                <a
                  href={`tel:${flagship.contact}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 text-sm font-bold text-gray-900 shadow-sm transition-colors hover:border-secondary/40 hover:text-secondary"
                >
                  <Phone size={18} />
                  Call branch
                </a>
              </div>
            </div>
          </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-secondary via-accent to-secondary" />
        </article>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {rest.map((branch) => (
            <article
              key={branch.name}
              className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${branch.theme.ring}`}
            >
              <div
                className={`relative px-6 py-5 text-white bg-gradient-to-r ${branch.theme.header}`}
              >
                <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.35),transparent_45%)]" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        branch.theme.pill.includes('text-primary')
                          ? 'bg-primary/15 text-primary ring-1 ring-primary/20'
                          : 'bg-white/15 text-white ring-1 ring-white/25'
                      }`}
                    >
                      {branch.badge}
                    </span>
                    <h3 className="mt-3 text-xl font-extrabold leading-snug">{branch.name}</h3>
                    <p className="mt-1 text-sm font-medium text-white/90">{branch.location}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                    <Building2 size={22} />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-600 leading-relaxed">{branch.description}</p>
                <div className="mt-5 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-gray-800">
                    <Clock size={16} className="text-secondary shrink-0" />
                    <span className="font-semibold">{branch.timing}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-800">
                    <Phone size={16} className="text-secondary shrink-0" />
                    <a href={`tel:${branch.contact}`} className="font-bold hover:text-secondary transition-colors">
                      {branch.contact}
                    </a>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <a
                    href={mapsUrl(branch.location)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-white transition-colors hover:bg-[#35327a]"
                  >
                    Directions
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={`tel:${branch.contact}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 py-3 text-sm font-bold text-gray-900 transition-colors hover:border-secondary/40 hover:text-secondary"
                  >
                    Call
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 md:mt-16 relative overflow-hidden rounded-3xl shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#2a275f]" />
          <div className="pointer-events-none absolute -bottom-16 right-0 h-48 w-48 rounded-full bg-secondary/25 blur-3xl" />
          <div className="relative flex flex-col gap-5 px-6 py-9 md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Help choosing</p>
              <h3 className="mt-2 text-2xl md:text-3xl font-extrabold text-white">Not sure which branch suits you?</h3>
              <p className="mt-2 text-sm md:text-base text-white/85 max-w-xl">
                Message us with your area and class — we’ll suggest timings and the nearest centre.
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-orange-600"
            >
              Talk to us
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-secondary via-accent to-secondary" />
        </div>
      </div>
    </section>
  );
}

export default Branches;
