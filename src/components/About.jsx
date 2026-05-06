import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { GraduationCap, MapPin, Code2, Cpu, Users } from 'lucide-react';

const stats = [
  { value: '2+', label: 'Projects Built', icon: <Code2 size={20} /> },
  { value: '2', label: 'Certifications', icon: <GraduationCap size={20} /> },
  { value: '2', label: 'Work Experiences', icon: <Users size={20} /> },
  { value: '95%', label: 'AI Model Accuracy', icon: <Cpu size={20} /> },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-dark-800" ref={ref}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-mono text-sm font-medium tracking-wider uppercase">
            01. About
          </span>
          <h2 className="section-title mt-2">
            Crafting Code with{' '}
            <span className="gradient-text">Purpose</span>
          </h2>
          <p className="section-subtitle">
            A passionate developer blending logic and creativity to build impactful software solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Avatar card */}
            <div className="card-glass p-8 rounded-2xl glow-border">
              <div className="flex items-start gap-5 mb-6">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl font-black flex-shrink-0 shadow-lg" style={{background:'linear-gradient(135deg,#2563eb,#06b6d4)',boxShadow:'0 8px 24px rgba(59,130,246,0.35)'}}>
                  KK
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Karthick Krishna M</h3>
                  <p className="text-primary-500 dark:text-primary-400 font-mono text-sm">Full-Stack Developer & AI Enthusiast</p>
                  <div className="flex items-center gap-1.5 mt-1.5 text-gray-500 dark:text-gray-400 text-sm">
                    <MapPin size={14} />
                    Coimbatore, Tamil Nadu, India
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
                <p>
                  A <span className="text-gray-900 dark:text-white font-medium">Full-Stack Developer</span> with 
                  excellent problem-solving abilities and a strong desire to learn new technologies. I specialize in 
                  user-centric solutions and enhancing application design and performance.
                </p>
                <p>
                  Currently pursuing my <span className="text-gray-900 dark:text-white font-medium">B.E. in Computer Science & Engineering</span> at 
                  KPR Institute of Engineering and Technology (2023–2027), I bring hands-on experience from freelance 
                  projects and industry internships.
                </p>
                <p>
                  I'm a confident communicator, team player, and quick adaptor — always eager to build things that 
                  solve <span className="text-primary-500 dark:text-primary-400 font-medium">real-world problems</span> through 
                  clean, reliable software.
                </p>
              </div>
            </div>

            {/* Education card */}
            <div className="card-glass p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary-100 dark:bg-primary-500/20 rounded-lg">
                  <GraduationCap size={20} className="text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Education</h4>
              </div>
              <div className="ml-11">
                <p className="font-semibold text-gray-800 dark:text-gray-200">KPR Institute of Engineering & Technology</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">B.E. Computer Science & Engineering</p>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="text-xs px-2.5 py-1 bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-300 rounded-lg font-medium">Sep 2023 – Jul 2027</span>
                  <span className="text-xs px-2.5 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 rounded-lg font-medium">CGPA: 7.3</span>
                  <span className="text-xs px-2.5 py-1 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 rounded-lg">Coimbatore, India</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-5"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="card-glass p-6 rounded-2xl text-center hover:glow-border transition-all duration-300 group"
                >
                  <div className="flex justify-center mb-2 text-primary-500 dark:text-primary-400 group-hover:scale-110 transition-transform duration-200">
                    {stat.icon}
                  </div>
                  <div className="highlight-number text-3xl mb-1">{stat.value}</div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Soft skills */}
            <div className="card-glass p-6 rounded-2xl">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">What I bring to the table</h4>
              <div className="space-y-3">
                {[
                  { label: 'Team Leadership', pct: 85 },
                  { label: 'Client Communication', pct: 90 },
                  { label: 'Problem Solving', pct: 92 },
                  { label: 'Adaptability', pct: 95 },
                ].map((item, i) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{item.label}</span>
                      <span className="text-primary-500 dark:text-primary-400 font-mono">{item.pct}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${item.pct}%` } : {}}
                        transition={{ duration: 1, delay: 0.6 + i * 0.15, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
