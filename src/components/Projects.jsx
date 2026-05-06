import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ExternalLink, Cpu, Smartphone, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'AI Thumbnail Generator',
    subtitle: 'Flutter Mobile App',
    description:
      'A Flutter-based mobile application that leverages AI to help YouTube content creators instantly generate engaging, professional thumbnails — eliminating hours of manual design work.',
    icon: <Smartphone size={24} />,
    color: 'from-primary-500 to-accent-500',
    bgGlow: 'rgba(99,102,241,0.15)',
    category: 'AI + Mobile',
    status: 'Completed',
    statusColor: 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300',
    highlights: [
      'Integrated OpenAI API and Hugging Face models for automatic thumbnail generation based on user prompts',
      'Built multi-user platform with features to create, manage, and rate thumbnails',
      'Optimized workflow for efficient content management for YouTube creators',
      'Implemented real-time AI prompt-to-image pipeline with sub-5 second generation',
    ],
    tech: ['Flutter', 'Dart', 'OpenAI API', 'Hugging Face', 'Firebase'],
    github: 'https://github.com/KarthickKrishna-ait',
    live: null,
  },
  {
    id: 2,
    title: 'Crop Disease Detection',
    subtitle: 'AI-Powered Web App',
    description:
      'An AI-powered web application using deep learning to identify 15+ plant diseases across tomato, potato, and pepper crops with ~95% accuracy — helping farmers take immediate action.',
    icon: <Cpu size={24} />,
    color: 'from-emerald-500 to-teal-500',
    bgGlow: 'rgba(16,185,129,0.15)',
    category: 'AI + Web',
    status: 'Completed',
    statusColor: 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300',
    highlights: [
      'Developed CNN model with TensorFlow achieving ~95% disease detection accuracy across 15+ plant diseases',
      'Implemented real-time camera scanning via browser camera APIs for instant field-side diagnosis',
      'Built Flask REST API backend integrating deep learning model with treatment recommendation engine',
      'Provided disease insights, severity levels, and actionable treatment recommendations for farmers',
    ],
    tech: ['Python', 'Flask', 'TensorFlow', 'CNN', 'HTML', 'JavaScript', 'Browser Camera API'],
    github: 'https://github.com/KarthickKrishna-ait',
    live: null,
  },
  {
    id: 3,
    title: 'LuxorHolidayHomeStays',
    subtitle: 'Freelance Booking Platform',
    description:
      'A production-ready holiday home booking platform with secure payments, database persistence, analytics tracking, and cloud hosting — delivered as a freelance project earning a ₹5,000 prize.',
    icon: <Globe size={24} />,
    color: 'from-amber-500 to-orange-500',
    bgGlow: 'rgba(245,158,11,0.15)',
    category: 'Full-Stack Web',
    status: 'Live',
    statusColor: 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300',
    highlights: [
      'Deployed production-ready platform with secure payment integration and cloud hosting',
      'Implemented database-backed persistence and analytics tracking for business insights',
      'Built responsive, accessible UI with interactive components across all device sizes',
      'Awarded ₹5,000 project prize for quality and timely delivery',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'PostgreSQL', 'Cloud Hosting'],
    github: null,
    live: 'https://luxorholidayhomestays.com/',
  },
];

function ProjectCard({ project, index, inView }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="card-glass rounded-2xl overflow-hidden hover:glow-border transition-all duration-300 group flex flex-col"
      style={{ '--glow': project.bgGlow }}
    >
      {/* Card header with gradient */}
      <div className={`bg-gradient-to-r ${project.color} p-6 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20 bg-grid" />
        <div className="relative z-10 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl text-white">
              {project.icon}
            </div>
            <div>
              <h3 className="text-white font-bold text-lg leading-tight">{project.title}</h3>
              <p className="text-white/70 text-sm">{project.subtitle}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-xs px-2.5 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium">
              {project.category}
            </span>
            <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${project.statusColor}`}>
              {project.status}
            </span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Highlights */}
        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2 mb-4 overflow-hidden"
            >
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color} flex-shrink-0`} />
                  {h}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 font-medium mb-4 transition-colors duration-200"
          aria-expanded={expanded}
          id={`project-expand-${project.id}`}
        >
          {expanded ? (
            <>Show Less <ChevronUp size={14} /></>
          ) : (
            <>View Details <ChevronDown size={14} /></>
          )}
        </button>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 rounded-md font-mono"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/20 rounded-xl hover:border-primary-500 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200 hover:scale-105"
              aria-label={`View ${project.title} on GitHub`}
              id={`project-github-${project.id}`}
            >
              <FaGithub size={16} />
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r ${project.color} rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105`}
              aria-label={`View ${project.title} live demo`}
              id={`project-live-${project.id}`}
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="py-24 bg-white dark:bg-dark-900" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-mono text-sm font-medium tracking-wider uppercase">
            04. Projects
          </span>
          <h2 className="section-title mt-2">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle">
            From AI-powered mobile apps to full-stack web platforms — here's what I've created.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
