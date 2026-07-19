# Royal Kondattam — Website (v2)

"We Plan. We Execute. We Celebrate Royally."

A premium, fully responsive event-management website built with **HTML5, CSS3, JavaScript, Bootstrap 5, jQuery, AOS (scroll animations) and Bootstrap Icons**. No build tools, no server required — open and go.

## How to use

1. Double-click `index.html` to open the site in any browser, **or**
2. For the smoothest experience, serve the folder with a simple local server:
   ```
   npx serve .
   ```
   or in Python:
   ```
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## What's new in v2

- **Full site expansion**: 38 pages total — 11 core pages, **13 individual service detail pages**, and **14 individual event-type pages**, plus `sitemap.xml` and `robots.txt`.
- **Mega-menu navigation**: Services and Events now open rich two-column dropdowns on desktop (tap-to-expand on mobile), with active-page highlighting on every nav item.
- **New Home Page sections**: Event Categories grid, Google Reviews strip, and an FAQ preview — on top of the hero, stats, services, Why Choose Us, gallery, testimonials and CTA already in place.
- **New Events hub** (`events.html`) mirroring the Services page, linking to all 14 event pages: Wedding, Birthday, Engagement, Reception, Baby Shower, Naming Ceremony, House Warming, Corporate Events, School Events, College Events, Temple Functions, Cultural Events, Stage Shows, and Tours & Travels.
- **Every service and event now has its own page** with hero banner, full description, feature grid, gallery, suitable-for tags, 3-tier package cards (Essential / Premium / Royal) on event pages, FAQs, related services, a sticky booking sidebar, WhatsApp enquiry link, and a quick-enquiry form that deep-links into the Book Event wizard with the event type pre-selected.
- **Bug fixes**: missing Cotton Candy image replaced + a global broken-image fallback (`assets/images/placeholder.svg`) now catches any photo that fails to load anywhere on the site; card heights are now consistent (flex layout keeps action buttons aligned at the bottom regardless of text length); responsive spacing tightened for phones (hero, page-hero, booking panel, footer, stat numbers).
- **Performance & SEO**: `loading="lazy"` added to all non-critical images; `sitemap.xml` (38 URLs) and `robots.txt` added; canonical tags on every page; descriptive per-page meta titles/descriptions.

## Folder structure

```
royal-kondattam/
├── index.html                        Home
├── about.html                        About Us
├── services.html                     Services hub (all categories)
├── events.html                       Events hub (all 14 event types)
├── service-*.html  (x13)             Individual service detail pages
├── event-*.html    (x14)             Individual event detail pages
├── tours.html                        Tours & Travels
├── gallery.html                      Gallery with filters + lightbox
├── testimonials.html                 Client testimonials
├── blog.html                         Blog listing
├── faq.html                          FAQ accordion
├── contact.html                      Contact form + map
├── book-event.html                   4-step booking wizard (reads ?type= from event pages)
├── sitemap.xml
├── robots.txt
└── assets/
    ├── css/style.css                 All design tokens & component styles
    ├── js/main.js                    Navbar, dropdowns, counters, gallery filter, lightbox, image fallback, forms
    ├── js/booking.js                 Multi-step booking wizard logic + query-param preselect
    └── images/
        ├── logo.jpg                  Your logo (navbar, footer, favicon, preloader)
        └── placeholder.svg           Fallback shown automatically if any photo fails to load
```

## Things to plug in before going live

- **Real photography**: all images currently use royalty-free Unsplash placeholders — replace with your own event photos in `assets/images/` and update the `src` paths. The automatic fallback (`placeholder.svg`) will keep the layout intact even if a photo link ever breaks, but it's a placeholder, not a substitute for real photos.
- **Hero video** (optional): swap the `<img class="hero-fallback">` in `index.html` for a `<video autoplay muted loop playsinline>` tag once you have footage.
- **Contact form, quick-enquiry forms & booking wizard**: these currently simulate submission in the browser (no data is actually sent anywhere). To receive real enquiries you'll need a small backend — e.g. a Node/Express + Nodemailer endpoint, or a form service like Formspree/EmailJS.
- **Admin dashboard, MongoDB storage, Cloudinary uploads**: still a separate backend build — happy to scope that as a phase 2.
- **Domain & hosting**: static site, deploys instantly to Vercel, Netlify, or any standard web host — upload the whole folder. Update `sitemap.xml` and `robots.txt` if the final domain differs from `www.royalkondattam.com`.

## Brand tokens used

| Token | Value |
|---|---|
| Primary (Gold) | `#F8BF14` |
| Text / Secondary | `#000000` |
| Background | `#FFFFFF` |
| Light Background | `#FAFAFA` |
| Border | `#ECECEC` |
| Headings | Montserrat |
| Body | Poppins |
