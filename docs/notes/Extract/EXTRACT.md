# NEW WINE SCHOOL OF THE SPIRIT — COMPLETE VISUAL DESIGN EXTRACTION

Source of truth: Current live version at http://localhost:3000/
Branch: sots-modified-build (commit 3be97d6)
Purpose: Authoritative reference for rebuilding this exact visual system on a new website.
Do not guess. Use only what is documented here.

---

## TABLE OF CONTENTS

1. JESUS / MOTION MAN BACKGROUND ASSET
2. NW / NEW WINE BACKDROP ASSET
3. BACKGROUND LAYERING AND COMPOSITION
4. COLOR SYSTEM
5. GRADIENT SYSTEM
6. TYPOGRAPHY SYSTEM
7. ANIMATIONS AND MOTION
8. DOM STRUCTURE AND SECTION MAP
9. SPACING AND LAYOUT
10. ASSET REFERENCE INDEX
11. CSS CLASSES REFERENCE
12. RESPONSIVE BEHAVIOR

---

## 1. JESUS / MOTION MAN BACKGROUND ASSET

MOST IMPORTANT — Read this section first.

What it is: A full-screen looping MP4 video of Jesus / a robed man. This is the base (bottom-most) visual layer of the entire website.

### Asset Details

Format:               MP4 video
Source URL:           https://res.cloudinary.com/dishitjng/video/upload/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4
Original resolution:  3840x2160 (4K UHD)
DOM element:          video
Position:             absolute inset-0 (covers 100% of the fixed background container)
Width:                w-full (100%)
Height:               h-full (100%)
Object fit:           object-cover
Scale:                scale-105 (5% zoom — prevents edge bleed)
Brightness:           brightness-[0.7] (darkened to 70%)
Blur:                 None
Opacity:              1 (full — controlled via brightness only)
Blend mode:           None (base layer)
Z-index:              Inside fixed inset-0 -z-10 container
Playback:             autoPlay, loop, muted, playsInline
Preload:              Default browser

The same Cloudinary URL is reused in the footer at opacity-15 (15%) for a subtle atmospheric footer background.

### JSX Source (exact, src/App.tsx lines 144-152)

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] scale-105"
>
  <source src="https://res.cloudinary.com/dishitjng/video/upload/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4" type="video/mp4" />
</video>
```

### Animation / Motion

- Movement type: Pre-rendered looping animation. Jesus / the figure moves within the video itself.
- CSS animation: None — video plays continuously.
- JavaScript animation: None — no scroll parallax, no mouse tracking, no JS transforms.
- Loop behavior: Native HTML video loop — seamless.
- Interaction response: None — purely atmospheric. Does not respond to scroll, mouse, or viewport.

---

## 2. NW / NEW WINE BACKDROP ASSET

### Asset Details

Format:       JPEG image
File path:    /logo-backdrop.jpeg (served from public/logo-backdrop.jpeg)
File size:    44,606 bytes (~44 KB)
DOM element:  img
Position:     absolute inset-0 (covers full viewport, same as video)
Width:        w-full (100%)
Height:       h-full (100%)
Object fit:   object-cover
Scale:        scale-105 (same 5% zoom as video)
Opacity:      opacity-80 (80%)
Blend mode:   mix-blend-overlay — KEY EFFECT. NW logo colour-blends over the Jesus video.
Brightness:   brightness-[0.8] (80%)
Blur:         None
Z-index:      Immediately above the video layer, still inside the -z-10 fixed container
Rotation:     None
Responsive:   Scales uniformly with object-cover at all breakpoints

NOTE: backdrop.jpg and backdrop2.jpg also exist in /public/. backdrop.jpg is 44,606 bytes (identical to
logo-backdrop.jpeg). They are likely copies. The ACTIVE file in use is logo-backdrop.jpeg.

### JSX Source (exact, src/App.tsx lines 155-159)

```tsx
<img
  src="/logo-backdrop.jpeg"
  alt="Global Backdrop"
  className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay filter brightness-[0.8] scale-105"
/>
```

### How the blend works

The mix-blend-overlay mode causes the NW logo bright colours to multiply against the dark Jesus video,
producing warm golden/amber/orange colour casts where the NW logo is bright, deep blacks where it is dark,
and the atmospheric cinematic glow that defines the site.

---

## 3. BACKGROUND LAYERING AND COMPOSITION

### Exact stacking order (bottom to top)

Layer 1 (bottom): HTML/body background — #050505 (near-black)
Layer 2:          Jesus MP4 video — absolute, full viewport, brightness 70%, scale 105%
Layer 3:          NW logo-backdrop.jpeg — absolute, full viewport, opacity 80%, mix-blend-overlay, brightness 80%
Layer 4:          Gradient veil — linear-gradient top-to-bottom: black/80 > transparent > black/80
Layer 5:          .noise-overlay — fixed, 100vw/vh, opacity 2%, z-index 9999
Layer 6:          Light rays — two 1px vertical lines (left 10%, right 15%), white/10 to transparent
Layer 7 (top):    Page content (nav, sections, footer)

### Gradient Veil (Layer 4) — exact JSX

```tsx
<div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80" />
```

Direction: vertical (top to bottom)
Stops: rgba(0,0,0,0.80) at top, transparent at center, rgba(0,0,0,0.80) at bottom
Purpose: Creates top/bottom black vignette framing the video

### Fixed Background Container (wraps layers 2-4)

```tsx
<div className="fixed inset-0 -z-10 pointer-events-none">
  {/* Layer 2: video */}
  {/* Layer 3: NW backdrop image */}
  {/* Layer 4: gradient veil */}
</div>
```

Position:       fixed — stays behind all content as user scrolls
Inset:          inset-0 — covers full viewport
Z-index:        -z-10 (z-index: -10) — behind all page content
Pointer events: none — non-interactive

### Light Rays (Layer 6)

```tsx
<div className="absolute top-0 left-[10%] w-[1px] h-[300vh] bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-0" />
<div className="absolute top-0 right-[15%] w-[1px] h-[300vh] bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-0" />
```

- 1px wide vertical lines
- Left line at 10% from left, Right line at 15% from right
- Height: 300vh (extends across top portion of page)
- Gradient: white/10 at top, transparent at bottom

---

## 4. COLOR SYSTEM

### CSS Custom Properties (src/index.css @theme block)

--color-accent:   #DFB15B   (Gold/amber — primary accent, RGB: 223, 177, 91)
--color-charcoal: #0a0a0a   (Near-black surface)

### Base Colors

Page background:  #000000 / #050505  (body, html, #root)
True black:       #000               (Section overlays, footer)
Charcoal:         #0a0a0a            (Deep surface)
Zinc dark:        zinc-950 / #09090b (Modal, tab pill background)
Primary accent:   #DFB15B            (All gold highlights, CTAs, icons)
White text:       #ffffff            (Primary text)
Subdued text:     rgba(255,255,255,0.6) (Body copy)
Faint text:       rgba(255,255,255,0.4) (Footer, captions)
Very faint text:  rgba(255,255,255,0.3) (Metadata, micro-copy)

### Accent Color Variants (all from #DFB15B)

Full accent:    text-[#DFB15B] / bg-[#DFB15B]
80% opacity:    text-[#DFB15B]/80
10% bg tint:    bg-[#DFB15B]/10
5% bg tint:     bg-[#DFB15B]/5
25% border:     border-[#DFB15B]/25
20% border:     border-[#DFB15B]/20

### Border Colors

Subtle section dividers: border-white/5
Card borders:            border-white/10
Accent borders:          border-[#DFB15B]/20 to /25

---

## 5. GRADIENT SYSTEM

### Global Background Gradient Veil

CSS: background: linear-gradient(to bottom, rgba(0,0,0,0.80), transparent, rgba(0,0,0,0.80));
Type: Linear, vertical
Stops: black/80 > transparent > black/80

### Hero Section Ambient Glow Blob

```tsx
<div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#DFB15B]/5 rounded-full filter blur-[140px]" />
```

Color: #DFB15B at 5% opacity
Size: 700x700px circle
Blur: 140px gaussian
Position: Centered horizontally, 40px above top of hero section

### Section Radial Overlays

Variant A (dark sections — top ellipse):
  radial-gradient(ellipse at top, rgba(255,255,255,0.03) 0%, transparent 70%)

Variant B (lighter sections — center ellipse):
  radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, transparent 60%)

Variant C (amber glow blob — mandate section, right side):
  background: rgba(223,177,91,0.05)
  filter: blur(100px)
  size: 400x400px, position: right -128px, top 25%

### Footer Gradient (over video)

  linear-gradient(to bottom, black, rgba(0,0,0,0.30), black)

---

## 6. TYPOGRAPHY SYSTEM

### Font Imports

Via Google Fonts (index.css line 1):
  Playfair Display SC (ital, wght: 400/700/900)
  EB Garamond (ital, wght: 400/500/600)
  Cinzel (wght: 400/500/600/700)

Via Fontshare (index.css line 2):
  Clash Display (wght: 200/300/400/500/600/700)
  Satoshi (wght: 300/400/500/600/700)
  General Sans (wght: 200/300/400/500/600/700)

Also in index.html head (preconnect and link tags):
  Cinzel, Cormorant Garamond, Playfair Display SC, EB Garamond (Google)
  Clash Display, Satoshi, General Sans (Fontshare)

### Font Role Mapping (@theme custom properties)

--font-heading:  Clash Display, sans-serif    (Headings, nav logo, hero title)
--font-body:     Satoshi, sans-serif          (Body paragraphs, descriptions)
--font-sans:     General Sans, sans-serif     (Labels, caps, tracking text, nav links)
--font-sacred:   Playfair Display SC, Cinzel  (Sacred/editorial elements)
--font-garamond: EB Garamond, Garamond        (Garamond editorial)

### Type Scale

Hero H2:       text-4xl sm:text-6xl md:text-8xl lg:text-9xl | font-medium | LetterCascade animated
Section H2:    text-4xl sm:text-5xl lg:text-6xl             | font-medium
Section H3:    text-4xl sm:text-5xl md:text-6xl             | font-medium
Body copy:     text-base sm:text-lg md:text-xl              | font-light  | leading-relaxed
Labels/badges: text-[10px]                                  | font-bold   | uppercase tracking-[0.25em]
Nav links:     text-xs                                       | font-bold   | uppercase tracking-widest
Micro-copy:    text-[9px] or text-[8px]                     | varies      | uppercase

### Letter Spacing

Global body:   letter-spacing: -0.01em
Labels:        tracking-[0.25em]
Nav:           tracking-widest
Footer meta:   tracking-[0.2em]

### Line Height

Hero headings:    leading-[0.95] (tight)
Mandate heading:  leading-tight
Body copy:        leading-relaxed

---

## 7. ANIMATIONS AND MOTION

### Scroll Reveal System (CSS)

```css
.reveal {
  opacity: 0;
  transform: translateY(40px);
  filter: blur(8px);
  transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}
.delay-100 { transition-delay: 100ms; }
.delay-200 { transition-delay: 200ms; }
.delay-300 { transition-delay: 300ms; }
.delay-400 { transition-delay: 400ms; }
```

JavaScript trigger (IntersectionObserver, threshold: 0.08):
```ts
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('active');
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
```

### Hero Animations

- Flame icon on badge: animate-pulse
- ChevronDown scroll indicator: animate-bounce
- Hero heading: LetterCascade component (src/components/LetterCascade.tsx) — each letter animated individually

### Hover Lift Utility

```css
.hover-lift {
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.hover-lift:hover {
  transform: translateY(-8px) scale(1.01);
}
```

### Luxury Glow Card Hover

```css
.luxury-glow-card:hover {
  border-color: rgba(223,177,91,0.25);
  box-shadow: 0 0 40px rgba(223,177,91,0.04), inset 0 1px 1px rgba(255,255,255,0.05);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
```

### CTA Button Hover

transition: all 300ms;
hover: scale-[1.03]

### Navbar Scroll Transition (when window.scrollY > 40)

Adds: bg-black/75, border-white/10, shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)], backdrop-blur-2xl

---

## 8. DOM STRUCTURE AND SECTION MAP

### Root Hierarchy

```
html
  body.bg-[#050505].text-white
    div#root
      div.min-h-screen.bg-transparent.text-white.font-body.relative.overflow-x-hidden
        div.fixed.inset-0.-z-10.pointer-events-none        [BACKGROUND CONTAINER]
          video                                             [Layer 2: Jesus video]
          img[src="/logo-backdrop.jpeg"]                   [Layer 3: NW backdrop]
          div.gradient-veil                                 [Layer 4: gradient veil]
        div.noise-overlay                                   [Layer 5: fixed, z-9999]
        div[light-ray-left]                                 [Layer 6a: absolute, 10% left]
        div[light-ray-right]                                [Layer 6b: absolute, 15% right]
        nav#ministry-navigation                             [fixed, z-50]
        div#mobile-navigation-drawer                        [fixed, z-40, conditional]
        section#hero-portal
        section#ministry-mission
        Gallery (component)
        section#events-hub
        section#declarations-portal
        section#sermons-vault
        section#giving-portal
        section#land-project
        section#contact-registry
        footer
        div[sermon-modal]                                   [fixed, z-50, conditional]
```

### Section IDs (for scrollTo navigation)

hero-portal         Hero — full-screen welcome
ministry-mission    The Core Mandate / About
gallery             Visual Gallery (Gallery component)
events-hub          Equipping Streams / Calendar
declarations-portal Prophetic Declarations
sermons-vault       Teaching Vault / Sermons
giving-portal       Giving / Bank Details
land-project        Land Project Showcase
contact-registry    Location Map + Contact Form
ministry-navigation Fixed navigation bar

---

## 9. SPACING AND LAYOUT

### Max Width Container

All sections: max-w-7xl mx-auto (1280px max)

### Section Vertical Padding

Standard sections: py-16 (mobile) | sm:py-32 (desktop)
Hero:              pt-24 pb-16 (mobile) | sm:pt-32 sm:pb-24 (desktop)
Footer:            py-12 (mobile) | sm:py-20 (desktop)

### Section Horizontal Padding

px-4 sm:px-6 md:px-12

### Grid Systems

Mandate (About):   grid-cols-1 lg:grid-cols-12 — 6+6 column split
Events:            grid-cols-1 md:grid-cols-2 lg:grid-cols-3
Declarations:      grid-cols-1 md:grid-cols-3
Sermons:           grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
Giving:            grid-cols-1 lg:grid-cols-12 — 5+7 column split
Footer:            grid-cols-1 sm:grid-cols-2 lg:grid-cols-12

### Border Radii

Primary buttons:    rounded-full
Cards:              rounded-3xl
Modal:              rounded-2xl sm:rounded-3xl
Image containers:   rounded-3xl
Badge/label pills:  rounded-full
Tab pills:          rounded-full

---

## 10. ASSET REFERENCE INDEX

### Video Assets

Asset:      Jesus / Motion Man
URL:        https://res.cloudinary.com/dishitjng/video/upload/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4
Used in:    Global fixed background (Layer 2) + Footer (opacity 15%)

### Image Assets in /public/

logo-backdrop.jpeg        44,606 B    ACTIVE: NW backdrop overlay (mix-blend-overlay over video)
backdrop.jpg              44,606 B    Copy of logo-backdrop.jpeg (inactive)
backdrop2.jpg             44,022 B    Alt backdrop (inactive in current layout)
newwine-nexus1.jpeg       62,814 B    Mandate section image (SanctuaryImage const)
newwine-nexus2.jpeg       68,134 B    Available, not visible in main layout
nexuspic1.jpeg            38,421 B    Available, not visible in main layout
healing_streams.png      668,545 B    Healing Streams event imagery
healing_streams_v2.jpg    76,120 B    Healing Streams v2
spiritual-background.jpg  90,736 B    Available background
global-theme-bg.jpg       66,256 B    Available, not active in main layout
vision_surge.png         440,046 B    Vision Surge imagery
faith_image_raw.jpg      141,481 B    Faith image
dove.png                   5,802 B    Dove icon
new_dove.jpg               5,335 B    Dove icon alt
favicon.svg                9,522 B    Site favicon

### Src Assets

src/assets/images/spiritual_encounter_1782738842581.jpg   (SpiritualEncounterImage const — available)
src/assets/hero.png                                       (Available in assets folder)

---

## 11. CSS CLASSES REFERENCE

### Noise Overlay

```css
.noise-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  opacity: 0.02;
  z-index: 9999;
  pointer-events: none;
  background: url("data:image/svg+xml, SVG with fractalNoise baseFrequency=0.65 numOctaves=3");
}
```

(Full SVG data URI is in src/index.css line 50)

### Liquid Glass (defined in index.css, available for use)

```css
.liquid-glass {
  background: rgba(255, 255, 255, 0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: none;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}
.liquid-glass::before {
  content: '';
  position: absolute; inset: 0; border-radius: inherit; padding: 1.4px;
  background: linear-gradient(
    180deg,
    rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%,
    rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%,
    rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
```

### Stroke Text (hero secondary line — "of the Spirit")

```css
.stroke-text {
  -webkit-text-stroke: 1px rgba(255,255,255,0.2);
  color: transparent;
}
.stroke-text:hover {
  -webkit-text-stroke: 1px #DFB15B;
}
```

### Light Beam (defined in CSS, used as alternative to inline light rays)

```css
.light-beam {
  position: absolute; top: 0; width: 1px; height: 100%;
  background: linear-gradient(180deg,
    rgba(223,177,91,0) 0%, rgba(223,177,91,0.08) 50%, rgba(223,177,91,0) 100%
  );
  pointer-events: none;
}
```

---

## 12. RESPONSIVE BEHAVIOR

### Navbar

Mobile (less than lg): Logo + hamburger icon only. Menu hidden.
Desktop (lg+):         Full nav links + Telegram CTA button visible.
After 40px scroll:     Gains bg-black/75, backdrop-blur-2xl, border-white/10, shadow.

### Hero

Text scaling:  text-4xl > text-6xl > text-8xl > text-9xl
Buttons:       Stack vertically on mobile, horizontal row on sm+

### Sections

Layout:   Single column on mobile, multi-column at md and lg breakpoints
Padding:  py-16 on mobile, py-32 on sm+

### Background System

The fixed background (video + NW backdrop + gradient veil) is 100% viewport at ALL breakpoints.
No responsive adjustments — it fills the viewport identically on all screen sizes.

---

## FINAL IMPLEMENTATION NOTES

To reproduce the exact visual atmosphere on a new build:

1. THE VIDEO IS THE SOUL.
   Start with the Cloudinary Jesus video as position:fixed, full-viewport, z-index:-10.
   URL: https://res.cloudinary.com/dishitjng/video/upload/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4

2. THE NW BACKDROP IS THE COLOUR.
   Layer /logo-backdrop.jpeg above the video using mix-blend-overlay at opacity-80, brightness-[0.8].
   This gives the site its warm amber/gold atmospheric colour cast.

3. THE GRADIENT VEIL FRAMES IT.
   Apply from-black/80 via-transparent to-black/80 gradient over both layers for top/bottom darkening.

4. THE NOISE TEXTURE ADDS DEPTH.
   2% opacity SVG fractal noise overlay (fixed, z-9999) makes the background feel premium and tactile.

5. GOLD #DFB15B IS THE ONLY ACCENT COLOUR.
   Apply sparingly: labels, CTAs, borders, icon accents, and hover states only.

6. FONTS ARE THE EDITORIAL VOICE.
   Clash Display for headings. Satoshi for body. General Sans for labels/caps.

7. REVEAL ANIMATIONS ARE MANDATORY.
   Every section fades in from translateY(40px) blur(8px) on scroll.
   This is core to the premium feel and must be reproduced exactly.
