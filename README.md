# Pratik Kumar Suman — Portfolio

Personalized Next.js portfolio with an AI-generated background, pointer parallax, responsive project cards, experience, education, skills, and four first-place hackathon awards.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For production, use `npm run build` and `npm start`.

Content lives in `src/app/page.tsx`; styling lives in `src/app/globals.css`. The résumé and background are stored in `public/`. Contact links open the visitor’s email or phone application. Project repository links are not guessed; the page links to the supplied GitHub profile.

The original cloned components remain available in `src/components`. The personalized homepage restores the original local Spline keyboard scene, scroll-driven GSAP transitions, interactive keys, Bongo Cat and animated keycaps, with the original preloader and smooth scrolling. The generated artwork remains available in public/assets.

Source template: https://github.com/Abhiz2411/3D-interactive-portfolio
