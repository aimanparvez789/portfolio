import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

import axios from 'axios';

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get('user_name'),
      email: formData.get('user_email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    try {
      await axios.post('http://localhost:5000/api/messages', data);
      setIsSuccess(true);
      if (formRef.current) {
        formRef.current.reset();
      }
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'aiman.parvez789@gmail.com', href: 'mailto:aiman.parvez789@gmail.com' },
    { icon: Phone, title: 'Phone', value: '03084382606', href: 'tel:03084382606' },
    { icon: MapPin, title: 'Location', value: 'Pakistan', href: '#' },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 blur-3xl rounded-full -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-highlight mx-auto rounded-full mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you. Fill out the form below or reach out via email.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Contact Info (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass p-6 md:p-8 rounded-2xl h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a 
                      key={index} 
                      href={info.href}
                      className="flex items-center gap-4 group hover:bg-gray-50 dark:hover:bg-slate-800/50 p-3 rounded-xl transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-highlight/10 text-highlight flex items-center justify-center shrink-0 group-hover:bg-highlight group-hover:text-white transition-colors">
                        <info.icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{info.title}</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-bold mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <a href="https://www.linkedin.com/in/aiman-parvez-aiman-parvez-429177426" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:-translate-y-1 hover:text-highlight transition-all">
                    <FaLinkedin size={20} />
                  </a>
                  <a href="https://github.com/aimanparvez789" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:-translate-y-1 hover:text-highlight transition-all">
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass p-6 md:p-10 rounded-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-8">Send me a message</h3>
              
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium">
                  {error}
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="user_name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-gray-300 dark:border-gray-700 focus:border-highlight focus:ring-2 focus:ring-highlight/20 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Email</label>
                    <input
                      type="email"
                      id="email"
                      name="user_email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-gray-300 dark:border-gray-700 focus:border-highlight focus:ring-2 focus:ring-highlight/20 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-gray-300 dark:border-gray-700 focus:border-highlight focus:ring-2 focus:ring-highlight/20 outline-none transition-all"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-gray-300 dark:border-gray-700 focus:border-highlight focus:ring-2 focus:ring-highlight/20 outline-none transition-all resize-none"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold transition-all ${
                    isSuccess 
                      ? 'bg-accent' 
                      : 'bg-gradient-to-r from-highlight to-accent hover:shadow-lg hover:-translate-y-1'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle size={20} />
                      Message Sent Successfully!
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
