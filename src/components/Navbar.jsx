import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About',      to: 'about' },
  { label: 'Skills',     to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Projects',   to: 'projects' },
  { label: 'Services',   to: 'services' },
  { label: 'Contact',    to: 'contact' },
];

export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/90 backdrop-blur-lg shadow-lg shadow-black/40 border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <nav
          className="flex items-center justify-between h-16 sm:h-20"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="flex items-center gap-2 cursor-pointer group"
            aria-label="Go to top"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
              style={{ background: 'linear-gradient(135deg,#2563eb,#06b6d4)' }}
            >
              <Code2 size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg gradient-text hidden sm:block">KK.dev</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  spy={true}
                  activeClass="!text-blue-400"
                  className="nav-link px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer block transition-all duration-200"
                  aria-label={`Navigate to ${link.label} section`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Contact CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="hidden sm:block btn-primary text-sm px-5 py-2 cursor-pointer"
              id="nav-hire-me"
              aria-label="Go to contact section"
            >
              Hire Me
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-xl text-slate-400 hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle mobile menu"
              aria-expanded={isOpen}
              id="mobile-menu-toggle"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{   opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-dark-800/95 backdrop-blur-lg border-t border-white/5 overflow-hidden"
            id="mobile-nav"
          >
            <ul className="section-container py-4 flex flex-col gap-1" role="list">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-xl text-slate-300 hover:bg-white/5 hover:text-blue-400 font-medium transition-all duration-200 cursor-pointer"
                    aria-label={`Navigate to ${link.label}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsOpen(false)}
                  className="block btn-primary text-center text-sm cursor-pointer"
                >
                  Hire Me
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
