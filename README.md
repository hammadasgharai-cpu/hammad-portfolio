# Hammad Asghar Portfolio

Static site: HTML, CSS, vanilla JS, GSAP, ScrollTrigger, Lenis.

## Run
`npx serve .` (ES modules need a server, not file://)

## Status
Ready to host as-is: no placeholders. The contact form validates and opens WhatsApp (+92 329 8612683) with the message prefilled. `assets/images/og-image.jpg` (1200x630) is included.

## Only remaining step (when hosting/domain is chosen)
Set the real domain in one place: in `build.py` change `SITE=""` to `SITE="https://your-real-domain"`, then run `python3 build.py`. That updates canonical/og URLs, sitemap.xml (absolute URLs) and adds the Sitemap line to robots.txt. Until then URLs are root-relative, which works on any host.

## Edit / rebuild
Edit `build.py` (or the .html files directly), then run `python3 build.py` to regenerate all pages, sitemap.xml, robots.txt and this README.

## Deploy
Upload the folder contents to any static host, or push to GitHub and enable Pages (Source: GitHub Actions).
