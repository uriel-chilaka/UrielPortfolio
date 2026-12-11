# Uriel Chilaka – Portfolio

My personal portfolio website: experience, projects, skills, education, and volunteering.

**Live site:** https://urielchilaka.com

## Built with

- HTML, CSS, and vanilla JavaScript (no build step)
- Contact form powered by [Formspree](https://formspree.io)
- Hosted on Cloudflare (Workers static assets, configured in `wrangler.jsonc`)

## Project structure

```
index.html         All page content, links, and image paths
styles.css         Design and layout (tailwind.css is only a browser reset)
script.js          Nav highlighting, contact form, footer year
assets/images/     Photos, logos, and skill icons
assets/documents/  Resume and certificate PDFs
```

To change content, edit `index.html` directly. Keep images at about twice the size they are shown on the page so the site stays fast.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve
```
