import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { CheckCircle2, GraduationCap, Laptop, Sparkles, Brain } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Technologies Learned', value: 20, suffix: '+' },
  { label: 'GitHub Repositories', value: 25, suffix: '+' },
  { label: 'Happy Clients', value: 10, suffix: '+' },
];

const traits = [
  { icon: GraduationCap, text: 'MSc Information Technology Graduate' },
  { icon: Laptop, text: 'Passionate about Web Development' },
  { icon: Brain, text: 'Strong problem-solving skills' },
  { icon: Sparkles, text: 'Love building modern websites' },
  { icon: CheckCircle2, text: 'Continuous learner' },
  { icon: Code2, text: 'Interested in modern technologies and AI' },
];
import { Code2 } from 'lucide-react';

const Counter = ({ from, to, duration, suffix = '' }) => {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: '-100px' });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTime;
      let animationFrame;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / (duration * 1000), 1);
        
        setCount(Math.floor(from + (to - from) * percentage));

        if (percentage < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };
      
      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [inView, from, to, duration]);

  return (
    <span ref={nodeRef} className="text-4xl font-bold text-gradient">
      {count}{suffix}
    </span>
  );
};

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-400 dark:text-gray-400 font-light leading-relaxed">
              I am a dedicated developer with a strong foundation in Information Technology. My journey in tech is driven by a profound passion for creating intuitive, dynamic, and impactful web experiences.
            </p>
            <ul className="space-y-4">
              {traits.map((trait, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="p-2 rounded-full bg-highlight/10 text-highlight">
                    <trait.icon size={20} />
                  </div>
                  <span className="text-white font-medium">{trait.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-8 lg:mt-0">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:-translate-y-1 transition-transform"
              >
                <Counter from={0} to={stat.value} duration={2} suffix={stat.suffix} />
                <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
