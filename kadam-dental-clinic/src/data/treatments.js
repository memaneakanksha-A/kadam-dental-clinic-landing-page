import {
  Stethoscope,
  Activity,
  Sparkles,
  ShieldCheck,
  Smile,
  Crown,
  HeartHandshake,
  Baby,
  AlignCenter,
  Scan,
} from 'lucide-react';

export const treatments = [
  {
    id: 'consultation',
    Icon: Stethoscope,
    title: 'Dental Consultation',
    desc: 'Dental check-ups, diagnosis and personalised treatment planning.',
  },
  {
    id: 'root-canal',
    Icon: Activity,
    title: 'Root Canal Treatment',
    desc: 'Treatment to address infection or damage inside a tooth and help preserve it.',
  },
  {
    id: 'cleaning',
    Icon: Sparkles,
    title: 'Cleaning & Scaling',
    desc: 'Professional cleaning to remove plaque and tartar and support gum health.',
  },
  {
    id: 'fillings',
    Icon: ShieldCheck,
    title: 'Fillings & Restoration',
    desc: 'Restorative care for cavities and damaged teeth.',
  },
  {
    id: 'extraction',
    Icon: Smile,
    title: 'Tooth Extraction',
    desc: 'Professional tooth removal when clinically necessary.',
  },
  {
    id: 'crowns',
    Icon: Crown,
    title: 'Crowns & Bridges',
    desc: 'Restorative options for damaged or missing teeth.',
  },
  {
    id: 'dentures',
    Icon: HeartHandshake,
    title: 'Dentures & RPD',
    desc: 'Tooth-replacement options planned around individual needs.',
  },
  {
    id: 'whitening',
    Icon: Sparkles,
    title: 'Teeth Whitening',
    desc: 'Cosmetic options to improve the appearance of your smile.',
  },
  {
    id: 'childrens',
    Icon: Baby,
    title: "Children's Dental Care",
    desc: 'Age-appropriate dental check-ups and treatment for children.',
  },
  {
    id: 'orthodontics',
    Icon: AlignCenter,
    title: 'Orthodontic Treatment',
    desc: 'Assessment of teeth alignment and bite-related concerns.',
  },
  {
    id: 'xray',
    Icon: Scan,
    title: 'Dental X-Ray',
    desc: 'Dental imaging to support diagnosis and treatment planning.',
  },
  {
    id: 'gum-care',
    Icon: Activity,
    title: 'Gum & Periodontal Care',
    desc: 'Evaluation and treatment of gum-related conditions.',
  },
];
