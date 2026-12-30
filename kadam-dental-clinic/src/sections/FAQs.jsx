import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';
import faqImg from '../Assets/Dental Tools.png';

export default function FAQs() {
  const [openFaq, setOpenFaq] = useState(0);
  const [hovering, setHovering] = useState(false);

  const handleEnter = (index) => {
    setOpenFaq(index);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpenFaq((prev) => (prev === index ? -1 : index));
    }
  };

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div className="faq-copy">
          <div className="eyebrow">PATIENT INFORMATION</div>
          <h2>Frequently asked <em>questions.</em></h2>
          <p>Helpful answers to common questions about Kadam Dental Clinic and our dental services in Ranjangaon.</p>
          <img className="faq-image" src={faqImg} alt="Kadam Dental Clinic" loading="lazy" />
        </div>
        <div
          className="faq-list"
          onMouseLeave={() => setOpenFaq(-1)}
        >
          {faqs.map(({ q, a }, index) => {
            const active = openFaq === index;
            return (
              <div
                key={q}
                className={`faq-item clay-card ${active ? 'active' : ''}`}
                onMouseEnter={() => { setHovering(true); handleEnter(index); }}
                tabIndex={0}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <button
                  className="faq-button"
                  aria-expanded={active}
                  onClick={() => setOpenFaq(active ? -1 : index)}
                >
                  <span>{q}</span>
                  <ChevronDown className="faq-chevron" size={18} />
                </button>
                <div className={`faq-answer-wrap ${active ? 'open' : ''}`}>
                  <p className="faq-answer">{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
