import React from 'react';
import { dentists } from '../data/dentists';
import prajaktaImg from '../Assets/prajakta.jpeg';
import swapnilImg from '../Assets/swapnil.jpeg';

const getPhoto = (name) =>
  name.includes('Prajakta') ? prajaktaImg : swapnilImg;

export default function Dentists() {
  return (
    <section className="section doctors-section" id="doctors">
      <div className="container">
        <div className="section-heading centered">
          <div className="eyebrow">MEET OUR DENTISTS</div>
          <h2>Professional care, <em>personal attention.</em></h2>
          <p>Meet the dental professionals caring for smiles at Kadam Dental Clinic.</p>
        </div>
        <div className="doctor-grid">
          {dentists.map((dentist) => (
            <article key={dentist.id} className="doctor-card clay-card">
              <div className="doctor-photo">
                <img src={getPhoto(dentist.name)} alt={dentist.alt} />
                <span className="doctor-tag">{dentist.role}</span>
              </div>
              <div className="doctor-info">
                <h3>{dentist.name}</h3>
                <p className="degree">{dentist.degree}</p>
                <p>{dentist.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}