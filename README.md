# Muhammad Ali | Full-Stack Developer Portfolio

A light, natural, mobile-first portfolio built with Next.js 14, Tailwind CSS v4 and Framer Motion.

## What's inside

- **Mobile-first layout** with an app-style bottom tab bar (Home, Work, Skills, Projects, Contact) and a sticky glass top bar on larger screens
- **Light, natural theme**: warm paper background, sage greens and a touch of clay, with soft floating background shapes
- **Animations** (all respect "reduce motion"): scroll reveals, rotating hero headline, animated project covers, 3D hover tilt on desktop, press feedback on touch, animated filter pills, tech marquee
- **Projects**: CraftNest, HireMate, TripMind, Modelhaus, Rethink, Sports Visualization, Safra Travel, with category filters
- **Skills** grouped by Frontend, Backend, Databases, AI & Integrations, Cloud & DevOps and Tools
- Experience timeline, education and the IBM Full-Stack JavaScript Developer certification

## Edit your content

All content lives in `utils/data/`:

| File | What it controls |
| --- | --- |
| `personal-data.js` | name, intro, about text, links, contact details |
| `projects-data.js` | projects (add `demo` / `code` URLs to show the buttons) |
| `skills.js` | skill groups and the marquee |
| `experience.js` | work history |
| `educations.js` | education and certifications |

Colors and fonts are defined in `app/css/globals.css` (`@theme`) and `app/layout.js`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

Deployed on Vercel. Optional environment variables are listed in `.env.example`.

## Contact

alimuhammadghouri0@gmail.com | github.com/ghouri0 | linkedin.com/in/muhammad-ali1122
