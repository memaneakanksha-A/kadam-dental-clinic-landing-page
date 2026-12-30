import { MapPin, Phone, Clock } from 'lucide-react';

export const PHONE = '+919284121503';
export const PHONE_DISPLAY = '+91 92841 21503';
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Kadam+Dental+Clinic+Ranjangaon+Pune';
export const WHATSAPP_URL = `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent('Hello Kadam Dental Clinic, I would like to enquire about an appointment.')}`;

export const ADDRESS_LINES = [
  'Kadam Dental Clinic, Kataria Complex,',
  'Pune - Nagar Road, Near Saraswat Bank,',
  'Above Mauli Medical, Ranjangaon,',
  'Maharashtra 412209',
];
export const HOURS = 'Monday to Sunday · 9:00 AM – 9:00 PM';
export const CLINIC_LOCATION = 'Ranjangaon, Pune, Maharashtra';

export const contactCards = [
  {
    Icon: MapPin,
    label: 'Address',
    value: ADDRESS_LINES.join(' '),
    href: MAPS_URL,
    external: true,
  },
  {
    Icon: Phone,
    label: 'Call the clinic',
    value: PHONE_DISPLAY,
    href: `tel:${PHONE}`,
  },
  {
    Icon: Clock,
    label: 'Clinic hours',
    value: HOURS,
  },
];
