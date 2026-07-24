# PRD — Menelik Asfaw 3D Portfolio

## Original Problem Statement
Create an award-worthy 3D portfolio website for Menelik Gedion Asfaw ("Mini"), Software Engineer (Sydney). Reference: existing site mini-portfolio-nu.vercel.app + LinkedIn screenshot. Directive: Awwwards-level, bold cohesive art direction, kinetic 3D hero, framer-motion + lenis, premium motion.

## Architecture
- **Frontend**: React 19 (CRA/craco), Tailwind, framer-motion, @react-three/fiber + drei (3D hero), lenis (smooth scroll), sonner (toasts).
- **Backend**: FastAPI + MongoDB (motor). Contact endpoint stores message + sends email via Emergent-managed Resend proxy.
- **Design**: "Data Noir" — dark #050505, cyan #00F0FF accent, Unbounded/JetBrains Mono/Manrope fonts, numbered chapters, exposed grid borders, grain overlay, custom cursor.

## Core Requirements (static)
- Single-page portfolio: Hero, Manifesto, Skills, Selected Work, Trajectory/Certs, Contact.
- Working contact form → email to owner.
- All real content from LinkedIn + existing portfolio.

## Implemented (2026-07-24)
- Kinetic 3D hero: rotating wireframe icosahedron + point cloud, pointer-parallax camera, masked line-by-line name reveal.
- Lenis smooth momentum scroll (respects prefers-reduced-motion), wired to nav.
- Sections: Manifesto (word-by-word motto reveal + info column), Skills (9 interactive tiles), Selected Work (3 projects, parallax clipped images, grayscale→color), Experience (3 roles + 3 credentials), editorial marquee, Contact (working form + 5 socials), Footer.
- Backend POST /api/contact → Mongo persistence + Resend email to menilik98@gmail.com.
- Tested: backend 100%, frontend 100% (iteration_1.json), 0 console errors.

## Backlog
- P1: Add profile photo (currently none — user can attach); resume PDF download.
- P2: Blog/writing feed (Dev.to RSS), project detail pages, view-count analytics.
- P2: Preloader/intro sequence, theme toggle.

## Next Tasks
- Await user feedback on content accuracy and any photo/resume assets.
