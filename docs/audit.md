# Portfolio audit

## Stack

React 18, Vite 6, JavaScript/JSX, plain CSS, GSAP + ScrollTrigger/Flip, and Lucide React. The initial project also contained Three.js, Anime.js, and simple-icons; the redesign removed Three.js/simple-icons and the unused Anime.js carousel. ESLint flat config now provides `npm run lint`.

## Design and content findings

- The original black-and-gold palette, italic serif accents, numbered mono labels, particle graph, and certificate carousel felt template-driven and distracted from project evidence.
- Repeated cards and skills without context weakened the page's editorial hierarchy.
- The hero needed concrete AI/full-stack positioning and shipped-work proof beside its contact action.
- The four relevant projects needed problem, implementation, stack, outcome, and link fields; unknown outcomes and links are marked TODO rather than guessed.

## Intro

The original intro placed SKIP over the Gwalior label, could run longer than five seconds, lacked a session guard and Escape handling, and sat above the page. It has been replaced with a short, session-scoped ASCII name reveal that is skippable and does not block content.

## Mascot

Bit is implemented from the supplied custom SVG design. No external avatar package or Avatar Lab attribution is used.
