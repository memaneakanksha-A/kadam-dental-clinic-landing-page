import React, { useState } from 'react';
import { Menu, X, Phone, PhoneCall, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import MobileMenu from './MobileMenu';
import Button from './Button';
import { WHATSAPP_URL, PHONE, PHONE_DISPLAY } from '../data/contact';
import logoImg from '../Assets/Kadam Dental Clinic Logo.png';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>
            <MapPin size={13} /> Ranjangaon, Pune, Maharashtra
          </span>
          <span>
            <Clock size={13} /> Daily: 9:00 AM – 9:00 PM
          </span>
          <a href={`tel:${PHONE}`}>
            <Phone size={13} /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <header className="header">
        <div className="container nav">
         <a className="brand" href="#home" onClick={closeMenu}>
  <img className="brand-logo" src={logoImg} alt="Kadam Dental Clinic logo" />
  {/* <span>
    <strong>KADAM</strong>
    <small>DENTAL CLINIC</small>
  </span> */}
</a>
          <button
            className="mobile-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <nav className={`nav-links${menuOpen ? ' open' : ''}`}>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#doctors" onClick={closeMenu}>
              Our Dentists
            </a>
            <a href="#services" onClick={closeMenu}>
              Treatments
            </a>
            <a href="#faq" onClick={closeMenu}>
              FAQs
            </a>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
            <Button
              as="a"
              variant="primary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
              onClick={closeMenu}
            >
              Book Appointment <ArrowUpRight size={15} />
            </Button>
          </nav>
        <a className="header-call" href={`tel:${PHONE}`} aria-label={`Call ${PHONE_DISPLAY}`}>
  <span className="header-call-icon">
    <PhoneCall size={18} />
  </span>
</a>
          <MobileMenu isOpen={menuOpen} onClose={closeMenu} />
        </div>
      </header>
    </>
  );
}
