import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Dentists from './sections/Dentists';
import Treatments from './sections/Treatments';
import FAQs from './sections/FAQs';
import Contact from './sections/Contact';
import { Phone, MessageCircle } from 'lucide-react';
import { PHONE, WHATSAPP_URL } from './data/contact';

export default function App() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('fade-ready');
    const sections = Array.from(document.querySelectorAll('section'));
    if (!('IntersectionObserver' in window)) {
      sections.forEach((s) => s.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Dentists />
        <Treatments />
        <FAQs />
        <Contact />
      </main>
      <Footer />
      <div className="mobile-quick">
        <a href={`tel:${PHONE}`}>
          <Phone size={17} /> Call
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> WhatsApp
        </a>
      </div>
    </>
  );
}
