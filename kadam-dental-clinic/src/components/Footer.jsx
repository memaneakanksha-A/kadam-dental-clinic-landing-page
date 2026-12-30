import React from 'react';
import { Smile, MapPin, Phone, Clock } from 'lucide-react';
import { MAPS_URL, PHONE_DISPLAY, PHONE, CLINIC_LOCATION } from '../data/contact';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark"><Smile size={25} /></span>
            <span>
              <strong>KADAM</strong>
              <small>DENTAL CLINIC</small>
            </span>
          </a>
          <p>Thoughtful dental care for healthier, confident smiles in Ranjangaon, Pune.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#services">Treatments</a>
            <a href="#faq">FAQs</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <div className="footer-contact">
            <span><MapPin size={14} /> Ranjangaon, Pune, Maharashtra</span>
            <span><Phone size={14} /> {PHONE_DISPLAY}</span>
            <span><Clock size={14} /> Daily: 9:00 AM – 9:00 PM</span>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Kadam Dental Clinic. All rights reserved.</span>
        <span>Ranjangaon, Pune, Maharashtra</span>
      </div>
    </footer>
  );
}
