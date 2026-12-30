import React, { useEffect } from 'react';
import { X, Phone, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import Button from './Button';
import { WHATSAPP_URL, PHONE, PHONE_DISPLAY } from '../data/contact';

export default function MobileMenu({ isOpen, onClose }) {
  const links = [
    { href: '#about', label: 'About' },
    { href: '#doctors', label: 'Our Dentists' },
    { href: '#services', label: 'Treatments' },
    { href: '#faq', label: 'FAQs' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="mobile-menu-overlay" onClick={onClose}>
      <div className="mobile-menu-panel" onClick={(event) => event.stopPropagation()}>
        <button className="mobile-close" onClick={onClose} aria-label="Close menu">
          <X size={24} />
        </button>
        <nav className="mobile-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={onClose}>
              {link.label}
            </a>
          ))}
          <Button
            as="a"
            variant="primary"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mobile-cta"
            onClick={onClose}
          >
            Book Appointment <ArrowUpRight size={15} />
          </Button>
        </nav>
        <div className="mobile-contact">
          <div>
            <Phone size={14} />
            <span>
              <b>Call</b>
              <small>
                <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
              </small>
            </span>
          </div>
          <div>
            <MapPin size={14} />
            <span>
              <b>Ranjangaon, Pune</b>
              <small>Maharashtra 412209</small>
            </span>
          </div>
          <div>
            <Clock size={14} />
            <span>
              <b>Daily</b>
              <small>9:00 AM – 9:00 PM</small>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
