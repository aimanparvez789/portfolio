import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Code, Database, Server, Star, Zap, MonitorPlay, Layers } from 'lucide-react';

const timeline = [
  { year: '2024', title: 'Started learning Web Development', icon: Rocket },
  { year: '', title: 'Learned HTML, CSS, JavaScript', icon: Code },
  { year: '', title: 'Mastered React.js', icon: MonitorPlay },
  { year: '', title: 'Dove into Backend Development', icon: Layers },
  { year: '', title: 'Learned Node.js & Express', icon: Server },
  { year: '', title: 'Mastered MongoDB & Databases', icon: Database },
  { year: '', title: 'Built Full Stack Projects', icon: Zap },
  { year: 'Present', title: 'Currently Building Professional Applications', icon: Star, highlight: true },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">My Learning Journey</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A continuous path of learning, building, and evolving as a Full Stack Web Developer.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[27px] md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-highlight via-accent to-highlight opacity-30"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative flex items-center justify-between md:justify-normal group ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Desktop Empty Space for alignment */}
                <div className="hidden md:block md:w-1/2"></div>
                
                {/* Center Icon */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-white dark:bg-slate-900 border-4 border-gray-100 dark:border-slate-800 shadow-xl z-10 group-hover:scale-110 group-hover:border-highlight transition-all duration-300">
                  <item.icon className={item.highlight ? 'text-accent' : 'text-gray-500 dark:text-gray-400'} size={20} />
                </div>

                {/* Content Card */}
                <div className="pl-20 md:pl-0 md:w-1/2 w-full">
                  <div className={`glass p-6 rounded-2xl ${
                    index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                  } ${item.highlight ? 'border-accent/30 bg-accent/5' : ''}`}>
                    {item.year && (
                      <span className="inline-block px-3 py-1 mb-2 text-xs font-bold text-white bg-gradient-to-r from-highlight to-accent rounded-full shadow-md">
                        {item.year}
                      </span>
                    )}
                    <h3 className={`text-xl font-bold ${item.highlight ? 'text-gradient' : ''}`}>
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
