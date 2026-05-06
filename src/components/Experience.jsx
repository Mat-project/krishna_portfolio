import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Briefcase, ExternalLink, Calendar, MapPin, Award } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Frontend Developer',
    company: 'LuxorHolidayHomeStays',
    type: 'Freelance',
    location: 'Remote, India',
    period: 'Jul 2025 – Aug 2025',
    website: 'https://luxorholidayhomestays.com/',
    color: 'from-primary-500 to-accent-500',
    badge: 'Freelance',
    badgeColor: 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300',
    prize: '₹5,000 Project Prize',
    achievements: [
      'Deployed a production-ready booking platform with secure payment integration, database-backed persistence, analytics tracking, and cloud hosting.',
      'Implemented interactive frontend components and optimized layouts to enhance usability, accessibility, and ensure responsive design across multiple devices.',
      'Collaborated with the team to improve the user interface and booking experience, resulting in a high-quality final product.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'PostgreSQL', 'Cloud Hosting'],
  },
  {
    id: 2,
    role: 'Full Stack Developer Intern',
    company: 'KPR Institute of Engineering & Technology',
    type: 'Internship (via Host Organization)',
    location: 'Coimbatore, India',
    period: '2024',
    website: null,
    color: 'from-emerald-500 to-teal-500',
    badge: 'Internship',
    badgeColor: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
    prize: null,
    achievements: [
      'Selected for hands-on internship training in Full Stack Development, gaining practical exposure to modern technologies and industry practices.',
      'Implemented production-grade full-stack features across frontend, backend services, and databases.',
      'Assisted in developing and testing web application features, contributing to quality assurance processes.',
    ],
    tech: ['Java', 'JavaScript', 'PostgreSQL', 'HTML', 'Bootstrap'],
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="experience" className="py-24 bg-gray-50 dark:bg-dark-800" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-mono text-sm font-medium tracking-wider uppercase">
            03. Experience
          </span>
          <h2 className="section-title mt-2">
            Work <span className="gradient-text">History</span>
          </h2>
          <p className="section-subtitle">
            Real-world projects and internships that shaped my development philosophy.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="relative md:pl-20"
              >
                {/* Timeline dot */}
                <div className={`hidden md:flex absolute left-5 top-8 w-6 h-6 rounded-full bg-gradient-to-br ${exp.color} items-center justify-center shadow-lg z-10`}>
                  <Briefcase size={12} className="text-white" />
                </div>

                {/* Card */}
                <div className="card-glass p-6 sm:p-8 rounded-2xl hover:glow-border transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${exp.badgeColor}`}>
                          {exp.badge}
                        </span>
                        {exp.prize && (
                          <span className="text-xs px-2.5 py-1 rounded-lg font-medium bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 flex items-center gap-1">
                            <Award size={11} />
                            {exp.prize}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors duration-200">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-primary-600 dark:text-primary-400 font-semibold">{exp.company}</p>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-primary-500 transition-colors duration-200"
                            aria-label={`Visit ${exp.company} website`}
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1 text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={13} />
                        <span className="font-mono">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} flex-shrink-0`} />
                        {ach}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 rounded-lg font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
