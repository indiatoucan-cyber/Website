# Toucan India v2 — Spice Route Website Design Spec
**Date:** 2026-03-28
**File:** `v2.html` (index.html untouched)
**Status:** Approved for implementation

---

## Concept

A world-class interactive website for Toucan India built around the **Spice Route as a visual metaphor only** — the ancient trade route that connects India to the Middle East, Southeast Asia, Europe, and the Far East. The route structure organises the site's destinations naturally, but all copy is modern and about Toucan India today. No historical narrative. No "2,000 years" language.

The site is the **opposite** of v1: where v1 is dark, cinematic, and narrative, v2 is light, vibrant, interactive, and playful. Cursor effects and scroll-triggered surprises make every moment feel alive.

---

## Audience

**Primary:** C-suite executives — same as v1, but this version leads with energy and memorability rather than atmosphere and calm. For visitors who want to be impressed, not soothed.

---

## Visual Language

### Palette
Near-white background — cream, not clinical:
- **Background:** `#FAFAF8`
- **Text:** `#0D0D0D`

Five regional route colours — one dominant per section, never competing:
- **India (origin):** Saffron `#FF6B00`
- **Middle East (Dubai):** Desert Gold `#C9952A`
- **Southeast Asia (Bali, Singapore, Thailand):** Peacock Teal `#00897B`
- **Europe (Paris, Switzerland, Italy):** Bougainvillea Magenta `#C2185B`
- **Far East (Japan, Maldives):** Cherry Plum `#6A1B9A`

### Typography
- **Headlines / Display:** Fraunces — optical serif, warm, distinctive, slightly quirky. Feels handcrafted and confident.
- **Body / UI:** Inter — clean, neutral, globally readable.
- **Google Fonts URL:** `family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,700;1,9..144,900&family=Inter:wght@300;400;500;600;700`

### Cursor
- Custom circular cursor (20px ring, no fill)
- Ring colour matches current region colour (saffron by default)
- Leaves a trail of 8 fading dots behind the cursor — colour matches region, each dot fades out in 400ms
- On hover over interactive elements: cursor ring scales up to 40px with a soft fill at 15% opacity
- Implemented in vanilla JS with `requestAnimationFrame`
- Never visible on mobile (touch devices skip custom cursor entirely)

### Motion Philosophy
- Scroll triggers are **surprises not transitions** — elements don't just fade in, they do something unexpected (text splits by word, colour blocks slide in from edges, numbers count up dramatically)
- Everything has a spring-like ease (`power4.out` or `elastic.out`)
- Duration: snappy (0.6–0.9s) not slow — this site has energy

---

## Section Structure

### Section 1: The Opening (Hero)
- Near-white full screen, completely minimal
- Large Fraunces headline builds **word by word** on load: "We take you *everywhere* that matters."
- Italic word in route saffron colour
- Below headline: one line in Inter — "MICE & Corporate Travel Specialists — India & Beyond"
- Bottom: thin saffron route line begins drawing itself left to right (animates on load, takes 2s)
- Single CTA: "Follow the route ↓" in small caps Inter, saffron colour
- Cursor is already alive with saffron trail from the first second

### Section 2: The Route Map
- Full-screen section with near-white background
- Inline SVG world map — minimal coastlines only, drawn in `rgba(0,0,0,0.08)` (barely visible)
- 5 route stop dots on the map: India, Dubai, Southeast Asia, Europe, Far East
- As user scrolls into this section, the route line draws itself stop-by-stop using `stroke-dashoffset` animation via ScrollTrigger
- Each dot pulses with its regional colour when the line reaches it
- Hover a dot: cursor expands, a floating card appears near the cursor (destination name + one image thumbnail + one line of copy) — disappears when cursor moves away
- Section background tints subtly toward the most recently activated region colour (barely perceptible — 4% opacity tint)
- Eyebrow: "The Route" in small caps

### Section 3: The Stops (5 Full-Screen Panels)
Five stacked full-screen panels, one per region. Each panel:
- **Left block (38% width):** Solid regional colour. Large Fraunces region name (e.g., "Dubai"). One evocative line in white Inter. Slides in from the left edge on scroll.
- **Right block (62% width):** Full-bleed cinematic placeholder image of the destination
- As viewport enters each panel, cursor trail colour switches to match the panel's regional colour
- The colour block entrance: slides in from left with a spring (not fade)

Panels in order:
1. **India** — Saffron. Image: Rajasthan palace. Copy: "Where every journey begins."
2. **Dubai** — Desert Gold. Image: Dubai skyline at dusk. Copy: "Ambition has a skyline."
3. **Southeast Asia** — Peacock Teal. Image: Bali temple. Copy: "Sacred. Lush. Unforgettable."
4. **Europe** — Bougainvillea Magenta. Image: Swiss Alps or Paris. Copy: "Refinement, redefined."
5. **Far East** — Cherry Plum. Image: Japanese garden or Maldives water villa. Copy: "The world's most beautiful edge."

### Section 4: The Experience
- White section (contrast reset)
- Horizontal marquee/ticker: service names in alternating regional colours — *Meetings · Incentive Travel · Conferences · Exhibitions · Corporate Travel* — scrolling left continuously, two rows, second row scrolls right
- Below marquee: 3 large stat numbers that count up dramatically on scroll
  - `5000+` Events Delivered
  - `50+` Destinations
  - `15` Years of Excellence
- Numbers in Fraunces, enormous (`clamp(72px, 10vw, 140px)`), colour cycles through route colours as they count
- Clean, fast, confident

### Section 5: The People
- Split screen — left 50%, right 50%
- **Left:** Large portrait photo (Unsplash placeholder — professional, warm). Overlaid with a saffron colour wash at 25% opacity. As cursor moves over the portrait, it creates a soft colour ripple at the cursor position (radial gradient that follows mouse, 200px radius, 15% opacity).
- **Right:** Eyebrow "The People Behind It". Large Fraunces italic quote. Founder name + title in small Inter. Background is near-white.
- On scroll into section: left image slides in from left, right text slides in from right — simultaneous, spring ease.

### Section 6: The Moments (Gallery)
- Dark section — `#0D0D0D` background (contrast moment, only dark section in this site)
- 6 event/destination photos in a CSS grid (3×2)
- At rest: photos are **full colour** (opposite of v1 which desaturates at rest)
- On hover: photo desaturates to greyscale EXCEPT for one colour channel matching its regional destination colour — creates a duotone effect. Each photo has a `data-color` attribute set to its region's hex: India photos → saffron, Dubai → gold, SE Asia → teal, Europe → magenta, Far East → plum
- Location label fades in at bottom of each photo on hover
- Section title in large white Fraunces: "Moments we've *made*"

### Section 7: The Invitation
- Back to near-white background
- Headline builds word by word on scroll: "Let's go *somewhere* extraordinary."
- Italic word pulses through all 5 route colours in sequence (looping)
- Simple form: Name, Company, Tell us your plans
- Each input field has a **coloured underline** that matches route colours in sequence (name=saffron, company=teal, message=magenta)
- On focus: underline animates from left to right
- Submit button: "Let's Go →" — background cycles through all 5 route colours on a 3s loop
- Below form: slim footer row with links and copyright

---

## Cursor Implementation

```
mousemove event → store mouse position
requestAnimationFrame loop:
  - move cursor ring element to current position
  - push position to trail array (max 8 entries)
  - render trail dots at stored positions with decreasing opacity
  - clean up dots older than 400ms

Region detection:
  - ScrollTrigger onEnter/onLeave for each section
  - Update CSS custom property --cursor-color
  - Cursor ring and trail dots read --cursor-color
```

---

## Route Map SVG Approach

- Simple inline SVG with minimalist world map paths (coastlines only, using a simplified Natural Earth / amCharts free SVG world map)
- Route path drawn as a `<polyline>` or `<path>` with `stroke-dasharray` = total path length
- On scroll: GSAP animates `stroke-dashoffset` from full length to 0 (line draws itself)
- 5 `<circle>` elements for stop dots, each with a CSS animation for the pulse effect
- Hover detection on circles via JS mouseenter/mouseleave
- Floating card: absolutely positioned div, `transform: translate()` follows circle position

---

## Technical Architecture

- **File:** `v2.html` — single file, all CSS in `<style>`, all JS in `<script>`
- **Dependencies:** GSAP 3.12.2 + ScrollTrigger (CDN), Google Fonts (Fraunces + Inter)
- **No Three.js** — no globe, no WebGL
- **No build step** — pure HTML/CSS/JS
- **Images:** Unsplash placeholders, swappable
- **Responsive:** Desktop-first. Cursor effects disabled on touch devices (`window.matchMedia('(hover: none)')`). Mobile layout: single column, colour blocks stack above images.

---

## Out of Scope

- CMS or dynamic content
- Form backend (UI only)
- Real photography
- Video backgrounds
- Mobile-optimised animations (basic responsiveness only)

---

## Success Criteria

A visitor landing on v2 should:
1. Move their cursor within 3 seconds and smile at the trail
2. Scroll past the route map and feel the journey unfold
3. Reach The Stops and feel like they've been somewhere
4. Walk away remembering this as the most interesting travel company website they've seen
