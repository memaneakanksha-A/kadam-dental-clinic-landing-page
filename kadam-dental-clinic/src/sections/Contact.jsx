import React from 'react';
import { MapPin } from 'lucide-react';
import Button from '../components/Button';
import AppointmentForm from '../components/AppointmentForm';
import { contactCards, MAPS_URL } from '../data/contact';

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow">FIND OUR CLINIC</div>
          <h2>Visit us in <em>Ranjangaon.</em></h2>
          <p>We look forward to helping you take care of your oral health.</p>
        </div>

        <div className="contact-columns">
          <div className="contact-details">
            {contactCards.map((card) => {
              const Icon = card.Icon;
              return (
                <div key={card.label} className="contact-card clay-card">
                  <div className="contact-icon">
                    <Icon size={19} />
                  </div>
                  <span>
                    <b>{card.label}</b>
                    <small>
                      {card.href ? (
                        <a
                          href={card.href}
                          target={card.external ? '_blank' : undefined}
                          rel={card.external ? 'noreferrer' : undefined}
                        >
                          {card.value}
                        </a>
                      ) : (
                        card.value
                      )}
                    </small>
                  </span>
                </div>
              );
            })}

            <Button
              as="a"
              variant="primary"
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-directions"
            >
              <MapPin size={17} /> Get Directions
            </Button>
          </div>

          <div className="contact-form-wrap">
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>
  );
}