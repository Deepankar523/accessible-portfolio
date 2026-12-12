# Accessible Portfolio Website

A multi-page personal portfolio built with plain HTML, CSS and JavaScript, designed to be usable by everyone, including people who use keyboards or assistive technology.

**Live site:** https://deepankar523.github.io/accessible-portfolio/

## Pages

- **Home:** introduction, education, skills, training and certifications, hackathon
- **Projects:** banking database, AI news analysis, churn prediction, and this site
- **Contact:** contact details and a validated contact form

## Accessibility features

- Semantic HTML landmarks (`header`, `nav`, `main`, `footer`) and one `h1` per page with a logical heading order
- "Skip to main content" link as the first focusable element
- Full keyboard navigation with a clearly visible focus outline
- Mobile menu button that reports its state with `aria-expanded`
- Current page marked with `aria-current="page"`
- Light and dark themes (with a toggle that reports its state using `aria-pressed`) that follow the system setting and respect saved choice
- Text and background colors chosen for good contrast in both themes
- Links with descriptive text and a note when they open in a new tab
- Contact form with a label on every field, inline error messages announced with `role="alert"`, `aria-invalid`, and a polite live status message
- `prefers-reduced-motion` respected
- Responsive layout that still works at 200% browser zoom

## Testing

- Lighthouse Accessibility score of 100 on all three pages
- axe DevTools scan with no issues found
- Keyboard-only navigation checked on every page
- 200% browser zoom checked

## Built with

HTML5, CSS3 and vanilla JavaScript. No frameworks or libraries.

## Run it locally

1. Clone or download this repository.
2. Open the folder in VS Code and use the Live Server extension on `index.html`, or open `index.html` directly in a browser.

## Contact form

By default the form opens Gmail with the message ready to send. To send messages directly instead, create a free form at [formspree.io](https://formspree.io) and paste its URL into `FORM_ENDPOINT` at the top of the contact form section in `script.js`.

## Author

Alimineti Deepankar Reddy, B.Tech Information Technology, MAHE Bengaluru

- Email: adeepankarreddy@gmail.com
- LinkedIn: https://www.linkedin.com/in/alimineti-deepankar-reddy-40b441377
- GitHub: https://github.com/Deepankar523
