# Old Aberdeen: The Pilgrimage of Wisdom

A sophisticated Next.js 14 (App Router) website exploring the rich history, theological significance, and cultural treasures of Old Aberdeen, the University of Aberdeen, and King's College Chapel.

## Overview

This site is a comprehensive historical and cultural guide that examines:

- **The Founding** - How the University of Aberdeen was established in 1495 by Bishop William Elphinstone under Pope Alexander VI
- **King's College Chapel** - The architectural and theological significance of the chapel, modeled on Solomon's Temple
- **Treasures of Aberdeen** - Douglas Strachan's stained glass windows, the medieval Aberdeen Bestiary, and Scotland's first printed book
- **A Wolf in Sheep's Clothing** - Deeper philosophical currents exploring power, ideology, and the Fabian Society

## Features

### Design & Aesthetics
- **Sophisticated Color Palette**: Deep navy (#1E2761), cream/gold accents, warm stone tones
- **Typography**: Playfair Display for headings, Source Serif Pro and Inter for body text
- **Responsive Layout**: Mobile-first design with generous spacing and immersive feel
- **Beautiful Components**: Hero sections, pull quotes, timeline callouts, heritage cards, FAQ accordions

### SEO & AEO Optimization
- Comprehensive metadata and Open Graph tags on every page
- JSON-LD structured data for FAQ, Article, and WebSite schemas
- Clear H1/H2 hierarchy throughout
- Direct answers in opening paragraphs
- Internal linking between related content
- Schema markup for all major content types

### Performance
- Next.js 14 with App Router for optimal performance
- Tailwind CSS for lightweight, maintainable styling
- Image optimization ready
- Fast, semantic HTML

## Project Structure

```
old-aberdeen-site/
├── app/
│   ├── layout.tsx                 # Root layout with navigation, footer, metadata
│   ├── page.tsx                   # Homepage with hero, content cards, FAQ
│   ├── globals.css                # Tailwind directives and custom styles
│   ├── founding/
│   │   └── page.tsx               # The Founding page
│   ├── kings-college-chapel/
│   │   └── page.tsx               # King's College Chapel page
│   ├── treasures/
│   │   └── page.tsx               # Treasures of Aberdeen page
│   └── wolf-in-sheeps-clothing/
│       └── page.tsx               # Wolf in Sheep's Clothing page
├── components/
│   ├── Navigation.tsx             # Responsive navigation component
│   ├── Footer.tsx                 # Footer with links and about
│   ├── FAQSection.tsx             # Reusable FAQ with JSON-LD schema
│   ├── HeroSection.tsx            # Reusable hero section component
│   └── ArticleSchema.tsx          # Article schema JSON-LD component
├── public/                        # Static assets (images, favicon, etc.)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── next.config.js
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser and navigate to
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

## Content Pages

### Homepage (`/`)
- Hero section with site title and tagline
- Introduction to Old Aberdeen
- Four content cards linking to main sections
- FAQ section with 5 key questions

### The Founding (`/founding`)
- Story of Bishop Elphinstone and papal bull
- University motto and coat of arms symbolism
- Mercat Cross history and restoration
- Timeline of key dates
- 5 FAQs about the founding

### King's College Chapel (`/kings-college-chapel`)
- Architectural connection to Solomon's Temple
- Theology of the Eucharist and Bread of the Presence
- Douglas Strachan's stained glass windows
- Bishop Elphinstone's tomb
- Alexander Marshall Mackenzie's New King's (1912)
- 5 FAQs about the chapel

### Treasures of Aberdeen (`/treasures`)
- Douglas Strachan's biographical background and artistic achievement
- The medieval Aberdeen Bestiary and its symbolism
- Scotland's first printing press
- The Aberdeen Breviary (Scotland's first printed book, 1510)
- Pelican symbolism in medieval theology
- 5 FAQs about the treasures

### A Wolf in Sheep's Clothing (`/wolf-in-sheeps-clothing`)
- Machiavelli's philosophy and Cesare Borgia
- Saul Alinsky's Rules for Radicals
- The Fabian Society and patient revolution
- George Bernard Shaw's wolf window at LSE
- Thomas Davidson and the Fellowship of the New Life
- St Clement Danes Church and power/faith entanglement
- Edinburgh connections (Castle, St Giles', Old St Paul's)
- 5 FAQs about power and ideology

## Styling

The site uses Tailwind CSS with a custom color palette and extensive custom CSS for heritage and cultural aesthetics:

### Color System
- **Navy**: Deep navy for headings and primary elements (#1E2761)
- **Cream**: Warm cream/gold for accents (#ffd580)
- **Stone**: Warm stone tones for body text and secondary elements

### Key CSS Classes
- `.pull-quote` - Styled pull quotes with decorative elements
- `.timeline-item` - Timeline entries for important dates
- `.heritage-card` - Card component for content sections
- `.faq-item` - Interactive FAQ accordion
- `.hero-section` - Full-height hero with overlay

## SEO Considerations

Each page includes:
- Unique, compelling meta descriptions
- Open Graph tags for social media sharing
- Twitter card optimization
- JSON-LD structured data (FAQ, Article, WebSite schemas)
- Semantic HTML with proper heading hierarchy
- Internal linking strategy
- Image alt text placeholders

## Content Strategy

### AEO (Answer Engine Optimization)
- Direct answers in first paragraphs
- Clear question-answer structure
- FAQ sections with proper schema markup
- Comprehensive long-form content (800-1200 words per page)

### Meta Ads Optimization
- Punchy opening lines for ad copy
- Clear value propositions
- Compelling imagery placeholders
- Call-to-action links

## Future Enhancements

- Add high-quality heritage images
- Implement image optimization (next/image)
- Add visitor analytics
- Create blog section for deeper historical articles
- Add interactive timeline
- Implement search functionality
- Create PDF download guides
- Add guided tour feature

## Deployment

The site is ready to deploy on:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any Node.js hosting

### Environment Variables
No environment variables required for basic functionality.

## License

© 2024 Old Aberdeen: The Pilgrimage of Wisdom. All rights reserved.

## Contact & Attribution

For more information about Old Aberdeen and the University of Aberdeen, visit:
- University of Aberdeen: https://www.abdn.ac.uk
- Visit Old Aberdeen: https://www.abdn.ac.uk/visit/

---

Built with Next.js 14, TypeScript, and Tailwind CSS.
