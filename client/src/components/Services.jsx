import React from 'react';
import { motion } from 'framer-motion';
import { 
  MonitorSmartphone, 
  Server, 
  Layout, 
  Database, 
  Wrench, 
  Gauge, 
  Code2, 
  Activity, 
  Settings 
} from 'lucide-react';

const services = [
  {
    title: 'Full Stack Development',
    description: 'End-to-end web application development using modern technologies like React, Node.js, and databases.',
    icon: Code2,
    color: 'text-blue-500',
  },
  {
    title: 'Frontend Development',
    description: 'Building stunning, responsive, and highly interactive user interfaces tailored to your brand.',
    icon: Layout,
    color: 'text-purple-500',
  },
  {
    title: 'Backend Development',
    description: 'Creating robust, scalable, and secure server-side logic and business workflows.',
    icon: Server,
    color: 'text-green-500',
  },
  {
    title: 'REST API Development',
    description: 'Designing and implementing efficient RESTful APIs for seamless data communication.',
    icon: Activity,
    color: 'text-orange-500',
  },
  {
    title: 'Responsive Design',
    description: 'Ensuring your website looks pixel-perfect across all devices, from mobile to desktop.',
    icon: MonitorSmartphone,
    color: 'text-pink-500',
  },
  {
    title: 'Database Design',
    description: 'Architecting structured and unstructured databases (SQL & NoSQL) for optimal performance.',
    icon: Database,
    color: 'text-cyan-500',
  },
  {
    title: 'Bug Fixing',
    description: 'Identifying, debugging, and resolving complex technical issues to ensure smooth operation.',
    icon: Wrench,
    color: 'text-red-500',
  },
  {
    title: 'Website Optimization',
    description: 'Improving website loading speeds, performance, and basic SEO for better user experience.',
    icon: Gauge,
    color: 'text-yellow-500',
  },
  {
    title: 'Website Maintenance',
    description: 'Providing ongoing support, updates, and maintenance to keep your digital assets secure.',
    icon: Settings,
    color: 'text-indigo-500',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">My Services</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            I offer a wide range of web development services to help bring your ideas to life. From initial design to full deployment and maintenance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass p-6 md:p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative background circle */}
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-highlight/5 rounded-full blur-2xl group-hover:bg-highlight/10 transition-colors"></div>
              
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gray-50 dark:bg-slate-800 ${service.color} group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
