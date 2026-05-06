import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Award, ExternalLink, Calendar } from 'lucide-react';

const certificates = [
  {
    id: 1,
    title: 'Webinar World Record Certificate',
    issuer: 'World Record Authority',
    year: '2026',
    color: 'from-amber-500 to-yellow-500',
    bg: 'bg-amber-50 dark:bg-amber-500/10',
    border: 'border-amber-200 dark:border-amber-500/30',
    emoji: '🏆',
    description: 'Participated in a record-setting webinar event, earning an official world record certificate for contribution and participation.',
    link: '#',
  },
  {
    id: 2,
    title: 'Web Development BootCamp',
    issuer: 'BootCamp Authority',
    year: '2025',
    color: 'from-primary-500 to-accent-500',
    bg: 'bg-primary-50 dark:bg-primary-500/10',
    border: 'border-primary-200 dark:border-primary-500/30',
    emoji: '💻',
    description: 'Completed intensive web development bootcamp covering full-stack technologies, modern frameworks, and production deployment practices.',
    link: '#',
  },
];

const services = [
  {
    id: 1,
    icon: '🌐',
    title: 'Full-Stack Web Development',
    description: 'End-to-end web applications with responsive design, secure backends, and database integration. From concept to deployment.',
    items: ['React / HTML / JavaScript frontends', 'RESTful API & Flask backends', 'PostgreSQL database design', 'Cloud deployment & hosting'],
    color: 'from-primary-500 to-blue-500',
  },
  {
    id: 2,
    icon: '🧠',
    title: 'AI & ML Application Development',
    description: 'Building intelligent applications powered by machine learning models, computer vision, and third-party AI APIs.',
    items: ['TensorFlow / CNN model integration', 'OpenAI & Hugging Face API apps', 'Image classification & detection', 'AI-powered feature development'],
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 3,
    icon: '📱',
    title: 'Mobile App Development',
    description: 'Cross-platform mobile apps with Flutter that run natively on both iOS and Android with great user experiences.',
    items: ['Flutter / Dart development', 'Cross-platform iOS & Android', 'API integrations', 'App Store ready builds'],
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 4,
    icon: '💼',
    title: 'Freelance Consulting',
    description: 'Technical guidance and project scoping for startups and businesses looking to build or improve their digital presence.',
    items: ['Project architecture planning', 'Technology stack recommendations', 'Code review & optimization', 'UI/UX consultation'],
    color: 'from-emerald-500 to-teal-500',
  },
];

export default function CertificatesServices() {
  const { ref: certRef, inView: certInView } = useInView({ threshold: 0.1 });
  const { ref: servRef, inView: servInView } = useInView({ threshold: 0.1 });

  return (
    <>
      {/* Certificates */}
      <section id="certificates" className="py-24 bg-gray-50 dark:bg-dark-800" ref={certRef}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={certInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary-500 dark:text-primary-400 font-mono text-sm font-medium tracking-wider uppercase">
              05. Certificates
            </span>
            <h2 className="section-title mt-2">
              Recognized <span className="gradient-text">Achievements</span>
            </h2>
            <p className="section-subtitle">
              Credentials earned through dedication and continuous upskilling.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={certInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`card-glass p-6 rounded-2xl border ${cert.border} hover:glow-border transition-all duration-300 group`}
              >
                {/* Top */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 ${cert.bg} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                    {cert.emoji}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">{cert.title}</h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-xs text-gray-500 dark:text-gray-400">{cert.issuer}</span>
                      <span className="text-gray-300 dark:text-gray-600">·</span>
                      <span className={`text-xs flex items-center gap-1 font-medium bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                        <Calendar size={11} className="text-gray-400" />
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r ${cert.color} rounded-lg`}>
                    <Award size={13} className="text-white" />
                    <span className="text-xs font-semibold text-white">Certified</span>
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
                    aria-label={`View ${cert.title} certificate`}
                    id={`cert-link-${cert.id}`}
                  >
                    View Certificate
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-white dark:bg-dark-900" ref={servRef}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={servInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary-500 dark:text-primary-400 font-mono text-sm font-medium tracking-wider uppercase">
              06. Services
            </span>
            <h2 className="section-title mt-2">
              What I Can Do <span className="gradient-text">For You</span>
            </h2>
            <p className="section-subtitle">
              From ideation to deployment — I offer end-to-end development services tailored to your needs.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={servInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-glass p-6 rounded-2xl hover:glow-border transition-all duration-300 group"
                id={`service-card-${service.id}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-200 shadow-lg`}>
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">{service.title}</h3>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} flex-shrink-0`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
