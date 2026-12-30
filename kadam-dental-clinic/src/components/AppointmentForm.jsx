import React, { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import Button from './Button';
import { PHONE, PHONE_DISPLAY, WHATSAPP_URL } from '../data/contact';

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    message: '',
  });

  const handleChange = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success">
        <div className="success-icon"><CalendarCheck size={32} /></div>
        <h3>Thank you!</h3>
        <p>Your appointment request has been received. We will contact you shortly to confirm.</p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Book another appointment
        </Button>
      </div>
    );
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          value={form.name}
          onChange={handleChange('name')}
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={handleChange('phone')}
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange('email')}
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Preferred date</label>
          <input
            id="date"
            name="date"
            type="date"
            required
            value={form.date}
            onChange={handleChange('date')}
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Preferred time</label>
          <input
            id="time"
            name="time"
            type="time"
            required
            value={form.time}
            onChange={handleChange('time')}
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange('message')}
        />
      </div>
      <Button variant="primary" type="submit">
        Request appointment
      </Button>
      <p className="form-note">
        Or call <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a> or{' '}
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          WhatsApp us
        </a>
        .
      </p>
    </form>
  );
}
