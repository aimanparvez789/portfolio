import React from 'react';
import { Helmet } from 'react-helmet-async';
import CursorGlow from '../components/CursorGlow';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Services from '../components/Services';
import FeaturedProjects from '../components/FeaturedProjects';
import Experience from '../components/Experience';
import EducationCertifications from '../components/EducationCertifications';
import Testimonials from '../components/Testimonials';
import GithubSection from '../components/GithubSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Portfolio() {
  return (
    <>
      <Helmet>
        <title>Aiman Parvez | Full Stack Developer</title>
        <meta name="description" content="Portfolio of Aiman Parvez, an MSc Information Technology Graduate and Full Stack Web Developer." />
        <meta name="keywords" content="Aiman Parvez, Full Stack Developer, Web Development, React, Node.js, Pakistan" />
      </Helmet>

      {/* Global Interactive Cursor Glow */}
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 bg-transparent">
        <Hero />
        <About />
        <Skills />
        <Services />
        <FeaturedProjects />
        <Experience />
        <EducationCertifications />
        <Testimonials />
        <GithubSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Portfolio;
