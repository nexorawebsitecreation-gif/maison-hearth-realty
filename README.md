# Maison Hearth Realty — Front-End Website

A clean, responsive real estate landing page built for the fictional Maison Hearth Realty brand. Designed around high-trust editorial presentation, clear property and neighborhood highlights, fast mobile performance, and accessible inquiry interactions.

## Live Demo
[View Live Site](https://nexorawebsitecreation-gif.github.io/maison-hearth-realty/)

## Features
- **Editorial Visual Design:** Refined layout, typography (`Playfair Display` and `Inter`), and color palette with responsive styling and `prefers-reduced-motion` accessibility support.
- **Responsive Navigation:** Accessible mobile menu toggle (`aria-expanded` state and `☰` / `×` icon toggle) that closes automatically when a navigation link is selected.
- **Property & Trust Sections:** Featured property cards (Willow House, The Alder Residence, Juniper Cottage), value pillars, an about section, and homeowner testimonials.
- **Interactive Inquiry Form:** Browser-validated contact form that updates `#form-note` and resets fields on submission without sending or storing data (ready for Formspree integration when desired).

## Project Files
- `index.html` — Page structure, property listings, testimonials, and inquiry form
- `styles.css` — Layout, typography, colors, responsive breakpoints, and animation preferences
- `script.js` — Mobile navigation state toggle and demo contact-form submit handling

## Run Locally
Open `index.html` directly in a browser, or start a local static server from the project folder:

```bash
python3 -m http.server 8080
```
