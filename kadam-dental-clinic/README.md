# Kadam Dental Clinic – Landing Page

A responsive React + Vite landing page for Kadam Dental Clinic, Ranjangaon, Pune.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Extract this ZIP.
3. Open a terminal in the extracted `kadam-dental-clinic` folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Create production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder.

## Before publishing – important edits

Search the project for these values and verify/update them:

- `+919284121503` – clinic phone number
- `Pune Road, Above Saraswat Bank Nagar...` – clinic address
- `9:00 AM – 9:00 PM` – opening hours
- `https://kadamdentalclinic.com/` – canonical domain in `index.html`
- Sample doctor portraits – replace with actual Dr. Prajakta Kadam and Dr. Swapnil Kadam photographs.
- Clinic interior photos – replace stock photos with genuine clinic photographs.
- Confirm all listed treatments are currently provided by the clinic.

## SEO notes

- Page title and meta description are in `index.html`.
- Dentist JSON-LD structured data is included. Confirm business details before deployment.
- FAQ content is visible on the page.
- Add the final sitemap.xml, robots.txt, Google Search Console verification and Analytics after selecting the domain.

## Image and font dependencies

This demo uses externally hosted Unsplash photographs and Google Fonts. Internet access is required to load those assets. Replace stock images with clinic-owned images before launch.

## Notes

This is a front-end landing page. Appointment CTAs open WhatsApp or the phone dialler; no appointment database or admin panel is connected.
