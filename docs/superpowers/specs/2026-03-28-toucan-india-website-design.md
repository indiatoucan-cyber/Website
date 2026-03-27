# Toucan India Website — Design Spec
**Date:** 2026-03-28
**Status:** Approved for implementation

---

## Overview

A cinematic, immersive single-page website for **Toucan India**, a MICE & Corporate Travel company. The site's purpose is to showcase the company's X factor — *experience and hospitality* — to C-suite decision-makers in a way that feels unlike anything they've seen before. The guiding principle is "I'm in a different world": warm, human, and cinematic.

---

## Goals

- Create a "wow factor" first impression for C-suite visitors
- Communicate Toucan India's X factor: *experience and hospitality*
- Establish credibility and exclusivity without feeling corporate or cold
- Generate inbound enquiries from high-value clients

---

## Audience

**Primary:** C-suite executives (CEOs, CHROs, CFOs) evaluating corporate travel or MICE partners
**Tone they respond to:** Confidence, exclusivity, things that feel made for them — not brochures

---

## Approach: The Narrative Journey (Option A)

The site tells a story as the visitor scrolls. Each section is a full-screen "chapter" — arrival, experience, people, moments, world, invitation. Rich photography (placeholders now, real assets later), slow cinematic transitions, and text that appears like a whisper, not a pitch. Visitors feel like they're being *taken somewhere*, not sold something.

Option B (film reel / video-first) and Option C (interactive atlas) are earmarked for future enhancement once video assets and bandwidth allow.

---

## Visual Language

### Palette
- **Background:** `#080C14` (deep navy-black) — existing
- **Surface:** `#0F1420`, `#151B28` — existing
- **Gold accent:** `#F5A800` — existing
- **Warm overlay tones:** Amber, terracotta, and cream woven into photography overlays — new addition to warm up the existing cold palette

### Typography
- **Display / Chapter titles:** Serif — Playfair Display. Large, confident, cinematic.
- **Body / UI:** Inter (existing) — clean, modern, reads well at small sizes
- **Pairing intent:** The serif/sans contrast reinforces the warmth+sophistication balance

### Motion
- GSAP + ScrollTrigger (existing) — slow, deliberate scroll-triggered reveals
- Nothing snappy or bouncy — everything breathes
- Text enters like a whisper: fade + subtle upward drift
- Section transitions: cross-dissolve or slow parallax, not hard cuts

### Photography (Placeholders now, real assets later)
- Full-bleed, human-first imagery
- Candid event moments, not staged stock photos
- India's colour and culture visible but not clichéd
- Warm colour grading to reinforce the "warm and human" tone

---

## Site Structure — The Six Chapters

Each chapter is a full-screen scroll section with its own personality.

### 1. Arrival (Hero)
- Full-screen cinematic image/video background
- One bold, confident headline that captures the X factor (e.g. *"We don't plan events. We create memories."*)
- Minimal navbar — logo + one CTA only
- Subtle scroll indicator
- No clutter, no bullet points — just the feeling

### 2. The Experience
- What Toucan India does, told as feelings not feature lists
- Stacked full-screen cards (one per service), revealed on scroll
- Each service (MICE, corporate travel, hospitality, etc.) gets its own cinematic moment
- Copy is short, evocative — one line that captures the essence, a sentence of context

### 3. The People
- Warm portraits of leadership / team
- A personal note from the founder — handshake energy, not a mission statement
- Human, approachable, trustworthy
- This is what separates Toucan from faceless travel agencies

### 4. The Moments
- Gallery of past events, destinations, experiences
- Film-strip or masonry layout — feels like flipping through memories
- Proof without bragging — let the imagery do the talking
- Placeholder: editorial-quality stock that evokes luxury corporate events in India

### 5. The World
- Where Toucan takes you — domestic and international reach
- Cinematic destination cards (globe from hero can be repurposed or removed here to avoid repetition)
- Each destination feels like an invitation, not a data point

### 6. The Invitation
- Full-screen closing section
- Feels like an open door, not a contact form
- Warm, personal CTA: *"Let's create something extraordinary together"*
- Simple enquiry form: name, company, what they're planning
- No aggressive sales language

---

## Technical Architecture

- **Single file:** `index.html` (existing pattern — maintain for simplicity)
- **Dependencies:** Three.js r128, GSAP 3.12.2 + ScrollTrigger (existing CDN links)
- **New dependency:** Google Fonts — add Playfair Display or Cormorant Garamond
- **No build step:** Pure HTML/CSS/JS, no framework
- **Responsive:** Desktop-first (C-suite likely on laptop/desktop), with mobile fallbacks
- **Images:** Placeholder via Unsplash or similar high-quality source, structured so `src` attributes can be swapped for real assets

---

## What's Already Built (index.html)

The existing file has a solid foundation:
- Navbar with logo, links, CTA
- Hero with Three.js globe canvas + GSAP animations
- Stats bar (4 columns)
- Services section (5-card grid)
- Reach section (2-column grid with tags)
- Partial "Why" section

The redesign will **evolve** this foundation into the six-chapter narrative, not replace it wholesale. The globe, color palette, and GSAP setup are keepers.

---

## Out of Scope (This Phase)

- CMS or dynamic content
- Backend / form submission logic (form UI only, no server)
- Video production or real photography sourcing
- Multi-page routing
- Mobile-optimised animations (basic responsiveness only)

---

## Success Criteria

A C-suite visitor who lands on this site should:
1. Feel immediately that this company is different
2. Scroll all the way through without losing interest
3. End up on the Invitation section and actually want to reach out
4. Walk away remembering *one thing*: the experience and hospitality are unlike anything else
