import { Mail, Heart, Code2, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const navLinks = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Projects', to: 'projects' },
  { label: 'Services', to: 'services' },
  { label: 'Contact', to: 'contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-gray-100 dark:border-white/5" role="contentinfo">
      <div className="section-container py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span className="font-bold gradient-text text-lg">KK.dev</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Building intelligent, scalable software that makes a real-world impact.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 cursor-pointer transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Connect</h3>
            <div className="flex flex-col gap-2">
              <a
                href="https://github.com/KarthickKrishna-ait"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 group"
                aria-label="GitHub profile"
                id="footer-github"
              >
                <FaGithub size={15} className="group-hover:scale-110 transition-transform duration-200" />
                KarthickKrishna-ait
              </a>
              <a
                href="https://www.linkedin.com/in/ramji-b-613539308/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 group"
                aria-label="LinkedIn profile"
                id="footer-linkedin"
              >
                <FaLinkedin size={15} className="group-hover:scale-110 transition-transform duration-200" />
                LinkedIn Profile
              </a>
              <a
                href="mailto:vijimagi9006@gmail.com"
                className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 group"
                aria-label="Send email"
                id="footer-email"
              >
                <Mail size={15} className="group-hover:scale-110 transition-transform duration-200" />
                vijimagi9006@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-gray-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-1.5">
            © {year} Karthick Krishna M. Made with{' '}
            <Heart size={13} className="text-red-400 fill-red-400" />{' '}
            in India.
          </p>
          <Link
            to="hero"
            smooth={true}
            duration={600}
            className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 cursor-pointer"
            aria-label="Back to top"
            id="footer-back-to-top"
          >
            Back to top
            <ArrowUp size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
