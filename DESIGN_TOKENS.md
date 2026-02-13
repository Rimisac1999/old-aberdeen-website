# Old Aberdeen Design System - Design Tokens

## Color Palette

### Primary Colors

#### Navy (Deep, Sophisticated)
```
Navy-50:   #f8f9fc  - Lightest tint
Navy-100:  #f0f3f9  - Very light
Navy-200:  #dce4f0  - Light
Navy-300:  #c7d5e7  - Light-medium
Navy-400:  #a8b8d8  - Medium
Navy-500:  #6b7fa6  - Mid-tone
Navy-600:  #4a5a7d  - Dark-medium
Navy-700:  #3a4563  - Dark (secondary headings)
Navy-800:  #1E2761  - Very Dark (primary headings)
Navy-900:  #151b47  - Darkest
```

**Usage**: Primary headings (Navy-800), secondary headings (Navy-700), backgrounds (Navy-900)

#### Cream/Gold (Warm Accent)
```
Cream-50:   #fffef9  - Brightest
Cream-100:  #fffdf3  - Very light
Cream-200:  #fff9e6  - Light
Cream-300:  #fff6d4  - Light-medium
Cream-400:  #ffe6a8  - Medium-light
Cream-500:  #ffd580  - Primary accent
Cream-600:  #e6b84d  - Dark accent
Cream-700:  #cc9d33  - Very dark
Cream-800:  #99761f  - Dark gold
Cream-900:  #664f14  - Darkest gold
```

**Usage**: Accent color (Cream-500), decoration, highlights, CTA elements

#### Stone/Brown (Warm Neutral)
```
Stone-50:   #fafaf9  - Brightest
Stone-100:  #f5f5f3  - Very light
Stone-200:  #e7e5e0  - Light
Stone-300:  #d3cfc7  - Light-medium
Stone-400:  #a39f95  - Medium
Stone-500:  #78746a  - Mid-tone
Stone-600:  #605c52  - Dark (secondary text)
Stone-700:  #504c42  - Darker text
Stone-800:  #3f3b31  - Very dark (body text)
Stone-900:  #2f2b21  - Darkest
```

**Usage**: Body text (Stone-800), secondary text (Stone-600), backgrounds

### Color Combinations

#### For Headings
```
Primary Heading Color: Navy-800 (#1E2761)
Secondary Heading Color: Navy-700 (#3a4563)
```

#### For Body Text
```
Primary Body: Stone-800 (#3f3b31)
Secondary Body: Stone-700 (#504c42)
Light Body: Stone-600 (#605c52)
```

#### For Accents & Decoration
```
Primary Accent: Cream-500 (#ffd580)
Secondary Accent: Navy-800 (#1E2761)
Tertiary Accent: Stone-600 (#605c52)
```

#### For Backgrounds
```
Light Background: Cream-100 (#fffdf3)
Dark Background: Navy-900 (#151b47)
Neutral Background: Stone-50 (#fafaf9)
Card Background: White (#ffffff)
```

---

## Typography

### Font Families

#### Serif Fonts (Heritage, Elegant)
```css
--font-playfair-display: 'Playfair Display', Georgia, serif;
--font-source-serif-pro: 'Source Serif Pro', Georgia, serif;
```

**Playfair Display**: Elegant, high-contrast serif
- Used for: H1, H2, H3, H4 headings
- Weight: 400 (regular), 500, 600, 700, 800, 900
- Source: Google Fonts

**Source Serif Pro**: Readable, classic serif
- Used for: Body text, longer prose
- Weight: 400 (regular), 500, 600
- Source: Google Fonts

#### Sans-Serif Font (Modern UI)
```css
--font-inter: 'Inter', system-ui, sans-serif;
```

**Inter**: Clean, modern sans-serif
- Used for: Navigation, UI elements, labels
- Weight: 300, 400, 500, 600, 700
- Source: Google Fonts

### Font Sizes

```
xs:    0.75rem   (12px)   - Captions, small text
sm:    0.875rem  (14px)   - Small text
base:  1rem      (16px)   - Default/body text
lg:    1.125rem  (18px)   - Paragraph text
xl:    1.25rem   (20px)   - Subheadings
2xl:   1.5rem    (24px)   - Small headings
3xl:   1.875rem  (30px)   - Medium headings
4xl:   2.25rem   (36px)   - Large headings
5xl:   3rem      (48px)   - Extra large headings
6xl:   3.75rem   (60px)   - Massive headings (hero)
```

### Line Heights

```
h1, h2, h3, h4, h5, h6: leading-tight (1.25)
p:                      leading-relaxed (1.625)
li:                     leading-relaxed (1.625)
```

### Font Weights

**Headings**:
- h1, h2, h3: font-bold (700)
- h4: font-semibold (600)

**Body**:
- Regular text: font-normal (400)
- Emphasis: font-semibold (600)

**Navigation**:
- Links: font-semibold (600)
- Labels: font-medium (500)

---

## Spacing

### Padding & Margins (Tailwind scale)

```
xs:  0.5rem    (8px)
sm:  1rem      (16px)
md:  1.5rem    (24px)
lg:  2rem      (32px)
xl:  3rem      (48px)
2xl: 4rem      (64px)
3xl: 6rem      (96px)
```

### Custom Spacing
```
18: 4.5rem   (72px)
22: 5.5rem   (88px)
26: 6.5rem   (104px)
```

### Section Spacing
```
Hero:        h-96 md:h-[32rem] lg:h-screen
Sections:    py-16 md:py-24
Card padding: p-8
Content max-width: max-w-4xl
```

---

## Component Styles

### Hero Section
```css
.hero-section {
  height: 24rem (mobile)
  height: 32rem (md)
  height: 100vh (lg)
  background: image overlay with gradient-navy
}

.hero-overlay {
  background: linear-gradient(135deg, rgba(30, 39, 97, 0.95), rgba(58, 69, 99, 0.95))
}

.hero-title {
  font-size: 5xl (mobile) → 6xl (desktop)
  color: Cream-100
  font-family: Playfair Display
}

.hero-subtitle {
  font-size: lg (mobile) → 2xl (desktop)
  color: Cream-100/90
  opacity: 90%
}
```

### Pull Quote
```css
.pull-quote {
  font-size: 2xl → 3xl
  color: Navy-800
  border-left: 4px Cream-500
  background: Cream-50
  padding: 1.5rem 1.5rem 1.5rem 1.5rem
  margin: 2rem 0

  ::before {
    content: '"'
    color: Cream-500
    font-size: 3xl
  }
}
```

### Timeline Item
```css
.timeline-item {
  background: Navy-50
  border-left: 4px Cream-500
  padding-left: 1.5rem
  padding-top/bottom: 1rem
  margin: 1.5rem 0

  .timeline-item-date {
    font-size: sm
    color: Navy-800
    font-weight: semibold
    letter-spacing: 0.1em
  }

  .timeline-item-description {
    color: Stone-700
    margin-top: 0.5rem
  }
}
```

### Heritage Card
```css
.heritage-card {
  background: white
  border: 1px Stone-200
  border-radius: 0.5rem
  padding: 2rem
  box-shadow: 0 1px 2px rgba(0,0,0,0.05)
  transition: box-shadow 300ms

  :hover {
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1)
  }

  h3 {
    color: Navy-800
    font-size: 2xl
    margin-bottom: 0.75rem
  }

  p {
    color: Stone-700
  }
}
```

### FAQ Item (Accordion)
```css
.faq-item {
  border-bottom: 1px Stone-200
  padding: 1.5rem 0

  .faq-question {
    font-size: lg
    color: Navy-800
    cursor: pointer
    display: flex
    justify-content: space-between
    align-items: center

    ::after {
      content: '+'
      font-size: 1.5rem
      transition: transform 300ms
    }
  }

  &.active .faq-question::after {
    content: '−'
  }

  .faq-answer {
    color: Stone-700
    max-height: 0
    overflow: hidden
    transition: max-height 300ms
  }

  &.active .faq-answer {
    max-height: 24rem
  }
}
```

### Navigation
```css
.nav-link {
  color: Stone-800
  font-family: Playfair Display
  font-size: sm
  text-transform: uppercase
  letter-spacing: 0.1em
  transition: color 200ms

  :hover {
    color: Cream-600
  }

  &.active {
    color: Cream-600
    border-bottom: 2px Cream-500
  }
}
```

### Footer
```css
.footer-section {
  border-top: 1px Navy-700
  background: Navy-900
  color: Cream-100
  padding: 4rem 1.5rem
  margin-top: 5rem

  .footer-heading {
    color: Cream-500
    font-family: Playfair Display
    font-size: xl
    font-weight: semibold
    margin-bottom: 1rem
  }

  .footer-link {
    color: Cream-100
    font-size: sm
    display: block
    padding: 0.5rem 0
    transition: color 200ms

    :hover {
      color: Cream-500
    }
  }
}
```

---

## Responsive Design

### Breakpoints
```
Mobile:  < 768px    (default Tailwind md)
Tablet:  768-1024px (md to lg)
Desktop: > 1024px   (lg and up)
```

### Responsive Classes Used
```
h1:     text-4xl md:text-5xl lg:text-6xl
h2:     text-3xl md:text-4xl lg:text-5xl
h3:     text-2xl md:text-3xl
p:      text-base md:text-lg
```

### Hero Responsive
```
Mobile:  h-96 (24rem)
Tablet:  md:h-[32rem] (32rem)
Desktop: lg:h-screen (100vh)
```

### Content Container
```
Mobile padding:  px-6
Max width:       max-w-4xl (36rem for 56 chars/line)
Grid:            grid-cols-1 md:grid-cols-2 lg:grid-cols-4
```

---

## Shadows & Effects

### Box Shadows
```
None:      box-shadow: none
SM:        box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05)
Base:      box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px 0 rgba(0,0,0,0.06)
MD:        box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)
LG:        box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)
```

**Used on**:
- Heritage cards: sm (default), lg (hover)
- Navigation: sm
- Footer links: none (text only)

### Gradients
```css
.gradient-navy {
  background: linear-gradient(135deg, rgba(30, 39, 97, 0.95) 0%, rgba(58, 69, 99, 0.95) 100%)
}

.gradient-stone {
  background: linear-gradient(135deg, rgba(96, 92, 82, 0.9) 0%, rgba(79, 76, 66, 0.9) 100%)
}
```

### Transitions
```
Default:  transition: all 200ms ease-in-out
Color:    transition: color 200ms
Shadow:   transition: box-shadow 300ms
Transform: transition: transform 300ms
```

---

## Border & Outline

### Border Colors
```
Primary:   Stone-200 (#e7e5e0)
Secondary: Stone-300 (#d3cfc7)
Accent:    Cream-500 (#ffd580)
```

### Border Widths
```
Thin:   border-1
Normal: border
Thick:  border-2
```

### Border Radius
```
None:   rounded-none
SM:     rounded-sm   (0.125rem)
Base:   rounded      (0.25rem)
MD:     rounded-md   (0.375rem)
LG:     rounded-lg   (0.5rem)
Full:   rounded-full (9999px) - for buttons
```

---

## State Variations

### Link States
```
Default:   color: Navy-800, decoration: Cream-500, underline-offset: 0.5rem
Hover:     color: Cream-600, decoration: Stone-600
Focus:     outline: 2px solid Cream-500
Active:    color: Cream-600 (nav)
```

### Button States
```
Default:   background: Navy-800, color: Cream-100
Hover:     background: Navy-700
Active:    background: Cream-500, color: Navy-800
Disabled:  opacity: 0.5, cursor: not-allowed
```

### Form States
```
Default:   border: Stone-200
Focus:     border: Cream-500, box-shadow: 0 0 0 3px Cream-100
Error:     border: Red-500
Success:   border: Green-500
```

---

## Accessibility

### Color Contrast
```
Navy-800 on Cream-100:  Ratio 15:1 ✓ (AAA)
Navy-700 on Cream-100:  Ratio 12:1 ✓ (AAA)
Stone-800 on Cream-100: Ratio 10:1 ✓ (AAA)
Navy-800 on white:      Ratio 11:1 ✓ (AAA)
```

### Touch Targets
```
Minimum height: 44px
Minimum width:  44px
Padding around: 0.5rem on each side
```

### Focus States
```
All interactive elements have visible focus states
Outline: 2px solid Cream-500
Offset: 2px
```

### Semantic HTML
```
h1:    Page title (one per page)
h2:    Major sections
h3:    Subsections
h4:    Sub-subsections
p:     Paragraphs
a:     Links with proper href
button: Interactive elements
nav:    Navigation regions
main:   Main content area
section: Content sections
article: Content articles
footer: Footer region
```

---

## Print Styles

```css
@media print {
  .no-print {
    display: none
  }

  a {
    text-decoration: none
    color: Navy-800
  }

  body {
    background: white
    color: Stone-900
  }
}
```

---

## Animation & Motion

### Transitions
```
Default duration:   200ms
Long duration:      300ms
Ease function:      ease-in-out
```

### Animations Used
```
FAQ accordion:      max-height 300ms (no transform)
Hero fade-in:       opacity 300ms
Card hover:         box-shadow 300ms
Color change:       color 200ms
Border emphasis:    border-color 200ms
```

### Reduced Motion
```
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important
    animation-iteration-count: 1 !important
    transition-duration: 0.01ms !important
  }
}
```

---

## Export Formats

### CSS Variables (in app/globals.css)
```css
:root {
  --color-navy-800: #1E2761;
  --color-navy-700: #3a4563;
  --color-cream-500: #ffd580;
  --color-cream-100: #fffdf3;
  --color-stone-600: #605c52;
  --color-stone-800: #3f3b31;

  --font-playfair-display: 'Playfair Display', serif;
  --font-source-serif-pro: 'Source Serif Pro', serif;
  --font-inter: 'Inter', sans-serif;
}
```

### Tailwind Configuration
See `tailwind.config.js` for complete configuration

### Figma Tokens (if needed)
```json
{
  "colors": {
    "navy": { "800": { "value": "#1E2761" } },
    "cream": { "500": { "value": "#ffd580" } },
    "stone": { "800": { "value": "#3f3b31" } }
  },
  "typography": {
    "heading": { "fontFamily": "Playfair Display" },
    "body": { "fontFamily": "Source Serif Pro" }
  }
}
```

---

## Usage Guidelines

### When to Use Each Color

**Navy-800 (Primary Heading)**
- Use for: Page titles, section headings, emphasis text
- Avoid: Body text (too dark), large backgrounds

**Cream-500 (Accent)**
- Use for: Links, borders, highlights, CTAs
- Avoid: Large backgrounds (eye strain), body text

**Stone-800 (Body Text)**
- Use for: Main paragraph text, body content
- Avoid: Headings (use Navy), backgrounds

**Navy-50 / Cream-100 (Backgrounds)**
- Use for: Card backgrounds, light sections
- Avoid: Small text backgrounds (poor contrast)

---

## Resources

- Color palette tester: https://www.tinycolor.io
- Contrast checker: https://webaim.org/resources/contrastchecker/
- Tailwind config: https://tailwindcss.com/docs/configuration
- Google Fonts: https://fonts.google.com
- Schema.org: https://schema.org

---

**Last Updated**: February 2025
**Version**: 1.0
**Status**: Production Ready
