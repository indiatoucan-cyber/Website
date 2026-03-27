# Toucan India — Cinematic Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Evolve the existing `index.html` into a six-chapter cinematic narrative website — Arrival, The Experience, The People, The Moments, The World, The Invitation — that gives C-suite visitors an immersive "I'm in a different world" feeling.

**Architecture:** Single `index.html` file — all CSS in `<style>`, all JS in `<script>`. Evolve the existing file section-by-section. Keep Three.js globe, particle background, GSAP + ScrollTrigger, and the dark/gold color palette. Add Playfair Display serif font and warm amber/terracotta overlay tones.

**Tech Stack:** HTML5, CSS3, vanilla JS, Three.js r128 (CDN), GSAP 3.12.2 + ScrollTrigger (CDN), Google Fonts (Playfair Display + Inter)

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `index.html` | Modify | All HTML, CSS, and JS — single source of truth |

All tasks modify `index.html` only.

---

## Task 1: Foundation — Playfair Display Font + New CSS Variables + Chapter Base Styles

**Files:**
- Modify: `index.html` — `<head>` Google Fonts link and `<style>` block

- [ ] **Step 1: Add Playfair Display to the Google Fonts link**

Find this line in `<head>`:
```html
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
```
Replace with:
```html
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&display=swap" rel="stylesheet" />
```

- [ ] **Step 2: Add new CSS variables and chapter base styles**

Find this block in `<style>`:
```css
    :root {
      --bg:      #080C14;
      --surface: #0F1420;
      --surf2:   #151B28;
      --gold:    #F5A800;
      --gold2:   #C98000;
      --white:   #FFFFFF;
      --muted:   #8A9BB5;
      --border:  rgba(245,168,0,0.12);
    }
```
Replace with:
```css
    :root {
      --bg:          #080C14;
      --surface:     #0F1420;
      --surf2:       #151B28;
      --gold:        #F5A800;
      --gold2:       #C98000;
      --white:       #FFFFFF;
      --muted:       #8A9BB5;
      --border:      rgba(245,168,0,0.12);
      --cream:       #F5EDD8;
      --terracotta:  #C4622D;
      --amber-warm:  rgba(196, 98, 45, 0.18);
    }

    /* ── SERIF ── */
    .serif { font-family: 'Playfair Display', Georgia, serif; }
    .ch-title {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: clamp(36px, 5vw, 72px);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -1.5px;
    }
    .ch-title em { font-style: italic; color: var(--gold); }

    /* ── CHAPTER BASE ── */
    .chapter { position: relative; overflow: hidden; }
```

- [ ] **Step 3: Verify font loads**

Open `index.html` in a browser (drag file into Chrome/Safari). Open DevTools → Network tab → filter by "Font". Confirm `Playfair+Display` is listed as loaded (status 200).

- [ ] **Step 4: Commit**

```bash
cd /Users/ashishanilhandoo/Website
git add index.html
git commit -m "feat: add Playfair Display font and chapter base CSS"
```

---

## Task 2: Navbar — Simplify to Cinematic Links + Single CTA

**Files:**
- Modify: `index.html` — `<nav>` HTML and nav CSS in `<style>`

- [ ] **Step 1: Replace nav HTML**

Find the entire `<nav>` block (lines ~180–204):
```html
<!-- NAVBAR -->
<nav id="nav">
  <a href="#hero" class="logo">
```
…through…
```html
    <li><a href="#contact" class="nav-cta">Get in Touch</a></li>
  </ul>
</nav>
```

Replace the entire nav with:
```html
<!-- NAVBAR -->
<nav id="nav">
  <a href="#hero" class="logo">
    <svg class="logo-mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="#0F1420"/>
      <path d="M10 14 C9 14 8 22 10 28 C12 33 17 35 21 34 C25 33 26 28 26 23 L26 14.5 C26 12.5 23.5 11.5 19.5 11.5 C14.5 11.5 10 14 10 14Z" fill="#D8D8D8"/>
      <path d="M14.5 17 C14.5 17 12 23 13 29 C14 32 17 34 17 34 C17 34 11.5 27 14.5 17Z" fill="#444"/>
      <path d="M26 14.5 C26 14.5 35.5 13.5 37 21 C38 27 31 29 27 26 C24 24 26 19 26 14.5Z" fill="#F5A800"/>
      <path d="M29 16 C31 16 35 17 36.5 21 C35 18 32 17 29 16Z" fill="#C98000" opacity="0.6"/>
      <circle cx="23" cy="12.5" r="4" fill="#F5A800"/>
      <circle cx="23" cy="12.5" r="2.3" fill="#111"/>
      <circle cx="22" cy="11.5" r=".8" fill="#fff"/>
    </svg>
    <div class="logo-text">
      <span class="t1">Toucan</span>
      <span class="t2">India</span>
    </div>
  </a>
  <ul class="nav-links">
    <li><a href="#experience">The Experience</a></li>
    <li><a href="#people">The People</a></li>
    <li><a href="#world">The World</a></li>
    <li><a href="#invitation" class="nav-cta">Plan Your Journey</a></li>
  </ul>
</nav>
```

- [ ] **Step 2: Verify navbar in browser**

Open `index.html`. The navbar should show: Toucan India logo on left, then "The Experience · The People · The World" links, and a gold "Plan Your Journey" CTA button on the right. Scrolling down should add the `.scrolled` class (darker backdrop).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: simplify navbar to cinematic chapter links"
```

---

## Task 3: Chapter 1 — Arrival (Hero Evolution)

**Files:**
- Modify: `index.html` — `#hero` CSS and `#hero` HTML section

Add a full-bleed cinematic image backdrop behind the globe, and upgrade the headline to use Playfair Display. The globe stays centered.

- [ ] **Step 1: Add hero backdrop CSS**

Find in `<style>`:
```css
    /* ── HERO ── */
    #hero { position: relative; width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    #hero-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
    #globe-canvas { position: relative; z-index: 1; cursor: grab; display: block; }
    #globe-canvas:active { cursor: grabbing; }
```
Replace with:
```css
    /* ── HERO ── */
    #hero { position: relative; width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    #hero-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
    #globe-canvas { position: relative; z-index: 1; cursor: grab; display: block; }
    #globe-canvas:active { cursor: grabbing; }

    /* cinematic image backdrop */
    .hero-backdrop {
      position: absolute; inset: 0; z-index: 0;
      background-image: url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80');
      background-size: cover; background-position: center;
      opacity: 0.18;
    }
    .hero-backdrop::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(196,98,45,0.22) 0%, rgba(245,168,0,0.08) 50%, transparent 100%);
    }
```

- [ ] **Step 2: Add backdrop element + upgrade headline to Playfair Display**

Find in the HTML:
```html
<!-- HERO -->
<section id="hero">
  <canvas id="hero-bg"></canvas>
  <canvas id="globe-canvas"></canvas>
```
Replace with:
```html
<!-- CHAPTER 1: ARRIVAL -->
<section id="hero" class="chapter">
  <div class="hero-backdrop"></div>
  <canvas id="hero-bg"></canvas>
  <canvas id="globe-canvas"></canvas>
```

Then find:
```html
    <h1>Where Every<br>Event Becomes<br>an <em>Experience</em></h1>
```
Replace with:
```html
    <h1 class="ch-title" style="font-size:clamp(28px,3.5vw,52px);">Where Every<br>Event Becomes<br>an <em>Experience</em></h1>
```

- [ ] **Step 3: Verify in browser**

Open `index.html`. The hero should show: a very subtle warm image backdrop visible through the dark overlay, the globe centered, and the headline in Playfair Display italic-gold "Experience" word. The overall feel should be warmer and more cinematic than before.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: chapter 1 arrival — cinematic backdrop and Playfair headline"
```

---

## Task 4: Chapter 2 — The Experience (Stacked Full-Screen Service Cards)

**Files:**
- Modify: `index.html` — replace `#services` section and add CSS

Each service gets its own full-bleed card (~85vh), image background with gradient overlay, evocative headline, one sentence of context.

- [ ] **Step 1: Add experience chapter CSS**

Add this block to `<style>` just before `</style>`:
```css
    /* ── CHAPTER 2: THE EXPERIENCE ── */
    #experience { background: var(--bg); }
    .exp-intro { padding: 100px 64px 60px; }

    .exp-card {
      position: relative;
      height: 88vh;
      display: flex;
      align-items: flex-end;
      padding: 72px 80px;
      background-size: cover;
      background-position: center;
      background-attachment: local;
      overflow: hidden;
    }
    .exp-card-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top,
        rgba(8,12,20,0.95) 0%,
        rgba(8,12,20,0.55) 40%,
        rgba(8,12,20,0.15) 100%);
      transition: background 0.6s;
    }
    .exp-card:hover .exp-card-overlay {
      background: linear-gradient(to top,
        rgba(8,12,20,0.92) 0%,
        rgba(8,12,20,0.45) 45%,
        rgba(8,12,20,0.08) 100%);
    }
    .exp-card-content {
      position: relative; z-index: 1;
      max-width: 680px;
      transform: translateY(16px);
      transition: transform 0.7s cubic-bezier(.23,1,.32,1);
    }
    .exp-card:hover .exp-card-content { transform: translateY(0); }
    .exp-card-num {
      font-size: 11px; font-weight: 700; letter-spacing: 3px;
      color: var(--gold); text-transform: uppercase; margin-bottom: 14px;
      font-family: monospace;
    }
    .exp-card-title {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: clamp(32px, 4.5vw, 64px);
      font-weight: 800; line-height: 1.05;
      letter-spacing: -1px; color: var(--white);
      margin-bottom: 20px;
    }
    .exp-card-title em { font-style: italic; color: var(--gold); }
    .exp-card-desc {
      font-size: 16px; color: rgba(255,255,255,0.72);
      line-height: 1.75; max-width: 480px;
    }
    @media (max-width: 768px) {
      .exp-card { height: 70vh; padding: 40px 24px; }
      .exp-intro { padding: 60px 24px 40px; }
    }
```

- [ ] **Step 2: Replace the `#services` HTML with the new experience section**

Find the entire services section:
```html
<!-- SERVICES -->
<section id="services" class="sw">
  <p class="eyebrow">What We Do</p>
  <h2 class="sec-title">End-to-End MICE<br>& Corporate Solutions</h2>
  <p class="sec-sub">From intimate board meetings to large-scale international conferences — we handle every detail, every time.</p>
  <div class="svc-grid">
    <div class="svc-card reveal" data-tilt><div class="svc-ico">🏛️</div><div class="svc-name">Meetings</div><div class="svc-desc">Precision-planned corporate meetings with seamless logistics, AV setup, and bespoke hospitality.</div></div>
    <div class="svc-card reveal" data-tilt><div class="svc-ico">✈️</div><div class="svc-name">Incentive Travel</div><div class="svc-desc">Bespoke reward trips designed to motivate and inspire — from exotic islands to European escapes.</div></div>
    <div class="svc-card reveal" data-tilt><div class="svc-ico">🎤</div><div class="svc-name">Conferences</div><div class="svc-desc">Large-scale conference management — venue, speakers, delegates, and everything in between.</div></div>
    <div class="svc-card reveal" data-tilt><div class="svc-ico">🏆</div><div class="svc-name">Exhibitions</div><div class="svc-desc">Trade show & exhibition logistics — booth design, delegate travel, and brand experiences.</div></div>
    <div class="svc-card reveal" data-tilt><div class="svc-ico">🌐</div><div class="svc-name">Corporate Travel</div><div class="svc-desc">Managed travel programs — flights, hotels, visas, and 24/7 on-ground support worldwide.</div></div>
  </div>
</section>
```
Replace with:
```html
<!-- CHAPTER 2: THE EXPERIENCE -->
<section id="experience" class="chapter">
  <div class="exp-intro">
    <p class="eyebrow">Chapter Two</p>
    <h2 class="ch-title" style="max-width:640px;">The art of<br>the <em>experience</em></h2>
  </div>

  <!-- Card 1: Meetings -->
  <div class="exp-card exp-reveal" style="background-image: url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80');">
    <div class="exp-card-overlay"></div>
    <div class="exp-card-content">
      <div class="exp-card-num">01 — Meetings</div>
      <h3 class="exp-card-title">Where decisions<br>become <em>moments</em></h3>
      <p class="exp-card-desc">Every boardroom, every agenda, every detail — handled with the precision of a Swiss watch and the warmth of a personal host.</p>
    </div>
  </div>

  <!-- Card 2: Incentive Travel -->
  <div class="exp-card exp-reveal" style="background-image: url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80');">
    <div class="exp-card-overlay"></div>
    <div class="exp-card-content">
      <div class="exp-card-num">02 — Incentive Travel</div>
      <h3 class="exp-card-title">Reward them<br>with <em>wonder</em></h3>
      <p class="exp-card-desc">Bespoke journeys that inspire, motivate, and create loyalty that no bonus cheque ever could.</p>
    </div>
  </div>

  <!-- Card 3: Conferences -->
  <div class="exp-card exp-reveal" style="background-image: url('https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1920&q=80');">
    <div class="exp-card-overlay"></div>
    <div class="exp-card-content">
      <div class="exp-card-num">03 — Conferences</div>
      <h3 class="exp-card-title">Ideas deserve<br>a <em>stage</em></h3>
      <p class="exp-card-desc">From 50-person summits to 5,000-delegate global conferences — we orchestrate every moving part so you can focus on what matters.</p>
    </div>
  </div>

  <!-- Card 4: Exhibitions -->
  <div class="exp-card exp-reveal" style="background-image: url('https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1920&q=80');">
    <div class="exp-card-overlay"></div>
    <div class="exp-card-content">
      <div class="exp-card-num">04 — Exhibitions</div>
      <h3 class="exp-card-title">Your brand,<br><em>amplified</em></h3>
      <p class="exp-card-desc">Trade shows and exhibitions where your presence isn't just noticed — it's remembered long after the lights go down.</p>
    </div>
  </div>

  <!-- Card 5: Corporate Travel -->
  <div class="exp-card exp-reveal" style="background-image: url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80');">
    <div class="exp-card-overlay"></div>
    <div class="exp-card-content">
      <div class="exp-card-num">05 — Corporate Travel</div>
      <h3 class="exp-card-title">Every journey,<br><em>effortless</em></h3>
      <p class="exp-card-desc">Flights, hotels, visas, transfers, 24/7 support. You travel. We handle everything else.</p>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Verify in browser**

Open `index.html` and scroll past the hero. You should see:
- A dark intro block with "The art of the experience" in Playfair Display
- 5 stacked cards, each ~88vh tall, with cinematic image backgrounds
- Gradient overlay darkening the bottom of each card
- Card text appearing at bottom-left of each card
- Gold italic words in each headline

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: chapter 2 — stacked experience cards with cinematic imagery"
```

---

## Task 5: Chapter 3 — The People

**Files:**
- Modify: `index.html` — add new `#people` section (after experience, before reach/world) and CSS

- [ ] **Step 1: Add people chapter CSS**

Add to `<style>` just before `</style>`:
```css
    /* ── CHAPTER 3: THE PEOPLE ── */
    #people { background: var(--surface); padding: 120px 64px; }
    .people-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
    }
    .people-img-wrap {
      position: relative;
      border-radius: 24px;
      overflow: hidden;
      aspect-ratio: 3/4;
    }
    .people-portrait {
      width: 100%; height: 100%;
      object-fit: cover;
      display: block;
      filter: grayscale(20%) contrast(1.05);
      transition: transform 8s ease;
    }
    .people-img-wrap:hover .people-portrait { transform: scale(1.04); }
    .people-img-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to bottom,
        transparent 50%,
        rgba(8,12,20,0.7) 100%);
    }
    .people-img-accent {
      position: absolute; bottom: 32px; left: 32px;
      background: var(--gold);
      color: #000;
      font-size: 11px; font-weight: 700;
      letter-spacing: 2px; text-transform: uppercase;
      padding: 8px 16px; border-radius: 6px;
    }
    .people-text { padding: 20px 0; }
    .people-quote {
      font-size: 18px;
      color: rgba(255,255,255,0.82);
      line-height: 1.85;
      margin: 32px 0;
      padding-left: 24px;
      border-left: 2px solid var(--gold);
      font-style: italic;
    }
    .people-sig-name {
      font-size: 16px; font-weight: 700; color: var(--white);
      margin-bottom: 4px;
    }
    .people-sig-title {
      font-size: 13px; color: var(--muted); letter-spacing: 0.5px;
    }
    @media (max-width: 900px) {
      #people { padding: 80px 24px; }
      .people-grid { grid-template-columns: 1fr; gap: 48px; }
      .people-img-wrap { aspect-ratio: 4/3; }
    }
```

- [ ] **Step 2: Add the `#people` section HTML**

Find this comment in the HTML:
```html
<!-- REACH -->
```
Insert the following block BEFORE it:
```html
<!-- CHAPTER 3: THE PEOPLE -->
<section id="people" class="chapter">
  <div class="people-grid">
    <div class="people-img-wrap reveal">
      <img
        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
        alt="Toucan India team"
        class="people-portrait"
      />
      <div class="people-img-overlay"></div>
      <div class="people-img-accent">Est. 2009</div>
    </div>
    <div class="people-text reveal">
      <p class="eyebrow">Chapter Three</p>
      <h2 class="ch-title">We don't just<br>manage events.<br>We <em>care</em>.</h2>
      <p class="people-quote">"At Toucan India, every event is personal. We've spent 15 years learning that the difference between a good event and an extraordinary one is always the same thing — the people who genuinely care about it."</p>
      <div class="people-sig">
        <div class="people-sig-name">Ashish Handoo</div>
        <div class="people-sig-title">Founder & Managing Director, Toucan India</div>
      </div>
    </div>
  </div>
</section>

```

- [ ] **Step 3: Verify in browser**

Scroll to The People section. You should see:
- A 2-column layout: portrait photo on left, text on right
- Photo has a warm bottom-fade overlay and a gold "Est. 2009" badge
- Right side: Playfair Display headline, italic blockquote with gold left border, founder name and title
- Background is `--surface` (slightly lighter than `--bg`)

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: chapter 3 — the people section with portrait and founder note"
```

---

## Task 6: Chapter 4 — The Moments (Film-Strip Gallery)

**Files:**
- Modify: `index.html` — add new `#moments` section and CSS

- [ ] **Step 1: Add moments chapter CSS**

Add to `<style>` just before `</style>`:
```css
    /* ── CHAPTER 4: THE MOMENTS ── */
    #moments { background: var(--bg); padding: 120px 0; }
    .moments-intro { padding: 0 64px 64px; }
    .moments-strip {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 3px;
      overflow: hidden;
    }
    .moment-item {
      position: relative;
      aspect-ratio: 2/3;
      overflow: hidden;
      cursor: pointer;
    }
    .moment-item:nth-child(2) { aspect-ratio: 2/3; margin-top: 48px; }
    .moment-item:nth-child(4) { aspect-ratio: 2/3; margin-top: 32px; }
    .moment-item:nth-child(6) { aspect-ratio: 2/3; margin-top: 64px; }
    .moment-item img {
      width: 100%; height: 100%;
      object-fit: cover; display: block;
      transition: transform 0.9s cubic-bezier(.23,1,.32,1);
      filter: grayscale(25%) contrast(1.05);
    }
    .moment-item:hover img {
      transform: scale(1.08);
      filter: grayscale(0%) contrast(1.05);
    }
    .moment-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(8,12,20,0.85) 0%, transparent 55%);
      opacity: 0;
      transition: opacity 0.5s;
    }
    .moment-item:hover .moment-overlay { opacity: 1; }
    .moment-label {
      position: absolute; bottom: 16px; left: 16px;
      font-size: 12px; font-weight: 600;
      color: var(--white); letter-spacing: 0.3px;
      opacity: 0; transition: opacity 0.5s 0.1s;
    }
    .moment-item:hover .moment-label { opacity: 1; }
    @media (max-width: 900px) {
      .moments-strip { grid-template-columns: repeat(3, 1fr); }
      .moments-intro { padding: 0 24px 48px; }
      .moment-item:nth-child(2),
      .moment-item:nth-child(4),
      .moment-item:nth-child(6) { margin-top: 0; }
    }
```

- [ ] **Step 2: Add the `#moments` section HTML**

Find the comment `<!-- REACH -->` and insert the following block BEFORE it:
```html
<!-- CHAPTER 4: THE MOMENTS -->
<section id="moments" class="chapter">
  <div class="moments-intro">
    <p class="eyebrow">Chapter Four</p>
    <h2 class="ch-title">Stories<br>we've <em>lived</em></h2>
  </div>
  <div class="moments-strip">
    <div class="moment-item reveal">
      <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=500&q=80" alt="Corporate dinner event" />
      <div class="moment-overlay"></div>
      <span class="moment-label">Goa Corporate Retreat</span>
    </div>
    <div class="moment-item reveal">
      <img src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=500&q=80" alt="Celebration" />
      <div class="moment-overlay"></div>
      <span class="moment-label">Dubai Incentive Trip</span>
    </div>
    <div class="moment-item reveal">
      <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=500&q=80" alt="Festival lights" />
      <div class="moment-overlay"></div>
      <span class="moment-label">Rajasthan Cultural Evening</span>
    </div>
    <div class="moment-item reveal">
      <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80" alt="Fine dining" />
      <div class="moment-overlay"></div>
      <span class="moment-label">Singapore Conference Gala</span>
    </div>
    <div class="moment-item reveal">
      <img src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=500&q=80" alt="Night event" />
      <div class="moment-overlay"></div>
      <span class="moment-label">Mumbai Product Launch</span>
    </div>
    <div class="moment-item reveal">
      <img src="https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=500&q=80" alt="Travel destination" />
      <div class="moment-overlay"></div>
      <span class="moment-label">Bali Leadership Offsite</span>
    </div>
  </div>
</section>

```

- [ ] **Step 3: Verify in browser**

Scroll to The Moments section. You should see:
- A 6-column film-strip grid with alternating vertical offsets (staggered heights)
- Hovering a photo: colour saturation restores, dark overlay fades in, location label appears
- Photos are slightly desaturated at rest for a cinematic feel

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: chapter 4 — moments film-strip gallery"
```

---

## Task 7: Chapter 5 — The World (Destination Cards)

**Files:**
- Modify: `index.html` — replace `#reach` section and add CSS

- [ ] **Step 1: Add world chapter CSS**

Add to `<style>` just before `</style>`:
```css
    /* ── CHAPTER 5: THE WORLD ── */
    #world { background: var(--surface); padding: 120px 64px; }
    .world-intro { margin-bottom: 64px; }
    .dest-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }
    .dest-card {
      position: relative;
      border-radius: 20px;
      overflow: hidden;
      aspect-ratio: 4/5;
      cursor: pointer;
    }
    .dest-card img {
      width: 100%; height: 100%;
      object-fit: cover; display: block;
      transition: transform 0.9s cubic-bezier(.23,1,.32,1);
    }
    .dest-card:hover img { transform: scale(1.07); }
    .dest-card-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top,
        rgba(8,12,20,0.88) 0%,
        rgba(8,12,20,0.3) 50%,
        transparent 100%);
      transition: background 0.5s;
    }
    .dest-card:hover .dest-card-overlay {
      background: linear-gradient(to top,
        rgba(8,12,20,0.92) 0%,
        rgba(8,12,20,0.4) 55%,
        rgba(8,12,20,0.05) 100%);
    }
    .dest-card-info {
      position: absolute; bottom: 0; left: 0; right: 0;
      padding: 28px 28px 32px;
    }
    .dest-card-region {
      font-size: 10px; font-weight: 700; letter-spacing: 2px;
      text-transform: uppercase; color: var(--gold);
      margin-bottom: 8px;
    }
    .dest-card-name {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 26px; font-weight: 700;
      color: var(--white); margin-bottom: 6px;
    }
    .dest-card-desc {
      font-size: 13px; color: rgba(255,255,255,0.65);
      line-height: 1.6;
      transform: translateY(8px); opacity: 0;
      transition: all 0.5s cubic-bezier(.23,1,.32,1);
    }
    .dest-card:hover .dest-card-desc { transform: translateY(0); opacity: 1; }
    @media (max-width: 900px) {
      #world { padding: 80px 24px; }
      .dest-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 600px) {
      .dest-grid { grid-template-columns: 1fr; }
    }
```

- [ ] **Step 2: Replace the `#reach` section with `#world`**

Find and remove the entire reach section:
```html
<!-- REACH -->
<section id="reach" class="sw alt">
  <p class="eyebrow">Our Reach</p>
  <h2 class="sec-title">India & Beyond</h2>
  <p class="sec-sub">A network that spans continents, delivering world-class MICE experiences wherever business takes you.</p>
  <div class="reach-grid">
    <div class="reveal">
      <div class="reach-head">🇮🇳 India <span class="reach-badge">Domestic</span></div>
      <p class="reach-desc">Pan-India coverage across 30+ cities. From the deserts of Rajasthan to the backwaters of Kerala — we know every destination intimately.</p>
      <div class="tags">
        <span class="tag">Delhi</span><span class="tag">Mumbai</span><span class="tag">Goa</span><span class="tag">Jaipur</span>
        <span class="tag">Udaipur</span><span class="tag">Kerala</span><span class="tag">Hyderabad</span><span class="tag">Bangalore</span>
        <span class="tag">Agra</span><span class="tag">Shimla</span><span class="tag">Manali</span><span class="tag">Andaman</span>
      </div>
    </div>
    <div class="reveal">
      <div class="reach-head">🌍 International <span class="reach-badge">Global</span></div>
      <p class="reach-desc">Curated international MICE experiences across 50+ destinations — powered by our global DMC network and on-ground partners.</p>
      <div class="tags">
        <span class="tag">🇹🇭 Thailand</span><span class="tag">🇦🇪 Dubai</span><span class="tag">🇸🇬 Singapore</span><span class="tag">🇮🇩 Bali</span>
        <span class="tag">🇲🇻 Maldives</span><span class="tag">🇬🇧 London</span><span class="tag">🇫🇷 Paris</span><span class="tag">🇨🇭 Switzerland</span>
        <span class="tag">🇳🇱 Amsterdam</span><span class="tag">🇮🇹 Italy</span><span class="tag">🇲🇾 Malaysia</span><span class="tag">🇯🇵 Japan</span>
      </div>
    </div>
  </div>
</section>
```
Replace with:
```html
<!-- CHAPTER 5: THE WORLD -->
<section id="world" class="chapter">
  <div class="world-intro">
    <p class="eyebrow">Chapter Five</p>
    <h2 class="ch-title">Everywhere<br>you want to <em>be</em></h2>
  </div>
  <div class="dest-grid">
    <div class="dest-card reveal">
      <img src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=80" alt="Rajasthan" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-region">India — Domestic</div>
        <div class="dest-card-name">Rajasthan</div>
        <p class="dest-card-desc">Royal palaces, desert luxury, and an opulence that stops time.</p>
      </div>
    </div>
    <div class="dest-card reveal">
      <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80" alt="Goa" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-region">India — Domestic</div>
        <div class="dest-card-name">Goa</div>
        <p class="dest-card-desc">Sun, sea, and celebrations that the whole team will talk about for years.</p>
      </div>
    </div>
    <div class="dest-card reveal">
      <img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80" alt="Kerala" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-region">India — Domestic</div>
        <div class="dest-card-name">Kerala</div>
        <p class="dest-card-desc">Backwaters, spice trails, and a serenity that resets every mind.</p>
      </div>
    </div>
    <div class="dest-card reveal">
      <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80" alt="Dubai" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-region">International</div>
        <div class="dest-card-name">Dubai</div>
        <p class="dest-card-desc">Where ambition meets architecture — and hospitality is legendary.</p>
      </div>
    </div>
    <div class="dest-card reveal">
      <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80" alt="Bali" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-region">International</div>
        <div class="dest-card-name">Bali</div>
        <p class="dest-card-desc">Sacred, lush, and utterly unforgettable. Incentive travel perfected.</p>
      </div>
    </div>
    <div class="dest-card reveal">
      <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80" alt="Switzerland" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-region">International</div>
        <div class="dest-card-name">Switzerland</div>
        <p class="dest-card-desc">Alpine grandeur and European refinement in equal measure.</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Verify in browser**

Scroll to The World section. You should see:
- 6 destination cards in a 3-column grid, each ~portrait aspect ratio
- Each card: cinematic image, gradient overlay, region label in gold, destination name in Playfair Display
- Hovering: image scales up, a one-line description fades in from below

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: chapter 5 — destination cards replacing reach section"
```

---

## Task 8: Chapter 6 — The Invitation + Slim Footer

**Files:**
- Modify: `index.html` — replace `#why` section and `<footer>`, add CSS

- [ ] **Step 1: Add invitation + footer CSS**

Add to `<style>` just before `</style>`:
```css
    /* ── CHAPTER 6: THE INVITATION ── */
    #invitation {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 120px 64px;
      overflow: hidden;
    }
    .inv-bg {
      position: absolute; inset: 0;
      background-image: url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      filter: brightness(0.28) saturate(1.2);
    }
    .inv-warm {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(196,98,45,0.25) 0%, rgba(245,168,0,0.08) 60%, transparent 100%);
    }
    .inv-content {
      position: relative; z-index: 1;
      max-width: 680px;
      width: 100%;
    }
    .inv-title {
      font-size: clamp(36px, 5.5vw, 80px);
      margin-bottom: 56px;
    }
    .inv-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .inv-field input,
    .inv-field textarea {
      width: 100%;
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 12px;
      padding: 18px 22px;
      font-size: 15px;
      color: var(--white);
      font-family: 'Inter', sans-serif;
      outline: none;
      transition: border-color 0.3s, background 0.3s;
    }
    .inv-field input::placeholder,
    .inv-field textarea::placeholder { color: rgba(255,255,255,0.4); }
    .inv-field input:focus,
    .inv-field textarea:focus {
      border-color: var(--gold);
      background: rgba(245,168,0,0.06);
    }
    .inv-field textarea { resize: vertical; min-height: 120px; }
    .inv-submit {
      align-self: flex-start;
      margin-top: 8px;
      font-size: 15px;
      padding: 16px 36px;
      border: none;
      cursor: pointer;
    }

    /* ── SLIM FOOTER ── */
    #footer-slim {
      background: var(--surface);
      border-top: 1px solid var(--border);
      padding: 32px 64px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .footer-slim-left { display: flex; align-items: center; gap: 32px; flex-wrap: wrap; }
    .footer-slim-left a { color: var(--muted); text-decoration: none; font-size: 13px; transition: color .25s; }
    .footer-slim-left a:hover { color: var(--white); }
    .footer-slim-right { color: var(--muted); font-size: 13px; }
    .footer-slim-right span { color: var(--gold); }
    @media (max-width: 768px) {
      #invitation { padding: 80px 24px; }
      #footer-slim { padding: 28px 24px; flex-direction: column; align-items: flex-start; }
    }
```

- [ ] **Step 2: Replace the `#why` section and `<footer>` with invitation + slim footer**

Find the entire why section through end of footer:
```html
<!-- WHY -->
<section id="why" class="sw">
```
…through…
```html
</footer>
```

Replace with:
```html
<!-- CHAPTER 6: THE INVITATION -->
<section id="invitation" class="chapter">
  <div class="inv-bg"></div>
  <div class="inv-warm"></div>
  <div class="inv-content reveal">
    <p class="eyebrow">Chapter Six</p>
    <h2 class="ch-title inv-title">Let's create something<br><em>extraordinary</em> together</h2>
    <form class="inv-form" onsubmit="return false;">
      <div class="inv-field">
        <input type="text" placeholder="Your name" autocomplete="name" />
      </div>
      <div class="inv-field">
        <input type="text" placeholder="Your company" autocomplete="organization" />
      </div>
      <div class="inv-field">
        <textarea placeholder="Tell us what you're planning — we'd love to hear it."></textarea>
      </div>
      <button type="submit" class="btn-gold inv-submit">Start the Conversation →</button>
    </form>
  </div>
</section>

<!-- SLIM FOOTER -->
<footer id="footer-slim">
  <div class="footer-slim-left">
    <a href="#hero">Toucan India</a>
    <a href="#experience">The Experience</a>
    <a href="#people">The People</a>
    <a href="#world">The World</a>
    <a href="mailto:hello@toucanindia.com">hello@toucanindia.com</a>
  </div>
  <div class="footer-slim-right">
    © 2026 <span>Toucan India</span>. All rights reserved.
  </div>
</footer>
```

- [ ] **Step 3: Verify in browser**

Scroll to the bottom. You should see:
- A full-screen dark section with a very subtle warm image backdrop (amber/terracotta tint)
- "Let's create something extraordinary together" headline — "extraordinary" in italic gold
- 3 form fields (name, company, message) with subtle glass-style borders
- Gold "Start the Conversation →" button
- Below: a slim one-line footer with links and copyright

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: chapter 6 — full-screen invitation and slim footer"
```

---

## Task 9: GSAP — Chapter Scroll Animations

**Files:**
- Modify: `index.html` — `<script>` block (GSAP section at the bottom)

- [ ] **Step 1: Replace the existing GSAP block with expanded animations**

Find this block in `<script>`:
```javascript
gsap.registerPlugin(ScrollTrigger);

gsap.to('.h-tl', {opacity:1,x:0,duration:1.0,delay:.4,ease:'power3.out'});
gsap.to('.h-tr', {opacity:1,x:0,duration:1.0,delay:.6,ease:'power3.out'});
gsap.to('.h-bl', {opacity:1,y:0,duration:.8,delay:.9,ease:'power3.out'});
gsap.to('.h-bc', {opacity:1,y:0,duration:.8,delay:1.0,ease:'power3.out'});

gsap.utils.toArray('.reveal').forEach(el=>{
  gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',
    scrollTrigger:{trigger:el,start:'top 85%',once:true}});
});

document.querySelectorAll('.stat-num[data-target]').forEach(el=>{
  const tgt=parseInt(el.dataset.target);
  ScrollTrigger.create({trigger:el,start:'top 82%',once:true,
    onEnter(){gsap.to({v:0},{v:tgt,duration:2.2,ease:'power2.out',onUpdate(){el.textContent=Math.round(this.targets()[0].v).toLocaleString()+'+';}});}
  });
});
```
Replace with:
```javascript
gsap.registerPlugin(ScrollTrigger);

/* ── HERO ENTRANCE ── */
gsap.to('.h-tl', {opacity:1,x:0,duration:1.2,delay:.5,ease:'power3.out'});
gsap.to('.h-tr', {opacity:1,x:0,duration:1.2,delay:.7,ease:'power3.out'});
gsap.to('.h-bl', {opacity:1,y:0,duration:1.0,delay:1.0,ease:'power3.out'});
gsap.to('.h-bc', {opacity:1,y:0,duration:1.0,delay:1.1,ease:'power3.out'});

/* ── REVEAL: all .reveal elements ── */
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 48 },
    { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    }
  );
});

/* ── STAT COUNTERS ── */
document.querySelectorAll('.stat-num[data-target]').forEach(el => {
  const tgt = parseInt(el.dataset.target);
  ScrollTrigger.create({
    trigger: el, start: 'top 82%', once: true,
    onEnter() {
      gsap.to({ v: 0 }, { v: tgt, duration: 2.4, ease: 'power2.out',
        onUpdate() { el.textContent = Math.round(this.targets()[0].v).toLocaleString() + '+'; }
      });
    }
  });
});

/* ── EXPERIENCE CARDS: staggered entrance ── */
gsap.utils.toArray('.exp-reveal').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, scale: 0.97 },
    { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 92%', once: true }
    }
  );
});

/* ── CHAPTER EYEBROWS: slide in from left ── */
gsap.utils.toArray('.eyebrow').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, x: -20 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    }
  );
});

/* ── CHAPTER TITLES: slow rise ── */
gsap.utils.toArray('.ch-title').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    }
  );
});

/* ── DESTINATION CARDS: staggered ── */
gsap.utils.toArray('.dest-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: (i % 3) * 0.12,
      scrollTrigger: { trigger: card, start: 'top 90%', once: true }
    }
  );
});

/* ── MOMENTS STRIP: staggered ── */
gsap.utils.toArray('.moment-item').forEach((item, i) => {
  gsap.fromTo(item,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.08,
      scrollTrigger: { trigger: '.moments-strip', start: 'top 85%', once: true }
    }
  );
});

/* ── PEOPLE QUOTE: slow fade ── */
gsap.fromTo('.people-quote',
  { opacity: 0, x: 24 },
  { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '.people-quote', start: 'top 85%', once: true }
  }
);
```

- [ ] **Step 2: Remove the old tilt mouse-effect block (it was for the now-removed service cards)**

Find and delete this block:
```javascript
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(700px) rotateX(${-y*14}deg) rotateY(${x*14}deg) translateZ(12px) translateY(-10px)`;
  });
  card.addEventListener('mouseleave',()=>{ card.style.transform=''; });
});
```

- [ ] **Step 3: Verify animations in browser**

Open `index.html`. Do a full scroll top-to-bottom slowly:
- Hero: h-tl/h-tr/h-bl/h-bc all animate in on load
- Experience cards: each fades/scales in as it enters the viewport
- Eyebrow labels: slide in from left
- Chapter titles: slow upward rise
- People section: portrait and text fade in; quote slides from right
- Moments: strip items stagger in
- Destination cards: stagger in 3-at-a-time
- Stats counter: numbers count up when scrolled into view
- Invitation: form area fades in

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: GSAP chapter animations — reveals, counters, stagger"
```

---

## Task 10: Final Visual Pass + Polish

**Files:**
- Modify: `index.html` — minor CSS tweaks based on visual inspection

- [ ] **Step 1: Fix `.reveal` initial state conflict**

The existing CSS sets `.reveal { opacity: 0; transform: translateY(40px); }`. GSAP now uses `fromTo` instead of `to`, so the CSS initial state is no longer needed and may conflict on elements that weren't GSAP targets. Update it to be safe:

Find in `<style>`:
```css
    .reveal { opacity: 0; transform: translateY(40px); }
```
Replace with:
```css
    .reveal { opacity: 0; }
```

- [ ] **Step 2: Add scroll-margin-top to chapters so nav links land correctly**

Add to `<style>` just before `</style>`:
```css
    /* ── SCROLL OFFSET FOR FIXED NAV ── */
    #experience, #people, #moments, #world, #invitation {
      scroll-margin-top: 80px;
    }
```

- [ ] **Step 3: Open in browser and do a complete visual walkthrough**

Check each section for:
- [ ] **Arrival:** Warm image backdrop visible, globe centered, Playfair headline, gold CTA buttons
- [ ] **Stats bar:** Visible just below hero, counters animate on scroll
- [ ] **The Experience:** 5 cinematic cards, each ~88vh, image + dark gradient overlay, Playfair headings
- [ ] **The People:** 2-column layout, portrait left, quote with gold border right
- [ ] **The Moments:** 6 images in staggered film-strip, hover reveals location label
- [ ] **The World:** 6 destination cards in 3-column grid, hover scales image and reveals description
- [ ] **The Invitation:** Full-screen warm dark section, form with glass inputs, gold submit button
- [ ] **Footer:** Slim single-line strip with links and copyright
- [ ] **Nav links:** Clicking "The Experience", "The People", "The World", "Plan Your Journey" all scroll to correct sections
- [ ] **Scrollbar:** Still shows gold 3px scrollbar on right

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: final visual polish — scroll offsets, reveal fix"
```

---

## Self-Review Checklist

**Spec coverage:**
- [x] Cinematic, immersive, "different world" feeling → full-screen chapters with imagery
- [x] Warm and human tone → terracotta/amber overlays, portrait, personal quote
- [x] C-suite audience → confident copy, no feature bullets, evocative language
- [x] Chapter 1: Arrival → Task 3
- [x] Chapter 2: The Experience → Task 4
- [x] Chapter 3: The People → Task 5
- [x] Chapter 4: The Moments → Task 6
- [x] Chapter 5: The World → Task 7
- [x] Chapter 6: The Invitation → Task 8
- [x] Playfair Display serif → Task 1
- [x] Gold accent (#F5A800) kept → preserved throughout
- [x] Warm overlay tones (amber, terracotta) → Tasks 3 and 8 CSS
- [x] GSAP slow deliberate animations → Task 9
- [x] Placeholder images, swappable → `src` attributes in each task
- [x] Three.js globe preserved → untouched
- [x] Existing navbar evolved → Task 2
- [x] No backend (form UI only) → `onsubmit="return false;"` in Task 8
- [x] Single `index.html` → all tasks modify one file
