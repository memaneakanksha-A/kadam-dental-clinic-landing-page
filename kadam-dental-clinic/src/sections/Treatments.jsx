import React from 'react';
import { treatments } from '../data/treatments';

export default function Treatments() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading centered">
          <div className="eyebrow">OUR DENTAL SERVICES</div>
          <h2>Complete dental care, <em>all in one place.</em></h2>
          <p>Explore dental treatments available at Kadam Dental Clinic in Ranjangaon, Pune.</p>
        </div>
        <div className="service-grid">
          {treatments.map((service, index) => {
            const Icon = service.Icon;
            return (
              <article key={service.id} className="service-card clay-card">
                <div className="service-icon"><Icon size={22} /></div>
                <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
