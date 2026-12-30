import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Prajakta from './Assets/prajakta.jpeg';
import Swapnil from './Assets/swapnil.jpeg';
import {
  Menu, X, Phone, MapPin, Clock, ArrowUpRight, ShieldCheck, HeartHandshake,
  Smile, Stethoscope, Activity, Sparkles, Baby, Scan, Crown, AlignCenter,
  CheckCircle2, Star, ChevronDown, MessageCircle, CalendarCheck, Instagram
} from 'lucide-react';
import './styles.css';


const PHONE = '+919284121503';
const PHONE_DISPLAY = '+91 92841 21503';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Kadam+Dental+Clinic+Ranjangaon+Pune';
const WHATSAPP_URL = `https://wa.me/${PHONE.replace('+','')}?text=${encodeURIComponent('Hello Kadam Dental Clinic, I would like to enquire about an appointment.')}`;

const services = [
  { icon: Stethoscope, title: 'Dental Consultation', desc: 'Dental check-ups, diagnosis and personalised treatment planning.' },
  { icon: Activity, title: 'Root Canal Treatment', desc: 'Treatment to address infection or damage inside a tooth and help preserve it.' },
  { icon: Sparkles, title: 'Cleaning & Scaling', desc: 'Professional cleaning to remove plaque and tartar and support gum health.' },
  { icon: ShieldCheck, title: 'Fillings & Restoration', desc: 'Restorative care for cavities and damaged teeth.' },
  { icon: Smile, title: 'Tooth Extraction', desc: 'Professional tooth removal when clinically necessary.' },
  { icon: Crown, title: 'Crowns & Bridges', desc: 'Restorative options for damaged or missing teeth.' },
  { icon: HeartHandshake, title: 'Dentures & RPD', desc: 'Tooth-replacement options planned around individual needs.' },
  { icon: Sparkles, title: 'Teeth Whitening', desc: 'Cosmetic options to improve the appearance of your smile.' },
  { icon: Baby, title: "Children's Dental Care", desc: 'Age-appropriate dental check-ups and treatment for children.' },
  { icon: AlignCenter, title: 'Orthodontic Treatment', desc: 'Assessment of teeth alignment and bite-related concerns.' },
  { icon: Scan, title: 'Dental X-Ray', desc: 'Dental imaging to support diagnosis and treatment planning.' },
  { icon: Activity, title: 'Gum & Periodontal Care', desc: 'Evaluation and treatment of gum-related conditions.' },
];

const faqs = [
  ['Where is Kadam Dental Clinic located?', 'Kadam Dental Clinic is located on Kadam Dental Clinic, Kataria complex, Pune - Nagar Rd, near Saraswat Bank, above Mauli medical, Ranjangaon, Maharashtra 412209.'],
  ['Which dentists are available at the clinic?', 'Dr. Prajakta Kadam (BDS) provides general dental care, while Dr. Swapnil Kadam (MDS – Orthodontics) provides orthodontic assessment and care.'],
  ['Does the clinic provide root canal treatment?', 'Yes. Root canal treatment is one of the services offered. The dentist will examine your tooth and recommend a suitable treatment plan.'],
  ['Does Kadam Dental Clinic treat children?', 'Yes. The clinic offers dental check-ups and age-appropriate dental care for children.'],
  ['How can I book an appointment?', 'Call the clinic or send a WhatsApp message to enquire about appointment availability.'],
  ['What dental treatments are available?', 'Services include consultations, root canal treatment, cleaning and scaling, fillings, extraction, crowns, dentures, teeth whitening, orthodontics, dental X-rays and gum care.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <div className="topline"><div className="container topline-inner"><span><MapPin size={14}/> Ranjangaon, Pune, Maharashtra</span><span><Clock size={14}/> Daily: 9:00 AM – 9:00 PM</span><a href={`tel:${PHONE}`}><Phone size={14}/> {PHONE_DISPLAY}</a></div></div>
      <header className="header">
        <div className="container nav">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark"><Smile size={27}/></span>
            <span><strong>KADAM</strong><small>DENTAL CLINIC</small></span>
          </a>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#about" onClick={closeMenu}>About</a><a href="#doctors" onClick={closeMenu}>Our Dentists</a><a href="#services" onClick={closeMenu}>Treatments</a><a href="#faq" onClick={closeMenu}>FAQs</a><a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="btn btn-primary nav-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Book Appointment <ArrowUpRight size={16}/></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
             <div className="eyebrow"><span className="eyebrow-dot"></span> TRUSTED DENTAL CLINIC IN RANJANGAON</div>
<h1>The <em>Oldest</em> and <em>Best</em> Dental Clinic in Ranjangaon</h1>
<p className="hero-lead">Trusted dental care for children, adults and families.</p>
<p className="hero-desc">Kadam Dental Clinic offers check-ups, root canal treatment, cleaning, crowns, dentures and orthodontic care on Pune–Nagar Road.</p>
              <div className="hero-actions"><a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><CalendarCheck size={18}/> Book an Appointment</a><a className="btn btn-outline" href={`tel:${PHONE}`}><Phone size={17}/> Call {PHONE_DISPLAY}</a></div>
              <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={20}/></div><span><b>Established local presence</b><small>Patient-focused dental care in Ranjangaon</small></span></div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo"><img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=88" alt="Modern dental clinic interior" /></div>
              <div className="floating-card"><span className="float-icon"><HeartHandshake size={21}/></span><span><b>Care for every smile</b><small>Children • Adults • Families</small></span></div>
              <div className="hero-stamp"><Smile size={30}/><span>SMILE<br/>WITH CONFIDENCE</span></div>
            </div>
          </div>
          <div className="hero-bottom"><div className="container hero-bottom-inner"><span>GENERAL DENTISTRY</span><i></i><span>RESTORATIVE CARE</span><i></i><span>COSMETIC DENTISTRY</span><i></i><span>ORTHODONTICS</span></div></div>
        </section>

        <section className="trust-strip"><div className="container trust-grid"><div><ShieldCheck/><span><b>Patient-first approach</b><small>Care guided by your needs</small></span></div><div><Stethoscope/><span><b>Qualified dentists</b><small>Professional dental care</small></span></div><div><HeartHandshake/><span><b>Family dental care</b><small>For children and adults</small></span></div><div><MapPin/><span><b>Convenient location</b><small>In Ranjangaon, Pune</small></span></div></div></section>

        <section className="section about-section" id="about"><div className="container two-col">
          <div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85" alt="Dentist discussing dental care with a patient"/><div className="image-note"><span className="note-icon"><Smile/></span><span><b>Every smile matters</b><small>Care with attention and compassion</small></span></div></div>
          <div className="section-copy"><div className="eyebrow">ABOUT KADAM DENTAL CLINIC</div><h2>A trusted name in dental care in <em>Ranjangaon.</em></h2><p>Kadam Dental Clinic is an established dental care centre in Ranjangaon, dedicated to looking after the oral health of individuals and families.</p><p>We believe good dental care begins with listening. Our team takes time to understand your concerns, explain suitable options and plan treatment around your needs.</p><p>From preventive check-ups to restorative, cosmetic and orthodontic care, we are here to help you maintain a healthy, confident smile.</p><a className="text-link" href="#services">Explore our treatments <ArrowUpRight size={17}/></a></div>
        </div></section>

        <section className="section doctors-section" id="doctors"><div className="container"><div className="section-heading centered"><div className="eyebrow">MEET OUR DENTISTS</div><h2>Professional care, <em>personal attention.</em></h2><p>Meet the dental professionals caring for smiles at Kadam Dental Clinic.</p></div>
          <div className="doctor-grid">
            <article className="doctor-card"><div className="doctor-photo"><img src={Prajakta} alt="Dr. Prajakta Kadam"/><span className="doctor-tag">DENTAL SURGEON</span></div><div className="doctor-info"><h3>Dr. Prajakta Kadam</h3><p className="degree">BDS · Dental Surgeon</p><p>Focused on general dentistry, preventive care and restorative dental treatments.</p></div></article>
            <article className="doctor-card"><div className="doctor-photo"><img src={Swapnil} alt="Dr. Swapnil Kadam"/><span className="doctor-tag">ORTHODONTIST</span></div><div className="doctor-info"><h3>Dr. Swapnil Kadam</h3><p className="degree">MDS · Orthodontist</p><p>Focused on orthodontic assessment and care for teeth alignment and bite-related concerns.</p></div></article>
          </div>
        </div></section>

        <section className="section services-section" id="services"><div className="container"><div className="section-heading"><div className="eyebrow">OUR DENTAL SERVICES</div><h2>Complete dental care, <em>all in one place.</em></h2><p>Explore dental treatments available at Kadam Dental Clinic in Ranjangaon, Pune.</p></div>
          <div className="service-grid">{services.map((s, i) => {const Icon=s.icon; return <article className="service-card" key={s.title}><div className="service-icon"><Icon size={22}/></div><span className="service-number">{String(i+1).padStart(2,'0')}</span><h3>{s.title}</h3><p>{s.desc}</p></article>})}</div>
        </div></section>

        <section className="why-section"><div className="container why-grid"><div><div className="eyebrow light">WHY CHOOSE KADAM DENTAL CLINIC</div><h2>Care that puts your <em>smile first.</em></h2><p>Choosing a dentist is personal. We aim to make every visit clear, comfortable and focused on your dental health.</p><a className="btn btn-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Talk to our clinic <ArrowUpRight size={16}/></a></div><div className="why-list"><div><CheckCircle2/><span><b>Established local clinic</b><small>A familiar dental care destination in Ranjangaon.</small></span></div><div><CheckCircle2/><span><b>Qualified dental professionals</b><small>Care from dentists with recognised qualifications.</small></span></div><div><CheckCircle2/><span><b>Wide range of treatments</b><small>Preventive, restorative, cosmetic and orthodontic care.</small></span></div><div><CheckCircle2/><span><b>Clear treatment guidance</b><small>Understand your options before proceeding.</small></span></div></div></div></section>

        <section className="section faq-section" id="faq"><div className="container faq-layout"><div className="section-copy"><div className="eyebrow">PATIENT INFORMATION</div><h2>Frequently asked <em>questions.</em></h2><p>Helpful answers to common questions about Kadam Dental Clinic and our dental services in Ranjangaon.</p><a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Have another question? Contact us <ArrowUpRight size={17}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?'active':''}`} key={q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{q}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></div></section>

        <section className="cta-band"><div className="container cta-inner"><div><div className="eyebrow light">LET'S LOOK AFTER YOUR SMILE</div><h2>Ready to take the next step?</h2><p>Contact Kadam Dental Clinic to enquire about an appointment.</p></div><div className="cta-actions"><a className="btn btn-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp Us</a><a className="btn btn-ghost-light" href={`tel:${PHONE}`}><Phone size={17}/> Call Now</a></div></div></section>

        <section className="section contact-section" id="contact"><div className="container contact-grid"><div className="section-copy"><div className="eyebrow">FIND OUR CLINIC</div><h2>Visit us in <em>Ranjangaon.</em></h2><p>We look forward to helping you take care of your oral health.</p><div className="contact-details"><div><MapPin/><span>
  <b>Address</b>
  <small>
    Kadam Dental Clinic, Kataria Complex,<br />
    Pune - Nagar Road, Near Saraswat Bank,<br />
    Above Mauli Medical, Ranjangaon,<br />
    Maharashtra 412209
  </small>
</span></div><div><Phone/><span><b>Call the clinic</b><small><a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a></small></span></div><div><Clock/><span><b>Clinic hours</b><small>Monday to Sunday · 9:00 AM – 9:00 PM</small></span></div></div><a className="btn btn-primary" href={MAPS_URL} target="_blank" rel="noreferrer"><MapPin size={18}/> Get Directions</a></div><div className="map-card"><iframe title="Kadam Dental Clinic location map" src="https://www.google.com/maps?q=Kadam%20Dental%20Clinic%20Ranjangaon%20Pune&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe><div className="map-caption"><MapPin/><span><b>Kadam Dental Clinic</b><small>Ranjangaon, Pune, Maharashtra</small></span><a href={MAPS_URL} target="_blank" rel="noreferrer"><ArrowUpRight/></a></div></div></div></section>
      </main>

      <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Smile size={26}/></span><span><strong>KADAM</strong><small>DENTAL CLINIC</small></span></a><p>Thoughtful dental care for healthier, confident smiles in Ranjangaon, Pune.</p><div className="footer-links"><a href="#about">About</a><a href="#services">Treatments</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Kadam Dental Clinic. All rights reserved.</span><span>Ranjangaon, Pune, Maharashtra</span></div></footer>
      <div className="mobile-quick"><a href={`tel:${PHONE}`}><Phone size={18}/> Call</a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp</a></div>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App/>);