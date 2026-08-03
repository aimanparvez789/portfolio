import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, ChevronRight, Send } from 'lucide-react';

const floatingIcons = [
  { Icon: Code2, color: 'text-blue-500', delay: 0, x: -80, y: -40 },
  { Icon: Database, color: 'text-green-500', delay: 0.2, x: 80, y: -60 },
  { Icon: Layout, color: 'text-purple-500', delay: 0.4, x: -60, y: 80 },
  { Icon: Server, color: 'text-orange-500', delay: 0.6, x: 70, y: 70 },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 pb-16 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full glass text-sm font-semibold text-highlight"
          >
            MSc Information Technology Graduate
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 mt-4">
            Hi, I'm <br />
            <span className="text-gradient">Aiman Parvez</span>
          </h1>

          <h2 className="text-lg md:text-xl lg:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6">
            Full Stack Web Developer
          </h2>

          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
            Passionate Full Stack Developer with expertise in creating responsive, scalable, secure, and modern web applications. I enjoy building beautiful user interfaces, powerful backend systems, and user-friendly digital experiences.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a
              href="#projects"
              className="flex justify-center items-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-primary dark:bg-white text-white dark:text-primary font-semibold hover:scale-105 transition-transform"
            >
              View Projects
              <ChevronRight size={18} />
            </a>
            <a
              href="#contact"
              className="flex justify-center items-center gap-2 px-6 py-3.5 sm:py-3 rounded-full border border-gray-300 dark:border-gray-700 hover:border-highlight dark:hover:border-highlight font-semibold hover:text-highlight transition-all"
            >
              Contact Me
              <Send size={18} />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Abstract Illustration */}
        <div className="relative h-[400px] md:h-[500px] w-full flex items-center justify-center">
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-64 h-64 md:w-80 md:h-80 bg-gradient-to-tr from-highlight/20 to-accent/20 rounded-full blur-3xl absolute"
          />

          <div className="relative z-10 w-full max-w-sm aspect-[4/5] rounded-[2rem] p-2 bg-white/60 backdrop-blur-md shadow-2xl border border-white/60 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative bg-gray-100">
              {/* NOTE: Apni image yahan lagane ke liye, apni photo ko 'public' folder mein paste karein aur src mein us file ka naam likhein. For example: src="/my-photo.jpg" */}
              <img
                src="/aiman.jpeg"
                alt="Aiman Parvez"
                className="w-full h-full object-cover filter contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-highlight/30 to-transparent mix-blend-overlay"></div>
            </div>
          </div>

          {/* Floating Icons */}
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              className={`absolute p-4 glass rounded-xl ${item.color} shadow-lg`}
              initial={{ x: 0, y: 0 }}
              animate={{
                x: item.x,
                y: item.y + (Math.random() * 20 - 10),
              }}
              transition={{
                duration: 3 + index,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              <item.Icon size={32} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
