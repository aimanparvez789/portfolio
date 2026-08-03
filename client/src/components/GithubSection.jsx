import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookMarked, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const GithubSection = () => {
  // Mock contribution data for visual representation
  const weeks = 52;
  const daysPerWeek = 7;
  const totalCells = weeks * daysPerWeek;
  
  const getContributionColor = () => {
    const rand = Math.random();
    if (rand > 0.8) return 'bg-highlight dark:bg-highlight'; // High
    if (rand > 0.5) return 'bg-highlight/60 dark:bg-highlight/60'; // Medium
    if (rand > 0.2) return 'bg-highlight/30 dark:bg-highlight/30'; // Low
    return 'bg-gray-200 dark:bg-slate-800'; // None
  };

  const contributionCells = Array.from({ length: totalCells }, (_, i) => ({
    id: i,
    color: getContributionColor()
  }));

  const stats = [
    { icon: BookMarked, label: 'Repositories', value: '25+' },
    { icon: Users, label: 'Followers', value: '150+' },
    { icon: Code2, label: 'Commits (Year)', value: '1,200+' },
  ];

  const languages = [
    { name: 'JavaScript', percent: 45, color: 'bg-yellow-400' },
    { name: 'TypeScript', percent: 25, color: 'bg-blue-600' },
    { name: 'PHP', percent: 15, color: 'bg-indigo-400' },
    { name: 'HTML/CSS', percent: 15, color: 'bg-orange-500' },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50/50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16 flex flex-col items-center"
        >
          <FaGithub size={48} className="mb-4 text-gray-900 dark:text-white" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">GitHub Activity</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            I love open source and consistently commit code to both personal and collaborative projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Stats Cards */}
          <div className="lg:col-span-1 space-y-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-6 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-highlight/10 text-highlight">
                    <stat.icon size={24} />
                  </div>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">{stat.label}</span>
                </div>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</span>
              </motion.div>
            ))}
          </div>

          {/* Contributions & Languages */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-2xl overflow-x-auto"
            >
              <h3 className="font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
                Contribution Graph <span className="text-sm font-normal text-gray-500">(Last Year)</span>
              </h3>
              
              <div className="w-full min-w-[700px]">
                <div className="flex flex-col gap-1">
                  <div className="grid grid-cols-[repeat(52,1fr)] gap-1">
                    {contributionCells.map((cell) => (
                      <div 
                        key={cell.id} 
                        className={`w-3 h-3 rounded-sm ${cell.color} hover:scale-150 hover:z-10 transition-transform cursor-pointer`}
                        title="1 commit on this day"
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Nov</span>
                  <span>Dec</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="font-bold mb-6 text-gray-900 dark:text-white">Languages Used</h3>
              
              {/* Progress Bar */}
              <div className="w-full h-3 flex rounded-full overflow-hidden mb-6">
                {languages.map((lang, index) => (
                  <div 
                    key={index} 
                    style={{ width: `${lang.percent}%` }} 
                    className={`${lang.color}`}
                  ></div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="flex flex-wrap gap-6">
                {languages.map((lang, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${lang.color}`}></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{lang.name}</span>
                    <span className="text-sm text-gray-500">{lang.percent}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default GithubSection;
