# Harshit Jain — AI & Full-Stack Developer

A React portfolio built around a Machine & Paper design system: a photo-derived ASCII portrait, two theme-aware palettes, project case studies, freelance services, and a custom SVG companion.

## Stack

- React 18, Vite 6, JavaScript/JSX, and plain CSS
- GSAP with ScrollTrigger and Flip
- Self-hosted Bricolage Grotesque, Instrument Sans, and JetBrains Mono
- ESLint flat config with React and React Hooks rules

## Local development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build
npm run lint
```

Vite writes the production site to `dist/`.

## Portfolio content

Update project, credential, skills, and identity details in `src/portfolioData.js`. Unverified project outcomes, service timelines, certificate paths, and the LinkedIn full-list URL are deliberately marked TODO.

Replace `public/portrait.jpg` to use a different portrait. The ASCII renderer reads the image path from `src/AsciiPortrait.jsx` (`PORTRAIT_SRC`). Place the current resume at `public/resume.pdf` or update `IDENTITY.resumeUrl`.

When certificate files are ready, place them under `public/certs/` and set the matching `certificate` path in `CREDENTIALS.items`; supported images and PDFs open in the certificate lightbox. The old `public/certificates/` files are legacy assets and are not displayed by the current credentials section.

The intro reveal runs once per session, is skippable with Escape or its Skip button, and is disabled for reduced-motion preferences. The ASCII portrait falls back to the source photo for reduced motion or an unavailable image.
