import React from 'react';
import { Smile, ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container two-col">
        <div className="about-image-wrap clay-card">
          <img
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85"
            alt="Dentist discussing dental care with a patient"
            loading="lazy"
          />
          <div className="image-note clay-card">
            <span className="note-icon"><Smile size={20} /></span>
            <span>
              <b>Every smile matters</b>
              <small>Care with attention and compassion</small>
            </span>
          </div>
        </div>
        <div className="section-copy">
          <div className="eyebrow">ABOUT KADAM DENTAL CLINIC</div>
          <h2>A trusted name in dental care in <em>Ranjangaon.</em></h2>
          <p>Kadam Dental Clinic is an established dental care centre in Ranjangaon, dedicated to looking after the oral health of individuals and families.</p>
          <p>We believe good dental care begins with listening. Our team takes time to understand your concerns, explain suitable options and plan treatment around your needs.</p>
          <p>From preventive check-ups to restorative, cosmetic and orthodontic care, we are here to help you maintain a healthy, confident smile.</p>
          <a className="text-link" href="#services">
            Explore our treatments <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
