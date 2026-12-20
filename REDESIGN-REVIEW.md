# Midnight Cinema — redesign review

This branch is a design implementation, not a production release. The existing main branch is unchanged.

## Media handoff

- The provided New-Hero.mp4 is 720 × 1280 with sideways composition; the hero intentionally rotates the video and poster together on desktop and mobile. Verify the crop on a real phone. A frame extracted from the supplied video is checked in as public/hero-poster.png.
- Add the original supplied MP4 to public/New-Hero.mp4. Until it is present, the poster remains visible and the unavailable playback button disappears. No autoplay audio; motion can be paused and respects reduced-motion settings.
- Add the supplied natural portrait (prefer the unchanged face, with a colour-only dusk grade if desired) as public/portrait-natural.webp. The existing /shubham.png is the temporary fallback. Do not publish an AI-regenerated likeness without approval.
- Confirm permission to use the hero media publicly, including any third-party artwork, before merging. Silence the original audio (the implementation uses muted playback).
- Project screenshots reference public repositories and can be vendored locally after confirming assets, to avoid external image availability dependencies.

## Content decisions

Only public, documented projects are featured: CallForRescue, Hydra and SpeedSense AI. Private repositories require explicit selection before public inclusion. Simulation figures are qualified and the academic CGPA is retained from the old portfolio, pending confirmation. Existing CV and credential paths are retained. The unstable activity graph is replaced by a direct contributions link and evidence-led projects; a future activity chart must use a validated cached snapshot and disclose its timestamp, not an external image or fabricated counts.

## Release checklist

- npm ci; npm run lint; npm run build.
- Test the three media assets, muted playback, poster fallback, pause/resume, reduced motion, failed screenshot fallback, keyboard-only navigation, CV, credential links and contact links.
- Test widths 320, 390, 768, 1024, 1440 and 1920px; check overflow and contrast.
- Confirm all current academic and certification details and approve project selection, then review Vercel preview before merging.
