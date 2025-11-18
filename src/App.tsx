import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedListings } from './components/FeaturedListings';
import { PropertyCategories } from './components/PropertyCategories';
import { AboutUs } from './components/AboutUs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { FeaturedAgents } from './components/FeaturedAgents';
import { Testimonials } from './components/Testimonials';
import { BlogSection } from './components/BlogSection';
import { Newsletter } from './components/Newsletter';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            <AboutUs />
            <FeaturedListings />
            <PropertyCategories />
            <WhyChooseUs />
            <FeaturedAgents />
            <Testimonials />
            <BlogSection />
            <Newsletter />
          </>
        );
      case 'properties':
        return (
          <>
            <div className="pt-20"></div>
            <FeaturedListings />
            <PropertyCategories />
          </>
        );
      case 'about':
        return (
          <>
            <div className="pt-20"></div>
            <AboutUs />
            <WhyChooseUs />
          </>
        );
      case 'agents':
        return (
          <>
            <div className="pt-20"></div>
            <FeaturedAgents />
          </>
        );
      case 'blog':
        return (
          <>
            <div className="pt-20"></div>
            <BlogSection />
          </>
        );
      case 'contact':
        return (
          <>
            <div className="pt-20"></div>
            <ContactSection />
          </>
        );
      default:
        return (
          <>
            <Hero />
            <AboutUs />
            <FeaturedListings />
            <PropertyCategories />
            <WhyChooseUs />
            <FeaturedAgents />
            <Testimonials />
            <BlogSection />
            <Newsletter />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}