import { useState } from 'react';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'courses', label: 'Courses' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <img src="/image.png" alt="Anand Classes Logo" className="h-14 w-14 rounded-md ring-1 ring-gray-100 object-contain" />
            <div className="ml-3">
              <h1 className="text-xl font-extrabold tracking-tight text-primary">Anand Classes</h1>
              <p className="text-[11px] leading-4 text-gray-600">Quality coaching since 2003</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative font-medium text-gray-700 hover:text-secondary transition-colors duration-300 group"
              >
                <span>{item.label}</span>
                <span className="pointer-events-none absolute -bottom-1 left-1/2 h-[2px] w-0 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:left-0 group-hover:w-full"></span>
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="ml-2 inline-flex items-center rounded-full bg-primary px-4 py-2 text-white font-semibold shadow-sm hover:bg-secondary transition-colors duration-300"
              aria-label="Enroll now"
            >
              Enroll Now
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700" aria-label="Toggle menu">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur border-t border-gray-100">
          <div className="px-3 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-white font-semibold shadow-sm hover:bg-secondary transition-colors duration-300"
            >
              Enroll Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
