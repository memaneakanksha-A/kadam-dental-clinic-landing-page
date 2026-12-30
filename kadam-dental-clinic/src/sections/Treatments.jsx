import React from 'react';
import { treatments } from '../data/treatments';

const TOOTH =
  'M7 3C4.5 3 3 5 3 7.5c0 2 .8 3.2 1.5 5C5.3 15 5.5 21 8 21c2 0 1.8-6 4-6s2 6 4 6c2.5 0 2.7-6 3.5-8.5.7-1.8 1.5-3 1.5-5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z';

const ICONS = [
  ['consultation', 'm9 9 2 2 4-4'],
  ['root', 'M12 7v5M12 10l-3 6M12 10l3 6'],
  ['cleaning', 'm12 6 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1Z'],
  ['filling', 'M9 8.5q3-3 6 0-1 4-3 3.500t-3-3.500Z'],
  ['extraction', 'M12 13V7M9 10l3-3 3 3'],
  ['crown', 'M8 12V7l2.5 2L12 6l1.5 3L16 7v5Z'],
  ['whitening', 'M12 7v6M9 10h6M10 8l4 4M14 8l-4 4'],
  ['children', 'M9 8h.01M15 8h.01M9 11q3 2.5 6 0'],
  ['orthodontic', 'M3.5 9h17M7 7.500h3v3H7ZM14 7.500h3v3h-3Z'],
  ['gum', 'M2 14q5-3 10 0t10 0'],
];

function ToothIcon({ title }) {
  const name = title.toLowerCase();
  let art;

  if (name.includes('denture')) {
    art = (
      <path d="M3 8q9-7 18 0M3 16q9 7 18 0M3 8v2q9 4 18 0V8M3 16v-2q9-4 18 0v2M8 6v5.5M12 5v7M16 6v5.500M8 12.500V18M12 12v7M16 12.500V18" />
    );
  } else if (name.includes('x-ray')) {
    art = (
      <>
        <path d="M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4" />
        <path d={TOOTH} transform="translate(5 5) scale(.58)" strokeWidth="2.6" />
      </>
    );
  } else {
    const match = ICONS.find(([key]) => name.includes(key));
    art = (
      <>
        <path d={TOOTH} />
        {match && <path d={match[1]} />}
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}

function ServiceRow({ items, start, reverse }) {
  return (
    <div className={`service-row${reverse ? ' reverse' : ''}`} tabIndex={0}>
      <div className="service-track">
        {[false, true].map((copy) => (
          <div
            key={String(copy)}
            className={`service-group${copy ? ' copy' : ''}`}
            aria-hidden={copy || undefined}
          >
            {items.map((service, index) => (
              <article key={service.id} className="service-card">
                <div className="service-icon">
                  <ToothIcon title={service.title} />
                </div>
                <span className="service-number">
                  {String(start + index + 1).padStart(2, '0')}
                </span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Treatments() {
  const half = Math.ceil(treatments.length / 2);

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading centered">
          <div className="eyebrow">OUR DENTAL SERVICES</div>
          <h2>Complete dental care, <em>all in one place.</em></h2>
          <p>Explore dental treatments available at Kadam Dental Clinic in Ranjangaon, Pune.</p>
        </div>
        <ServiceRow items={treatments.slice(0, half)} start={0} />
        <ServiceRow items={treatments.slice(half)} start={half} reverse />
      </div>
    </section>
  );
}