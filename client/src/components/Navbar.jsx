import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check if admin is logged in
    if (localStorage.getItem('adminToken')) {
      setIsAdmin(true);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'glass py-2' : 'bg-transparent py-3'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          {/* NOTE: Apni logo image yahan lagane ke liye, logo file ko 'public' folder mein paste karein aur uska naam 'logo.png' rakh dein. Agar aap image ki bajaye text chahti hain, to <img> tag hata kar sirf <span> rehne dein. */}
          <img src="/logo.png" alt="Logo" className="h-10 md:h-14 w-auto object-contain drop-shadow-md" />
          <span className="text-2xl font-bold tracking-tighter text-primary hidden">
            Aiman<span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6 text-sm font-medium text-primary">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-highlight transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-300">
            {isAdmin && (
              <a
                href="/admin"
                className="flex items-center gap-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white px-4 py-2 rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Dashboard</span>
              </a>
            )}
            <a
              href="/Aiman_Parvez_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-highlight to-accent text-white px-4 py-2 rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              <Download size={16} />
              <span>Resume</span>
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-primary focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/40 overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 space-y-4 text-primary">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-lg font-medium hover:text-highlight transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-4 border-t border-white/40 flex flex-col gap-3">
                {isAdmin && (
                  <a
                    href="/admin"
                    className="flex justify-center items-center gap-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white px-4 py-3 rounded-full font-medium"
                  >
                    <span>View Dashboard</span>
                  </a>
                )}
                <a
                  href="/Aiman_Parvez_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center gap-2 bg-gradient-to-r from-highlight to-accent text-white px-4 py-3 rounded-full font-medium"
                >
                  <Download size={18} />
                  <span>Download Resume</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
