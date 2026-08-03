import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import axios from 'axios';

const FeaturedProjects = () => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/projects');
        setProjects(res.data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-16 md:py-24 bg-gray-50/50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A showcase of my recent and most impactful work. Each project demonstrates my ability to solve real-world problems through code.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <span className="w-12 h-12 border-4 border-highlight/30 border-t-highlight rounded-full animate-spin"></span>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center text-gray-500 py-10">No projects found. Add some from the admin panel!</div>
        ) : (
          <div className="space-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col lg:flex-row gap-10 items-center ${
                  index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image Container */}
                <div className="w-full lg:w-1/2 group relative">
                  <div className="absolute inset-0 bg-highlight/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <div className="relative rounded-2xl overflow-hidden glass border border-white/20 dark:border-white/5">
                    <div className="absolute inset-0 bg-primary/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img 
                      src={project.image.startsWith('http') ? project.image : `http://localhost:5000${project.image}`} 
                      alt={project.title} 
                      className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Floating Tech Badges on Image */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 text-xs font-semibold bg-white/90 dark:bg-slate-900/90 text-gray-900 dark:text-white rounded-full shadow-lg backdrop-blur-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  
                  <div className="glass p-6 rounded-xl relative overflow-hidden">
                    <p className="text-gray-600 dark:text-gray-300 relative z-10 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2 text-white">
                      <Sparkles size={16} className="text-accent" /> Key Features
                    </h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-highlight"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3 md:gap-4 pt-2 md:pt-4">
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white hover:bg-gray-50 dark:hover:bg-slate-800 transition-all font-medium"
                      >
                        <FaGithub size={18} />
                        Code
                      </a>
                    )}
                    {project.demo && (
                      <a 
                        href={project.demo}
                        target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-highlight to-accent text-white hover:shadow-lg hover:-translate-y-0.5 transition-all font-medium"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProjects;
