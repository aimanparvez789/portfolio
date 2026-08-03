import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPhp, FaLaravel, FaGithub, FaFigma } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiBootstrap, SiExpress, SiMongodb, SiMysql, SiPostman, SiXampp } from 'react-icons/si';
import { BiGitBranch } from 'react-icons/bi';
import { VscVscode } from 'react-icons/vsc';

const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500', level: 95 },
      { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500', level: 90 },
      { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400', level: 85 },
      { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', level: 75 },
      { name: 'React.js', icon: FaReact, color: 'text-cyan-400', level: 90 },
      { name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-900 dark:text-white', level: 70 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500', level: 90 },
      { name: 'Bootstrap', icon: SiBootstrap, color: 'text-purple-600', level: 85 },
    ]
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500', level: 80 },
      { name: 'Express.js', icon: SiExpress, color: 'text-gray-500', level: 80 },
      { name: 'PHP', icon: FaPhp, color: 'text-indigo-400', level: 75 },
      { name: 'Laravel', icon: FaLaravel, color: 'text-red-500', level: 70 },
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600', level: 85 },
      { name: 'MySQL', icon: SiMysql, color: 'text-blue-500', level: 80 },
    ]
  },
  {
    title: 'Tools & Other',
    skills: [
      { name: 'Git', icon: BiGitBranch, color: 'text-orange-600', level: 90 },
      { name: 'GitHub', icon: FaGithub, color: 'text-gray-900 dark:text-white', level: 90 },
      { name: 'VS Code', icon: VscVscode, color: 'text-blue-500', level: 95 },
      { name: 'Postman', icon: SiPostman, color: 'text-orange-500', level: 85 },
      { name: 'XAMPP', icon: SiXampp, color: 'text-orange-400', level: 80 },
      { name: 'Figma', icon: FaFigma, color: 'text-purple-400', level: 75 },
    ]
  }
];

const otherSkills = [
  'REST APIs', 'JWT Authentication', 'MVC Architecture', 'Responsive Design', 'SEO Basics'
];

const SkillBar = ({ skill, index }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <div className="flex items-center gap-2">
        <skill.icon className={`text-xl ${skill.color}`} />
        <span className="font-medium text-sm text-white">{skill.name}</span>
      </div>
      <span className="text-xs text-gray-500">{skill.level}%</span>
    </div>
    <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
        className="h-full bg-gradient-to-r from-highlight to-accent rounded-full"
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-gray-50/50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">My Skills</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise, tools I use daily, and core concepts I apply to build modern applications.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.2, duration: 0.6 }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-6 text-gradient">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <SkillBar key={index} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass p-6 rounded-2xl flex flex-wrap justify-center gap-4"
        >
          {otherSkills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 rounded-full border border-highlight/30 bg-highlight/5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-highlight hover:text-white transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
