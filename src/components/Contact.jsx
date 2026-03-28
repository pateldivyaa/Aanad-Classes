import { Clock, Mail, MapPin, MessageCircle, Phone, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const phones = [
    { label: 'Anand Sir', num: '9879730210' },
    { label: 'Harshad Sir', num: '9898421992' },
    { label: 'Office', num: '9974283879' },
  ];

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Anand International Pre School & Anand Classes, Vastral, Ahmedabad');

  const inputClass =
    'w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-gray-900 shadow-sm placeholder:text-gray-400 transition-all focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20';

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-primary/[0.03] to-gray-50" />
      <div className="pointer-events-none absolute top-10 right-0 h-96 w-96 rounded-full bg-gradient-to-bl from-secondary/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-80 w-80 rounded-full bg-gradient-to-tr from-primary/15 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/10">
              <Sparkles size={18} className="text-secondary" />
              <span>Admissions & enquiries</span>
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Let’s talk about
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                the right batch for you
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Call, visit, or send a message — we’ll help with timings, medium, and course fit for your child.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {['Same-day callbacks', 'Visit any branch', 'Counselling support'].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative flex-1 overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#35327a] to-primary p-8 text-white shadow-xl ring-1 ring-primary/20 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary/25 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
              <div className="relative">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-white/15 p-2 ring-1 ring-white/20">
                    <img src="/image.png" alt="" className="h-12 w-12 rounded-lg object-contain" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Anand Classes</p>
                    <p className="mt-1 text-xl font-extrabold leading-snug">We reply fast during office hours.</p>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {phones.map(({ label, num }) => (
                    <a
                      key={num}
                      href={`tel:${num}`}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3.5 ring-1 ring-white/15 transition-colors hover:bg-white/15"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                          <Phone size={18} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">{label}</p>
                          <p className="font-bold tabular-nums">{num}</p>
                        </div>
                      </div>
                      <MessageCircle size={18} className="shrink-0 text-accent opacity-90" />
                    </a>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-black/15 p-4 ring-1 ring-white/10">
                  <div className="flex gap-3">
                    <MapPin className="shrink-0 text-accent" size={20} />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Address</p>
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-white/95">
                        Anand International Pre School & Anand Classes
                        <br />
                        Vastral, Ahmedabad, Gujarat
                      </p>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex text-sm font-bold text-accent underline-offset-4 hover:underline"
                      >
                        Open in Google Maps
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                  <Mail className="shrink-0 text-accent" size={20} />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Email</p>
                    <a
                      href="mailto:info@anandclasses.com"
                      className="mt-1 inline-block text-sm font-bold text-white hover:text-accent transition-colors"
                    >
                      info@anandclasses.com
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-accent">
                    <Clock size={22} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Office hours</p>
                    <p className="mt-0.5 text-sm font-semibold">Mon – Sat · 8:00 AM – 8:00 PM</p>
                    <p className="text-sm text-white/80">Sunday · Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-1 shadow-xl">
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/35 via-secondary/25 to-accent/35 opacity-90 blur-[2px]" />
              <div className="relative overflow-hidden rounded-[1.35rem] bg-white ring-1 ring-gray-100">
                <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-6 py-6 md:px-8">
                  <h3 className="text-xl font-extrabold text-gray-900">Send us a message</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Share your class, medium, and preferred branch — we’ll get back to you.
                  </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5 p-6 md:p-8">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-gray-800">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="Student / parent name"
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-gray-800">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="you@email.com"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-sm font-bold text-gray-800">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="10-digit mobile number"
                      autoComplete="tel"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-gray-800">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className={`${inputClass} min-h-[140px] resize-y`}
                      placeholder="Class, board, preferred timings, or questions…"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-[#35327a] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <Send size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    Send message
                  </button>
                  <p className="text-center text-xs text-gray-500">
                    By submitting, you agree to be contacted regarding admissions and course information.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-14 h-1.5 w-full max-w-3xl mx-auto rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-90" />
      </div>
    </section>
  );
}

export default Contact;
