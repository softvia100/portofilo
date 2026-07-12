---
name: Cinematic Technicality
colors:
  surface: '#111317'
  surface-dim: '#111317'
  surface-bright: '#37393d'
  surface-container-lowest: '#0c0e12'
  surface-container-low: '#1a1c1f'
  surface-container: '#1e2023'
  surface-container-high: '#282a2e'
  surface-container-highest: '#333539'
  on-surface: '#e2e2e7'
  on-surface-variant: '#c8c4d8'
  inverse-surface: '#e2e2e7'
  inverse-on-surface: '#2f3034'
  outline: '#928ea1'
  outline-variant: '#474555'
  surface-tint: '#c7bfff'
  primary: '#c7bfff'
  on-primary: '#2a009f'
  primary-container: '#6e56ff'
  on-primary-container: '#fef9ff'
  inverse-primary: '#583ce9'
  secondary: '#edc068'
  on-secondary: '#412d00'
  secondary-container: '#755400'
  on-secondary-container: '#f9ca72'
  tertiary: '#4de082'
  on-tertiary: '#003919'
  tertiary-container: '#008543'
  on-tertiary-container: '#eeffed'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c7bfff'
  on-primary-fixed: '#170065'
  on-primary-fixed-variant: '#4014d2'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#edc068'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4200'
  tertiary-fixed: '#6dfe9c'
  tertiary-fixed-dim: '#4de082'
  on-tertiary-fixed: '#00210c'
  on-tertiary-fixed-variant: '#005227'
  background: '#111317'
  on-background: '#e2e2e7'
  surface-variant: '#333539'
  focus-ring: '#c7bfff'
  link: '#c7bfff'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 44px
    fontWeight: '700'
    lineHeight: '1.15'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md-mobile:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '600'
    lineHeight: '1.25'
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  code-mono:
    fontFamily: 'JetBrains Mono'
    fontSize: 15px
    fontWeight: '500'
    lineHeight: '1.5'
    letterSpacing: 0em
  arabic-display:
    fontFamily: Cairo
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1.35'
  arabic-headline:
    fontFamily: Cairo
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.45'
  arabic-body:
    fontFamily: Cairo
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.85'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  stack-xl: 96px
breakpoints:
  mobile: 0
  tablet: 600
  desktop: 1024
  wide: 1440
motion:
  duration-fast: 150ms
  duration-base: 250ms
  duration-slow: 400ms
  duration-hero: 900ms
  easing-standard: 'cubic-bezier(0.2, 0, 0, 1)'
  easing-emphasized: 'cubic-bezier(0.3, 0, 0, 1)'
  easing-decelerate: 'cubic-bezier(0, 0, 0, 1)'
elevation:
  level-0: none
  level-1: '0px 1px 2px rgba(0, 0, 0, 0.24)'
  level-2-bloom: '0px 20px 40px rgba(110, 86, 255, 0.05)'
  level-3-glow: '0px 0px 24px rgba(110, 86, 255, 0.25)'
state-layers:
  hover: 0.08
  focus: 0.12
  pressed: 0.12
  disabled: 0.38
z-index:
  base: 0
  sticky-nav: 100
  dropdown: 200
  modal-overlay: 300
  modal: 310
  toast: 400
---

## Brand & Style

This design system is engineered for a premium, enterprise-grade professional identity. It balances the precision of high-end software engineering with a cinematic, editorial flair. The aesthetic is "quietly technical" — avoiding the clutter of typical developer portfolios in favor of a meticulous, high-trust interface that feels both powerful and refined.

The design movement is **Minimalist-Glassmorphism**. It uses a dark-first approach where depth is communicated through translucent layers, subtle background blurs, and sharp, high-contrast typography. The experience should evoke a sophisticated IDE merged with a luxury digital journal. It is built to support bilingual (English/Arabic) contexts with seamless RTL transitions and typographic harmony.

**What this system deliberately avoids:** stock-photo warmth, decorative numbered markers where there's no real sequence, gradient text as a default flourish, and any language implying seniority the portfolio hasn't earned yet (see Voice & Tone). Precision is the flex, not adjectives.

## Signature Element

Every screen needs exactly one bold, memorable move — everything else stays quiet so this one thing lands. For this brief, the signature lives in the hero: a single line of real, working code appears to type itself out in `code-mono`, character by character, then dissolves and re-forms into the bold `display-lg` headline. It's a literal enactment of the site's thesis — code becoming interface — and it should only happen once, on first load (respecting `prefers-reduced-motion`, see Accessibility). Do not repeat this device elsewhere; a signature that repeats stops being a signature.

## Colors

The palette is anchored in a deep, obsidian-toned dark mode as the default state, built around the "electric indigo" primary accent.

- **Primary (Electric Indigo):** Primary actions, active nav states, links, focus rings, technical highlights.
- **Secondary (Warm Gold):** Reserved for genuinely high-value, low-frequency moments only — a featured-project badge, a certification, an "open to work" status pill. It should appear at most once or twice per viewport. Do not use it as a generic "senior" or seniority marker — this system does not claim seniority it hasn't earned; gold marks *specific, real* achievements, not a career-stage label.
- **Tertiary (Green):** Success states, "available" indicators, form validation — functional, not decorative.
- **Background/Surface:** Dark mode uses a lifted navy-black for layering (`surface-container-lowest` → `surface-container-highest` ascending). Light mode shifts to a clinical, airy white/grey that keeps the same engineering-precision feel — never a warm cream.
- **Transitions:** All color-mode shifts use `duration-base` (250ms) with `easing-standard`.

## Typography

Typography is the primary vehicle for the "technical" aesthetic. **Space Grotesk** gives headlines a geometric, architectural edge; **Inter** carries long-form body text with maximum legibility; **JetBrains Mono** is reserved for the signature code moment and any code snippets. For Arabic, **Cairo** mirrors the geometric weight of Space Grotesk for headlines while remaining comfortable at body size, so both languages carry equal visual authority — this is not a translated afterthought, it's a co-equal design.

- **Scale:** Large display sizes use tight negative letter-spacing to feel "locked-in." Arabic display/headline sizes run slightly larger than their English counterparts (e.g., 56px vs. 72px at display) because Cairo's letterforms need more room to keep the same visual weight.
- **Rhythm:** Strict vertical rhythm from the spacing scale only. Arabic body text uses 1.85 line-height vs. 1.6 for English, to accommodate the script properly.
- **Contrast:** Headlines always use full `on-surface`/`on-background`. Secondary/supporting text drops to 70–80% opacity of that same color — never a separate, disconnected grey.

## Layout & Spacing

A **Fixed-Fluid Hybrid Grid**: 12 columns, 1280px max-width, so the design stays readable (not stretched) on ultra-wide monitors.

- **Desktop (≥1024px):** 12 columns, 24px gutters, 64px side margins.
- **Tablet (600–1023px):** 8 columns, 16px gutters, 40px side margins.
- **Mobile (<600px):** 4 columns, 16px gutters, 20px side margins.

All spacing is composed *only* from the scale `[4, 8, 12, 16, 24, 32, 48, 64, 96, 128]` — never an arbitrary value. Sections are separated by `stack-xl` (96px) so each project and idea has room to breathe; that breathing room is what reads as "enterprise-grade" rather than a cramped indie-project feel.

## Motion & Animation

Motion is restrained and purposeful — one orchestrated moment (the hero, see Signature Element) beats scattered micro-animations everywhere.

- **`duration-fast` (150ms):** hover/press feedback on buttons, chips, links.
- **`duration-base` (250ms):** theme toggle, section reveals, tab switches.
- **`duration-slow` (400ms):** modal/overlay open, card image scale-on-hover.
- **`duration-hero` (900ms):** the one-time hero type-then-dissolve sequence.
- **Easing:** `easing-standard` for most UI transitions; `easing-emphasized` for the hero moment; `easing-decelerate` for anything entering the viewport on scroll.
- **Reduced motion:** when `prefers-reduced-motion` is set, the hero sequence shows the finished headline immediately (no typing/dissolve), scroll-reveals become simple opacity fades with no translation, and background gradient blobs stop drifting.

## Elevation & Depth

Depth comes from **glassmorphism and tonal layering**, not heavy drop shadows.

- **Level 0 (Base):** the background color, flat.
- **Level 1 (Cards/Containers):** surface color + 1px stroke (`outline-variant` at ~10% opacity in dark mode, a subtle grey in light mode) + `level-1` shadow.
- **Level 2 (Modals/Overlays):** surface color, `backdrop-filter: blur(12px)`, plus the `level-2-bloom` indigo-tinted shadow.
- **Level 3 (Interactive/hover):** `level-3-glow` — a soft, low-opacity indigo glow, never a hard shadow.

## Shapes

Shape language is **Soft (Level 1)** — precise, not playful.

- **Default radius:** 4px — inputs, small buttons, chips.
- **Large radius:** 8px — cards, containers.
- **Extra-large radius:** 12px — featured/hero containers.
- Fully-rounded (`full`) is reserved for status pills only (e.g., "Open for work"). Sharp-ish corners elsewhere signal precision.

## Iconography

Use a single, consistent line-icon set (Lucide or an equivalent open, permissively-licensed set) at 1.5px stroke weight — never mix icon families. Default size 20px inline with text, 24px in the nav bar. Every directional icon (arrows, chevrons, the scroll indicator) must mirror horizontally in the Arabic/RTL locale — this is a hard requirement, not a nice-to-have.

## Imagery & Illustration

No stock photography, no generic "developer typing on a laptop" imagery, and no fabricated client logos or testimonial headshots. Instead:

- **Project visuals:** real screenshots only, presented inside clean browser-chrome frames (web) or device frames (iOS/Android), never bare, uncropped screenshots.
- **Background atmosphere:** abstract gradient-mesh blobs derived only from the palette's primary/secondary hues, drifting slowly (respects reduced-motion).
- **Portrait (optional):** if a headshot is used at all, it should be a real, simply-lit photo — not a stylized corporate headshot with a stock gradient background.

## Accessibility

- Minimum contrast: 4.5:1 for body text, 3:1 for large text (24px+/bold 18px+), in both themes.
- Every interactive element gets a visible 2px focus ring in `focus-ring`, offset 2px from the element edge — never `outline: none` without a replacement.
- All directional icons and the scroll-progress indicator flip for RTL.
- Form fields always have a real visible label, never a placeholder standing in for one.
- Motion respects `prefers-reduced-motion` as detailed above.

## Components

### Buttons
- **Primary:** `primary-container` background, `on-primary-container` text, 4px radius, no shadow. Hover: brightness +10% over `duration-fast`.
- **Secondary:** transparent background, 1px `primary` border. Hover: fill with `primary` at 10% opacity.
- **Ghost:** no border, `primary` text — used for tertiary actions only (e.g., "Skip").

### Cards
- **Project cards:** Level 1 elevation, 1px `outline-variant` border. Hover: border transitions to `primary` over `duration-fast`, inner image scales to 1.05x over `duration-slow` with `easing-standard`.

### Chips/Tags
- **Tech-stack chips:** `label-caps` type, `primary` at 10% background opacity, `primary` text, tight padding.

### Input Fields
- Softly-boxed, background 5% darker than `surface`. Focus state: 2px `primary` bottom border plus the standard focus ring.

### Interactive Elements (RTL)
- All icons (arrows, chevrons) flip direction in the Arabic locale.
- Scroll-depth/progress indicators move right-to-left in RTL mode.

### Code Snippets
- Dedicated `code-mono` block on a `surface-container-low` background. Syntax highlighting uses only `primary` and `secondary` accents to stay on-brand — no unrelated syntax-theme colors.

## Voice & Tone

Handled in full in `CONTENT.md`, but the short version for anyone designing against this system: direct, plain-spoken, zero hype-adjectives ("world-class," "ninja," "ecosystem"). Confidence is demonstrated through precision and real specifics, not through claimed seniority or years not yet lived. If a design or copy choice is trying to *sound* impressive rather than *be* precise, cut it.

## Do / Don't

| Do | Don't |
|---|---|
| Dark-mode-first, hex-locked palette | Warm cream + terracotta or generic "AI portfolio" defaults |
| Real project screenshots in device frames | Stock photography or fabricated client logos |
| One signature motion moment | Animation scattered across every element |
| Honest, milestone-based timeline | Padded or vague "years of experience" claims |
| Numbered steps only for a real sequence | Decorative 01/02/03 markers with no real order |
| Gold accent for specific, real achievements | Gold/badge language implying unearned seniority |
