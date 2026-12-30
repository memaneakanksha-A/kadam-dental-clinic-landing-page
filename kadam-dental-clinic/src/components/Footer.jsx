import React, { useEffect, useRef } from 'react';
import { MapPin, Phone, Clock, ArrowRight, ArrowUp } from 'lucide-react';
import { MAPS_URL, PHONE_DISPLAY, PHONE } from '../data/contact';
import logoImg from '../Assets/Kadam Dental Clinic Logo.png';

const LINKS = [
  ['About', '#about'],
  ['Our Dentists', '#doctors'],
  ['Treatments', '#services'],
  ['FAQs', '#faq'],
  ['Contact', '#contact'],
];

const WAVE = 'M0 30q180-30 360 0t360 0t360 0t360 0t360 0t360 0t360 0t360 0';

export default function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || !('IntersectionObserver' in window)) return;

    footer.classList.add('will-animate');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add('in-view');
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
<div className="footer-wave" aria-hidden="true">
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
    <path className="wave-fill" d="M0 45C200 58 500 8 850 8C1100 8 1300 30 1440 45V60H0Z" />
    <path className="wave-line" d="M0 45C200 58 500 8 850 8C1100 8 1300 30 1440 45" />
  </svg>
</div>

      <div className="container footer-grid">
        <div className="footer-col">
          <a className="footer-brand" href="#home">
            <img className="footer-logo" src={logoImg} alt="Kadam Dental Clinic logo" />
          </a>
          <p>Thoughtful dental care for healthier, confident smiles in Ranjangaon, Pune.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <div className="footer-links">
            {LINKS.map(([label, href]) => (
              <a key={href} href={href}>
                <ArrowRight size={14} /> {label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <div className="footer-contact">
            <a href={MAPS_URL} target="_blank" rel="noreferrer">
              <MapPin size={16} /> Ranjangaon, Pune, Maharashtra
            </a>
            <a href={`tel:${PHONE}`}>
              <Phone size={16} /> {PHONE_DISPLAY}
            </a>
            <span>
              <Clock size={16} /> Daily: 9:00 AM – 9:00 PM
            </span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} Kadam Dental Clinic. All rights reserved.</span>
        <a className="footer-top" href="#home" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}