import React from 'react';
import { CalendarCheck, Phone, ShieldCheck, HeartHandshake, Smile } from 'lucide-react';
import Button from '../components/Button';
import { WHATSAPP_URL, PHONE, PHONE_DISPLAY } from '../data/contact';
import { treatments } from '../data/treatments';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            {/* <span className="eyebrow-dot" /> */}
            TRUSTED DENTAL CLINIC IN RANJANGAON
          </div>
          <h1>
            The <em>Oldest</em> and <em>Best</em> Dental Clinic in Ranjangaon
          </h1>
          <p className="hero-lead">Trusted dental care for children, adults and families.</p>
          <p className="hero-desc">
            Kadam Dental Clinic offers check-ups, root canal treatment, cleaning, crowns, dentures and orthodontic care on Pune–Nagar Road.
          </p>
          <div className="hero-actions">
            <Button
              as="a"
              variant="primary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="hero-cta"
            >
              <CalendarCheck size={17} /> Book an Appointment
            </Button>
            <Button as="a" variant="outline" href={`tel:${PHONE}`} className="hero-call">
              <Phone size={16} /> Call {PHONE_DISPLAY}
            </Button>
          </div>
          <div className="hero-proof clay-raised">
            <div className="proof-icon"><ShieldCheck size={18} /></div>
            <span>
              <b>Established local presence</b>
              <small>Patient-focused dental care in Ranjangaon</small>
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=88"
              alt="Modern dental clinic interior"
              loading="lazy"
            />
            <div className="floating-card clay-card">
              <span className="float-icon"><HeartHandshake size={20} /></span>
              <span>
                <b>Care for every smile</b>
                <small>Children • Adults • Families</small>
              </span>
            </div>
            <div className="hero-stamp clay-card">
              <Smile size={28} />
              <span>SMILE<br />WITH CONFIDENCE</span>
            </div>
          </div>
        </div>
      </div>
<div className="service-strip">
  <div className="strip-track">
    {[0, 1].map((copy) => (
      <ul className="strip-group" key={copy} aria-hidden={copy === 1 || undefined}>
        {treatments.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    ))}
  </div>
</div>
    </section>
  );
}
