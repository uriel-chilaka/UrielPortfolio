# Uriel Chilaka: Portfolio Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white)

My personal website, covering my experience, projects, skills, education, and volunteering.

**Live site: [urielchilaka.com](https://urielchilaka.com)**

![Homepage of urielchilaka.com](assets/images/og-image.jpg)

## Highlights

- **Fast and simple:** plain HTML, CSS, and JavaScript with no framework or build step.
- **Responsive:** works from phones to desktops.
- **Accessible:** keyboard focus styles, a skip link, readable contrast, and reduced-motion support.
- **Working contact form:** sends through [Formspree](https://formspree.io) without leaving the page.

## Skills demonstrated

- **Front-end development:** semantic HTML, CSS Grid and Flexbox, and JavaScript
- **Performance:** images sized for how they are displayed
- **Deployment:** hosted on Cloudflare, which builds each push to `main`

## Run it

```bash
git clone https://github.com/uriel-chilaka/UrielPortfolio.git
cd UrielPortfolio
npx serve
```

You can also open `index.html` directly in a browser.

## Project structure

```
index.html         All page content, links, and image paths
styles.css         Design and layout (tailwind.css is only a browser reset)
script.js          Nav highlighting, contact form, footer year
assets/images/     Photos, logos, and skill icons
assets/documents/  Resume and certificate PDFs
wrangler.jsonc     Cloudflare settings
```
