import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const skillCategories = [
  {
    title: 'Languages',
    emoji: '💻',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    border: 'border-blue-200 dark:border-blue-500/30',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'C', level: 70 },
      { name: 'SQL', level: 75 },
      { name: 'HTML', level: 90 },
      { name: 'Dart (Flutter)', level: 72 },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    emoji: '🧩',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-50 dark:bg-violet-500/10',
    border: 'border-violet-200 dark:border-violet-500/30',
    skills: [
      { name: 'React', level: 78 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Bootstrap', level: 85 },
      { name: 'Flask', level: 73 },
      { name: 'Flutter', level: 72 },
    ],
  },
  {
    title: 'AI & Machine Learning',
    emoji: '🧠',
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50 dark:bg-pink-500/10',
    border: 'border-pink-200 dark:border-pink-500/30',
    skills: [
      { name: 'TensorFlow', level: 70 },
      { name: 'OpenAI API', level: 75 },
      { name: 'Hugging Face', level: 68 },
      { name: 'CNN Models', level: 65 },
      { name: 'Python', level: 78 },
    ],
  },
  {
    title: 'Databases',
    emoji: '🗄️',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    border: 'border-emerald-200 dark:border-emerald-500/30',
    skills: [
      { name: 'PostgreSQL', level: 75 },
      { name: 'SQL', level: 80 },
    ],
  },
  {
    title: 'DevOps & Tools',
    emoji: '🛠️',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50 dark:bg-amber-500/10',
    border: 'border-amber-200 dark:border-amber-500/30',
    skills: [
      { name: 'Git', level: 82 },
      { name: 'GitHub', level: 85 },
      { name: 'Postman', level: 78 },
      { name: 'Cloud Hosting', level: 68 },
    ],
  },
  {
    title: 'Soft Skills',
    emoji: '🤝',
    color: 'from-indigo-500 to-blue-500',
    bg: 'bg-indigo-50 dark:bg-indigo-500/10',
    border: 'border-indigo-200 dark:border-indigo-500/30',
    skills: [
      { name: 'Team Leadership', level: 85 },
      { name: 'Client Communication', level: 90 },
      { name: 'Cross-team Collaboration', level: 88 },
      { name: 'Public Speaking', level: 80 },
    ],
  },
];

function SkillCard({ category, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`card-glass p-6 rounded-2xl border ${category.border} hover:glow-border transition-all duration-300`}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 ${category.bg} rounded-xl flex items-center justify-center text-lg`}>
          {category.emoji}
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white">{category.title}</h3>
      </div>

      <div className="space-y-3">
        {category.skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{skill.name}</span>
              <span className="text-xs text-gray-500 dark:text-gray-500 font-mono">{skill.level}%</span>
            </div>
            <div className="h-1.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 1, delay: index * 0.1 + i * 0.08 + 0.3, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="skills" className="py-24 bg-white dark:bg-dark-900" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-mono text-sm font-medium tracking-wider uppercase">
            02. Skills
          </span>
          <h2 className="section-title mt-2">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">
            A diverse toolkit built through hands-on projects, freelance work, and continuous learning.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
