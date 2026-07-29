import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-2">
            <a href="#" className="inline-block mb-4">
              <img src="/logo.png" alt="Logo" className="h-10 md:h-14 w-auto object-contain drop-shadow-md" />
              <span className="text-2xl font-bold tracking-tighter hidden">
                Aiman<span className="text-accent">.</span>
              </span>
            </a>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">
              A passionate Full Stack Web Developer building modern, responsive, and scalable digital experiences. Let's build something amazing together.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/aimanparvez789" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-highlight hover:text-white transition-colors">
                <FaGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/aiman-parvez-aiman-parvez-429177426" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-highlight hover:text-white transition-colors">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-highlight hover:text-white transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="mailto:aiman.parvez789@gmail.com" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-highlight hover:text-white transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-500 hover:text-highlight transition-colors">About</a></li>
              <li><a href="#skills" className="text-gray-500 hover:text-highlight transition-colors">Skills</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-highlight transition-colors">Services</a></li>
              <li><a href="#projects" className="text-gray-500 hover:text-highlight transition-colors">Projects</a></li>
              <li><a href="#experience" className="text-gray-500 hover:text-highlight transition-colors">Experience</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="text-gray-500">Pakistan</li>
              <li><a href="tel:03084382606" className="text-gray-500 hover:text-highlight transition-colors">03084382606</a></li>
              <li><a href="mailto:aiman.parvez789@gmail.com" className="text-gray-500 hover:text-highlight transition-colors">aiman.parvez789@gmail.com</a></li>
            </ul>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 dark:border-slate-800 gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Aiman Parvez. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-highlight transition-colors"
          >
            Back to Top
            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
