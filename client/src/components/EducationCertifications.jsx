import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';

const certifications = [
  'Web Development',
  'JavaScript',
  'React',
  'PHP',
  'MongoDB'
];

const EducationCertifications = () => {
  return (
    <section id="education" className="py-16 md:py-24 bg-gray-50/50 dark:bg-slate-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Education & Certifications</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            My academic background and continuous learning achievements that form the foundation of my technical expertise.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <GraduationCap className="text-highlight" size={28} />
              Academic Background
            </h3>
            
            <div className="glass p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-highlight/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-highlight to-accent flex items-center justify-center text-white shadow-lg shrink-0">
                  <GraduationCap size={32} />
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-bold mb-2">MSc Information Technology</h4>
                  <p className="text-highlight font-semibold mb-4">University of Sargodha</p>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Graduated with a Master of Science in Information Technology. Developed a strong theoretical and practical understanding of software engineering, database architectures, and modern computing technologies.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Award className="text-accent" size={28} />
              Professional Certifications
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass p-5 rounded-xl flex items-center gap-4 hover:-translate-y-1 hover:shadow-lg transition-all border border-transparent hover:border-accent/30"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="font-semibold">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default EducationCertifications;
