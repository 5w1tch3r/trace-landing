# TRACE Landing Page - Design & Copy Strategy

## Design System Analysis

The landing page uses the exact visual system extracted from the product screens:

### Colors
- Background: Pure black (#000000) with gradient accents
- Gradients: `linear-gradient(165-171deg, #252525 0%, #181818 50%, #0f0f0f 100%)`
- Text hierarchy via white opacity: 1.0 (primary), 0.7 (body), 0.6 (secondary), 0.5 (labels), 0.4 (placeholders)
- Interactive elements: `rgba(255,255,255,0.1)` for backgrounds

### Typography
- Font: SF Pro Text (Regular, Medium, Semibold)
- Hierarchy:
  - H1: 56px Semibold, tracking -0.629px
  - H2: 48px Medium, tracking -0.8px
  - H3: 20-32px Medium
  - Body: 16-18px Regular
  - Labels: 11px Medium uppercase, tracking 0.55px

### Components
- Inputs: 64px height, fully rounded (`rounded-[16777200px]`)
- Buttons: 64px height, fully rounded, white background
- Cards: 6px border radius, gradient background, `border-[rgba(255,255,255,0.1)]`
- Spacing: Generous (24px, 32px, 48px, 64px, 80px, 120px)

---

## Audience Segmentation

### Version 1: Festival Programmers / Talent Buyers

**Focus**: Speed, evidence, risk mitigation

**Key messaging adjustments**:
- Hero: "Should we book this artist in this market?"
- Problem focus: Market uncertainty, internal pressure, reputational risk
- Features emphasize: Regional activity, documented performances, booking sensitivity
- Tone: Direct, professional, evidence-first

**Example copy changes**:
```
Before (generic): "Make better decisions"
After (targeted): "Make defensible booking decisions with documented evidence"

Before (generic): "Know your artist"
After (targeted): "Understand regional activity before making an offer"
```

---

### Version 2: Cultural Institutions / Venues

**Focus**: Curatorial integrity, institutional responsibility, long-term reputation

**Key messaging adjustments**:
- Hero: "Program with confidence and institutional clarity"
- Problem focus: Curatorial responsibility, institutional values alignment, public accountability
- Features emphasize: Public signals, documented controversies, source transparency
- Tone: Thoughtful, institutional, values-oriented

**Example copy changes**:
```
Before (festival): "Should we book this artist in this market?"
After (institution): "Does this artist align with our institutional values?"

Before (festival): "Make defensible booking decisions"
After (institution): "Uphold curatorial integrity with evidence-based programming"

Before (festival): "Regional activity"
After (institution): "Cultural presence and community impact"
```

---

## Before → After Comparison

### Problem Section

**BEFORE (Generic SaaS)**
```
Headline: "Make better decisions faster"
Body: "Get insights into your data with our powerful platform."
```

**AFTER (Festival Programmers)**
```
Headline: "Booking decisions need evidence"
Body: "Without clear documentation of an artist's regional activity or public signals, 
programmers face internal pressure, reputational risk, and uncertainty in market fit."
```

**AFTER (Cultural Institutions)**
```
Headline: "Programming requires institutional clarity"
Body: "Cultural institutions need documented evidence of an artist's public statements 
and community impact to ensure alignment with institutional values and mission."
```

---

### Features Section

**BEFORE (Generic)**
```
Title: "Powerful Features"
Feature: "Data Analytics" - "Get insights from your data"
```

**AFTER (Festival Programmers)**
```
Title: "Intelligence for booking decisions"
Feature: "Regional activity" - "Where and how often the artist performs in a specific 
country. Documented evidence of market presence."
```

**AFTER (Cultural Institutions)**
```
Title: "Evidence for cultural programming"
Feature: "Community impact" - "Documented presence in cultural communities and 
alignment with artistic movements. Evidence of values and public positioning."
```

---

## Localization Strategy

### Ukrainian (Base Language)

**Tone adaptation**:
- More direct and formal
- Emphasis on professionalism and responsibility
- Strong institutional language

**Key translations** (conceptual, not literal):
```
English: "Should we book this artist in this market?"
Ukrainian: "Чи варто працювати з цим артистом на цьому ринку?"
(Emphasis on working relationship, not just transaction)

English: "Evidence-based decisions"
Ukrainian: "Рішення на основі фактів"
(Facts, not just evidence - more concrete)

English: "Public signals"
Ukrainian: "Публічні заяви та скандали"
(Statements and controversies - more explicit)
```

### German Alternative

**Tone adaptation**:
- Precise, technical language
- Emphasis on process and methodology
- Strong data/evidence framing

**Key translations** (conceptual):
```
English: "Should we book this artist in this market?"
German: "Ist dieser Artist für diesen Markt geeignet?"
(Is this artist suitable for this market - more analytical)

English: "Evidence-based decisions"
German: "Datenbasierte Entscheidungen"
(Data-based decisions - technical precision)

English: "Public signals"
German: "Öffentliche Vorfälle und Medienberichterstattung"
(Public incidents and media coverage - very explicit)
```

---

## Design Decisions

### Why This Structure?

1. **Hero with embedded CTA**: Puts the core action (search) front and center, matching product UX
2. **Problem → Solution pattern**: Establishes pain point before introducing features
3. **Grid layouts**: Uses 2-column and 4-column grids matching the product's structured approach
4. **Minimal decoration**: Large empty space on right side for 3D icons (like product screens)
5. **Card-based features**: Same gradient card style as product forms and buttons
6. **No dashboards/charts**: Landing page stays conceptual, not product screenshots

### What Makes It Premium?

- **Generous whitespace**: 120px section padding, 80px between major blocks
- **Typography scale**: Large headlines (56px, 48px) create confident hierarchy
- **Opacity hierarchy**: Sophisticated text treatments via white opacity levels
- **Gradient precision**: Exact gradient angles and color stops from product
- **Minimal color palette**: Only black, white, and opacity - no accent colors

---

## Implementation Notes

All components use inline styles for gradients to ensure exact color matching with product screens.
Typography uses SF Pro Text font family with specific weights and tracking values.
All measurements and spacing values extracted directly from Figma product screens.

The landing page feels like a natural extension of the product, not a separate marketing site.
