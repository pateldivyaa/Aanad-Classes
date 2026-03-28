import { ArrowRight, Facebook, Instagram, Mail, MapPin, Phone, Sparkles, Youtube } from 'lucide-react';

function Footer() {
  const scrollTo = (sectionId) => (e) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'courses', label: 'Courses' },
    { id: 'features', label: 'Why us' },
    { id: 'branches', label: 'Branches' },
    { id: 'contact', label: 'Contact' },
  ];

  const phones = [
    { label: 'Office', num: '9974283879' },
    { label: 'Anand Sir', num: '9879730210' },
    { label: 'Harshad Sir', num: '9898421992' },
  ];

  return (
    <footer className="relative overflow-hidden">
      <div className="h-1.5 w-full bg-gradient-to-r from-secondary via-accent to-secondary" />

      <div className="relative bg-gradient-to-b from-[#2f2c68] via-primary to-[#1a1838] text-white">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-primary/40 blur-3xl opacity-60" />
        <div className="pointer-events-none absolute top-1/2 left-1/3 h-64 w-64 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 md:pt-16 md:pb-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/90 ring-1 ring-white/15">
                <Sparkles size={14} className="text-accent" />
                Since 2003
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="rounded-2xl bg-white p-2 shadow-lg ring-1 ring-white/20">
                  <img
                    src="/image.png"
                    alt="Anand Classes Logo"
                    className="h-14 w-14 rounded-xl object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight">Anand Classes</h3>
                  <p className="mt-1 text-sm font-medium text-white/75">
                    Anand International Pre School &amp; Anand Classes
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
                Quality coaching, personal attention, and a learning culture built for results — serving students
                across Vastral, Ahmedabad.
              </p>

              <button
                type="button"
                onClick={scrollTo('contact')}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-orange-600"
              >
                Enquire &amp; enroll
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-accent/90">Explore</h4>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 sm:max-w-md">
                {navLinks.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={scrollTo(id)}
                      className="group inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-white/85 transition-colors hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-secondary to-accent opacity-0 transition-opacity group-hover:opacity-100" />
                      <span className="relative">
                        {label}
                        <span className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-secondary to-accent transition-all duration-300 group-hover:w-full" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-accent/90">Reach us</h4>
              <ul className="mt-5 space-y-3">
                {phones.map(({ label, num }) => (
                  <li key={num}>
                    <a
                      href={`tel:${num}`}
                      className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <Phone size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-white/55">
                          {label}
                        </span>
                        <span className="font-bold tabular-nums text-white">{num}</span>
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="mailto:info@anandclasses.com"
                    className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-accent">
                      <Mail size={16} />
                    </span>
                    <span className="min-w-0 text-sm font-semibold text-white/90 break-all">
                      info@anandclasses.com
                    </span>
                  </a>
                </li>
                <li className="flex gap-3 rounded-2xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span className="text-sm font-medium leading-relaxed text-white/80">Vastral, Ahmedabad, Gujarat</span>
                </li>
              </ul>

              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-wider text-white/55">Follow</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { Icon: Facebook, label: 'Facebook', href: '#' },
                    { Icon: Instagram, label: 'Instagram', href: '#' },
                    { Icon: Youtube, label: 'YouTube', href: '#' },
                  ].map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15 transition-all hover:bg-secondary hover:ring-secondary/40 hover:scale-105"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-sm text-white/65">
                &copy; {new Date().getFullYear()} Anand International Pre School &amp; Anand Classes. All rights
                reserved.
              </p>
              <p className="max-w-xl text-right text-xs italic text-white/45 md:text-sm">
                &ldquo;There is no alternative to good quality, we produce it&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
