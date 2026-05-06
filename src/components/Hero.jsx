import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowDown, Download, Mail, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import resumePdf from '../assets/k.pdf';

const floatingBadges = [
  { label: 'React', emoji: '⚛️', delay: 0 },
  { label: 'Java', emoji: '☕', delay: 1 },
  { label: 'Flutter', emoji: '🐦', delay: 2 },
  { label: 'TensorFlow', emoji: '🧠', delay: 0.5 },
  { label: 'Flask', emoji: '🐍', delay: 1.5 },
  { label: 'PostgreSQL', emoji: '🐘', delay: 2.5 },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-dark-900"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-grid opacity-50 dark:opacity-100" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 dark:bg-primary-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 dark:bg-accent-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-600/5 dark:bg-primary-600/10 rounded-full blur-2xl" />
      </div>

      {/* Floating tech badges */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {floatingBadges.map((badge, i) => (
          <motion.div
            key={badge.label}
            className="absolute card-glass px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 rounded-lg"
            style={{
              top: `${15 + (i % 3) * 25}%`,
              left: i < 3 ? `${5 + i * 5}%` : 'auto',
              right: i >= 3 ? `${5 + (i - 3) * 5}%` : 'auto',
            }}
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: badge.delay,
              ease: 'easeInOut',
            }}
          >
            {badge.emoji} {badge.label}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 section-container text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 rounded-full text-green-600 dark:text-green-400 text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Open to opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black mb-4 leading-tight tracking-tight"
          >
            <span className="text-gray-900 dark:text-white">Karthick </span>
            <span className="gradient-text">Krishna</span>
          </motion.h1>

          {/* Title with typing effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Terminal size={20} className="text-primary-500" />
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 font-mono font-medium">
              Full-Stack Developer{' '}
              <span className="text-accent-500 dark:text-accent-400">&</span>{' '}
              AI Enthusiast
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Building intelligent, scalable software solutions — from AI-powered apps to 
            production-ready web platforms that make a real-world impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              to="projects"
              smooth={true}
              duration={600}
              offset={-80}
              className="btn-primary cursor-pointer flex items-center gap-2 text-base"
              id="cta-view-projects"
              aria-label="View my projects"
            >
              View My Work
              <ArrowDown size={18} />
            </Link>
            <a
              href={resumePdf}
              download="Karthick_Krishna_Resume.pdf"
              className="btn-outline flex items-center gap-2 text-base"
              id="cta-download-resume"
              aria-label="Download resume PDF"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="flex items-center justify-center gap-4"
          >
            <a
              href="https://github.com/KarthickKrishna-ait"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 card-glass rounded-xl text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 hover:scale-110"
              aria-label="GitHub profile"
              id="hero-github-link"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/ramji-b-613539308/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 card-glass rounded-xl text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn profile"
              id="hero-linkedin-link"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="mailto:vijimagi9006@gmail.com"
              className="p-3 card-glass rounded-xl text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 hover:scale-110"
              aria-label="Send email"
              id="hero-email-link"
            >
              <Mail size={22} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-600">
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
