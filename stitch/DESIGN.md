---
name: Liquid Glass
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#cfc2d6'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#988d9f'
  outline-variant: '#4d4354'
  surface-tint: '#ddb7ff'
  primary: '#ddb7ff'
  on-primary: '#490080'
  primary-container: '#b76dff'
  on-primary-container: '#400071'
  inverse-primary: '#842bd2'
  secondary: '#c3c0ff'
  on-secondary: '#1d00a5'
  secondary-container: '#3626ce'
  on-secondary-container: '#b3b1ff'
  tertiary: '#4cd7f6'
  on-tertiary: '#003640'
  tertiary-container: '#009eb9'
  on-tertiary-container: '#002f38'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f0dbff'
  primary-fixed-dim: '#ddb7ff'
  on-primary-fixed: '#2c0051'
  on-primary-fixed-variant: '#6900b3'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#3323cc'
  tertiary-fixed: '#acedff'
  tertiary-fixed-dim: '#4cd7f6'
  on-tertiary-fixed: '#001f26'
  on-tertiary-fixed-variant: '#004e5c'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  headline-xl:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 40px
  container-padding-mobile: 20px
  gutter: 24px
  section-gap: 80px
---

## Brand & Style
The brand personality is high-end, futuristic, and ethereal. It targets a premium tech-savvy audience, evoking a sense of depth and tactile luxury through digital materials. 

The design style is a hybrid of **Glassmorphism** and **Liquid-Skeuomorphism**. It leverages deep-space backgrounds and organic mesh gradients to create a sense of infinite canvas. UI elements are treated as physical glass objects that possess refractive properties, light-catching edges, and glossy finishes. The interface should feel like a high-performance OS running on a futuristic device, where every surface is a luminous, polished lens.

## Colors
The palette is rooted in deep space neutrals with vibrant, liquid accents.

- **Primary & Secondary:** A high-vibrancy gradient from Purple (#A855F7) to Indigo (#4F46E5) is used for "Liquid" elements like primary buttons and active states.
- **Background:** The base is a deep Slate (#0F172A), layered with organic, blurred mesh gradients using Primary and Tertiary colors at 20% opacity to create a sense of nebula-like movement.
- **Glass Surfaces:** Containers use a semi-transparent white (10% opacity) to catch the light, while maintaining visibility of the background gradients.
- **Text:** High-contrast White (#FFFFFF) for titles to ensure readability against dark backgrounds, and muted Silver (#94A3B8) for secondary body text.

## Typography
The system utilizes **Hanken Grotesk** for its precise, modern, and high-performance feel, mirroring the clarity of SF Pro.

- **Headlines:** Set in Bold or Semi-Bold with tight tracking to give a "machined" look. Headlines should always be pure white to pierce through the glass backgrounds.
- **Body Text:** Uses the Regular weight in a muted silver color. This reduces visual noise and allows the glass edges and primary buttons to command more attention.
- **Labels:** Small caps or slightly tracked-out uppercase are used for category tags and navigation items to maintain a sophisticated, technical aesthetic.

## Layout & Spacing
The layout follows a fluid 12-column grid system with generous outer margins to let the glass elements "breathe" against the background.

- **Grid:** On desktop, use a 12-column grid with 24px gutters. On mobile, use a 4-column grid with 16px gutters.
- **Padding:** Internal container padding should be generous (min 32px) to prevent content from crowding the delicate glass edges.
- **Reflow:** Elements should stack vertically on mobile, with glass panels stretching full-width to maximize the backdrop-blur area.

## Elevation & Depth
Depth is the defining characteristic of this design system, achieved through transparency and refraction.

- **Backdrop Blur:** All glass surfaces must apply a `40px` backdrop-filter (blur).
- **The Glass Edge:** Every card and container features a `1px` solid stroke. Use a linear gradient for the stroke, running from top-left (white at 20% opacity) to bottom-right (transparent or primary color at 10% opacity) to simulate a light-catching bevel.
- **Shadows:** Use multi-layered ambient shadows. A primary soft shadow with a 30px blur and 15% opacity, and a secondary "contact" shadow with an 8px blur and 30% opacity to ground the element.
- **Z-Axis Hierarchy:** Higher elevation elements (like modals) should have a slightly higher opacity (15%) and a stronger backdrop blur (60px) than base-level cards.

## Shapes
Shapes are organic and sophisticated. 

- **Cards:** Use `16px` (rounded-lg) for standard cards to maintain a soft, approachable feel.
- **Buttons:** Use `12px` to `16px` (rounded-lg) for primary liquid buttons to simulate a "bead" of liquid.
- **Inputs:** Use `8px` (standard roundedness) for a more structured, functional appearance within the fluid layout.

## Components
Consistent application of the "Liquid" and "Glass" metaphors across the component library:

- **Liquid Buttons:** Primary buttons feature a vibrant Purple-to-Indigo gradient. Apply an `inner-shadow` (top-down, white, 20% opacity) and a subtle top-edge highlight (1px height white line at 40% opacity) to create a "wet glass" sheen.
- **Project Cards:** Deep glass panels with the 1px edge treatment. On hover, the background opacity should increase from 10% to 15%, and the border highlight should brighten.
- **Navigation Bar:** A fixed top-bar with 60px backdrop-blur and a bottom-only 1px white/transparent border.
- **Pillar Cards:** For "How I Work," use taller, vertical cards with increased internal vertical padding and centered typography.
- **Inputs:** Darker, more opaque backgrounds (20% opacity) with a subtle inner-glow when focused to indicate "active" glass.
- **Chips/Badges:** Small, pill-shaped glass elements with the 1px border, used for metadata or tags.