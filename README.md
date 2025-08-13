# Abhi H P – Portfolio

Clean, modern portfolio website for Abhi H P (Java Full Stack Web Developer — Trainee at TAP Academy). Built with plain HTML, CSS, and JavaScript.

## Preview locally

Open `index.html` directly in your browser:

1. Double-click `index.html`, or
2. Right-click `index.html` → Open With → your browser

No build step is required.

## Deploy options

- GitHub Pages
  1. Create a new repository and push the `portfolio/` folder contents
  2. In repository Settings → Pages → set Source to `main` branch and folder `/root`
  3. Your site will be live at `https://<your-username>.github.io/<repo-name>`

- Netlify/Vercel
  - Import the repository and set the root to the folder containing `index.html`

## Customize

- Update text content in `index.html` (About, Skills, Projects, Education, Achievements, Experience)
- Colors are set as CSS variables in `styles.css` (`--primary` is the purple accent)
- The contact form opens an email client via `mailto:`. To post to a service instead, replace the submit handler in `script.js` with your provider's endpoint (e.g., Formspree or Web3Forms)
- Add your resume by placing a PDF in `assets/` and linking it from the hero or nav

## Tech

- HTML, CSS, JavaScript only
- Accessible and responsive (mobile navigation, keyboard-friendly)

