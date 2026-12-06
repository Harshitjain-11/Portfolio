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

Update project, credential, skills, and identity details in `src/portfolioData.js`. Unverified project outcomes and service timelines remain marked TODO. The current LinkedIn profile link is also used for the credentials full-list link.

Replace `public/portrait.jpg` to use a different portrait. The ASCII renderer reads the image path from `src/AsciiPortrait.jsx` (`PORTRAIT_SRC`). The current resume is served from `public/resume.pdf`, referenced by `IDENTITY.resumeUrl`.

Verified certificate scans used by the credentials section are copied under `public/certs/`; matching image and PDF paths in `CREDENTIALS.items` open in the lightbox. `public/certificates/` is preserved as the original archive. Kaggle and Adobe certificate paths remain TODO until those files are added.

The intro reveal runs once per session, is skippable with Escape or its Skip button, and is disabled for reduced-motion preferences. The ASCII portrait falls back to the source photo for reduced motion or an unavailable image.
