# Accrue Design System (Reverse-Engineered via REA)
*Target Source: [accrue.framer.ai](https://accrue.framer.ai/)*
*Reverse Engineered Architecture & Design Token Specification*

---

## 1. Color System & Design Tokens

### Core Canvas & Neutral Palette
| Token Name | Hex / Value | RGB | Role / Usage |
| :--- | :--- | :--- | :--- |
| `--color-canvas-black` | `#000000` | `rgb(0, 0, 0)` | Deepest backdrop layer |
| `--color-surface-obsidian` | `#0E0B0A` | `rgb(14, 11, 10)` | Core body background & primary card base |
| `--color-surface-card` | `#141416` / `#16161A` | `rgba(255, 255, 255, 0.03)` | Card surface elevation with backdrop blur |
| `--color-surface-hover` | `#1C1B1B` | `rgba(255, 255, 255, 0.06)` | Interactive element hover state |
| `--color-surface-subtle` | `#262323` | `rgb(38, 35, 35)` | Nested cards, pill badges, and input containers |

### Border & Divider Tokens
| Token Name | Hex / Value | RGBA | Role / Usage |
| :--- | :--- | :--- | :--- |
| `--border-subtle` | `#262323` | `rgba(255, 255, 255, 0.08)` | Default card & section separator borders (1px) |
| `--border-light` | `#333030` | `rgba(255, 255, 255, 0.12)` | Active states, hover border highlights |
| `--border-accent-glow` | `#ADFF304D` | `rgba(173, 255, 48, 0.3)` | Electric lime hover highlight & active border |
| `--border-glass` | `rgba(255, 255, 255, 0.15)` | `color-mix(in srgb, #fff 15%, transparent)` | Glassmorphism outer rim highlight |

### Accent & Brand Palette
| Token Name | Hex / Value | RGB | Role / Usage |
| :--- | :--- | :--- | :--- |
| `--accent-lime` | `#ADFF30` | `rgb(173, 255, 48)` | Signature primary CTA button, active indicators, success metrics |
| `--accent-emerald` | `#00E599` / `#10B981` | `rgb(0, 229, 153)` | Secondary success dots, streaming status badges |
| `--accent-cyan` | `#00D5FF` | `rgb(0, 213, 255)` | LiquidMetal mesh secondary blend & interactive nodes |
| `--accent-violet` | `#D469FF` | `rgb(212, 105, 255)` | LiquidMetal mesh tertiary blend & ambient glows |
| `--ambient-indigo-deep` | `#2F3375` | `rgb(47, 51, 117)` | Ambient corner glow radial gradients |
| `--ambient-cyan-deep` | `#2F6F9A` | `rgb(47, 111, 154)` | Ambient hero glow radial gradients |

### Typography Colors
| Token Name | Hex / Value | Description |
| :--- | :--- | :--- |
| `--text-primary` | `#FFFFFF` | Primary headers, active links, bold metrics |
| `--text-secondary` | `#E6E5E5` / `rgba(255, 255, 255, 0.7)` | Subheadings, card titles, key values |
| `--text-muted` | `#A1A1AA` / `rgba(255, 255, 255, 0.45)` | Body descriptions, table captions, footnote copy |
| `--text-subtle` | `#71717A` / `rgba(255, 255, 255, 0.3)` | Watermarks, inactive dates, subtle metadata |
| `--text-inverse` | `#0E0B0A` | Text on electric lime buttons and light badges |

---

## 2. Typography System & Font Stack

### Font Families
1. **Primary Sans-Serif Stack**: `Inter`, `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
2. **Display & Heading Alternates**: `Helvetica Neue`, `Inter`, `sans-serif`
3. **Monospace / Code & Numbers Stack**: `Geist Mono`, `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

### Typography Hierarchy Scale
| Level | Font Size | Line Height | Weight | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `56px` - `68px` | `1.08` | Bold (`700`) | `-0.035em` | Hero main headline |
| **Section Title (H2)** | `38px` - `44px` | `1.15` | Medium/Bold (`600-700`) | `-0.025em` | Capabilities, Use cases, How it works, Scale |
| **Subsection (H3)** | `24px` - `28px` | `1.25` | Medium (`500-600`) | `-0.015em` | Bento card headlines, Feature titles |
| **Card Header (H4)** | `18px` - `20px` | `1.35` | Medium (`500`) | `-0.01em` | Accordion questions, Metric card labels |
| **Body Large** | `17px` - `18px` | `1.55` | Regular (`400`) | `normal` | Hero subtext, Testimonial quotes |
| **Body Regular** | `14px` - `15px` | `1.5` | Regular (`400`) | `normal` | Bento card descriptions, FAQ answers |
| **Small / Badges** | `12px` - `13px` | `1.4` | Medium (`500`) | `+0.01em` | Status pills, changelog dates, tags |
| **Code / Monospace** | `13px` - `14px` | `1.45` | Regular/Medium (`400-500`) | `0` | MCP commands, API endpoints, status logs |

---

## 3. Layout, Spacing & Grid System

### Container Widths & Breakpoints
* **Max Viewport Container**: `1280px` centered with auto margins
* **Standard Content Width**: `1180px`
* **Text / Reading Container**: `760px`
* **Breakpoints**:
  * Desktop: `>= 1024px`
  * Tablet: `768px - 1023px`
  * Mobile: `< 768px`

### Padding & Margins
* **Page Gutter Padding**: Desktop `48px`, Tablet `32px`, Mobile `20px`
* **Section Vertical Padding**: Desktop `120px - 140px`, Mobile `72px - 84px`
* **Card Internal Padding**: Large cards `32px - 40px`, Compact cards `20px - 24px`

### Border Radii
* **Pill Badges & Buttons**: `9999px` (Fully rounded)
* **Large Containers & Bento Cards**: `24px`
* **Inner Cards & Dashboards**: `16px`
* **Input Fields & Small Items**: `8px - 12px`

### Shadow & Glassmorphism Tokens
* **Card Backdrop Blur**: `backdrop-filter: blur(16px)`
* **Navbar Glassmorphism**: `background: rgba(14, 11, 10, 0.8); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255, 255, 255, 0.08);`
* **Ambient Card Glow**: `box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08);`
* **Active Glow Elevation**: `box-shadow: 0 0 35px -5px rgba(173, 255, 48, 0.15), 0 20px 40px -15px rgba(0, 0, 0, 0.8);`

---

## 4. Reverse-Engineered Section Breakdown

```mermaid
graph TD
    A[Navigation Header - Sticky Glassmorphism] --> B[Hero Section with LiquidMetal Shader + Live Dashboard Graphic]
    B --> C[Trusted By Logo Marquee]
    C --> D[Capabilities Bento Grid - 4 Core Cards]
    D --> E[Use Cases Interactive Tabs - 5 Industry Verticals]
    E --> F[How It Works 3-Step Process - Orbiting Integrations]
    F --> G[Customer Story / Testimonial Showcase]
    G --> H[Built to Scale Interactive Metrics & Chart]
    H --> I[Security & Compliance Enterprise Credentials]
    I --> J[MCP & API Claude Terminal Integration]
    J --> K[Changelog & Release Notes Timeline]
    K --> L[FAQ Interactive Accordion System]
    L --> M[Bottom Conversion Banner with Dual CTAs]
    M --> N[Comprehensive Footer with Sitemap & Legal]
```

### 1. Navigation Header
* **Logo**: Custom geometric icon + wordmark "Accrue"
* **Desktop Menu Links**:
  * `Product`
  * `Solutions` (Dropdown mega-menu: M&A, Banking, Law firms, Insurance, Private equity)
  * `Case Study`
  * `Pricing`
  * `Company` (Dropdown menu: About, Changelog, Blog, Waitlist, Career, Terms, Contact, Privacy)
* **Actions**: Secondary CTA "Book a demo" + Primary CTA button "Start for Free" in electric lime (`#ADFF30`).
* **Mobile / Tablet**: Floating hamburger icon expanding into full-height sleek accordion drawer.

### 2. Hero Section
* **Pill Announcement**: Pulsing green dot + text `AI for finance teams`
* **Headline**: `The AI platform for finance teams that replaces manual work with real answers`
* **CTAs**: `Book a demo` (secondary dark glass button) and `Start for Free` (high-contrast electric lime button with subtle hover elevation).
* **Interactive Hero Graphic**:
  * Glassmorphism frame with simulated LiquidMetal ambient background shader.
  * Live revenue & analytics charts, real-time transaction ticker, floating AI query and response card.

### 3. Capabilities Bento Grid (4 Core Pillars)
1. **AI Analysis**: Interactive live chat preview (`Ask anything`, simulated conversation: *"Why did the numbers drop last month?"* -> *"Down 12.4% overall, and nearly all of it comes from a single segment..."* -> *"Which segment?"*, animated typing indicator).
2. **Realtime Dashboards**: Live overview streaming status (`Active users: 18,420 +4.2%`, `Requests/min: 2,940 +1.8%`, `Error rate: 0.4% -0.2%`, interactive weekly bar/line volume plot, service health pills: `API: Operational`, `Workers: Operational`, `Delivery: Degraded`).
3. **Flow Automation**: Visual node pipeline diagram (`Trigger: on new event` -> `Action: running` -> `Branch: IF MATCH Auto-approve 84% / ELSE Send to review 16%` -> `Complete: logged`).
4. **Smart Integrations**: Compact connectivity card illustrating read-only enterprise sync.

### 4. Use Cases (5 Tabbed Industry Verticals)
* Interactive tabbed filter with auto-switching or manual selection:
  1. **M&A**: *"Review the whole data room, not a sample."* (Prompt: `Summarise the key risks in this data room...`)
  2. **Banking**: *"Know where the exposure sits, every day."* (Prompt: `Show me which accounts need attention...`)
  3. **Law firms**: *"Search every matter you hold, in seconds."* (Prompt: `Find where this clause appears in our files...`)
  4. **Insurance**: *"Every claim checked against its policy."* (Prompt: `Check this claim against the policy on file...`)
  5. **Private equity**: *"Portfolio reporting, gathered and compared."* (Prompt: `Summarise how each company is doing...`)

### 5. How It Works (3-Step Connected Pipeline)
1. **Step 1 - Connect your data**: Banking, accounting, spreadsheets. Central graphic with an **orbiting animation** featuring 8 integration arms (Slack, Salesforce, HubSpot, Zendesk, Stripe, Banks, Docs, Ledgers).
2. **Step 2 - Ask in plain language**: Real-time typewriter prompt (*"What changed in spend this month?"* -> mapped to semantic layer).
3. **Step 3 - Check the work**: Every conclusion cites source files with deep links (*"Up 12% on last month"* -> `Q3_report.pdf Page 14`, `accounts.xlsx Row 212`).

### 6. Customer Stories / Testimonial
* Prominent executive quote from Colton Pond (Head of Partnership):
  > *"Accrue brings much-needed structure to our finance workflows. Complex systems are easier to manage and scale."*
* Impact stat pills: `Less manual work`, `Built to scale`.

### 7. Built to Scale Metrics & Live Chart
* Metrics counters:
  * `10,000+` teams on the platform
  * `500M+` records processed each month
  * `99.99%` uptime
  * `100+` integrations available
* Interactive volumetric graph scaling from `$0k` to `$100k` with glowing curve.

### 8. Security & Enterprise Compliance
* Verification badges:
  * **Independently audited**
  * **Encrypted end to end**
  * **SOC 2 Type II Certified**

### 9. MCP & API Integration (AI-Native Claude Protocol)
* Headline: `Works inside the AI tools your team already uses`
* Interactive CLI command box with 1-click copy:
  `claude mcp add accrue --transport http https://api.accrue.com/mcp`
* Claude desktop UI mockup showing live MCP agent prompt & response citation.

### 10. Always Improving (Changelog Feed)
* Date-stamped release items:
  * `Sep 24, 2026`: **Compare scenarios** (Put two versions of a plan side by side)
  * `Sep 11, 2026`: **Faster processing** (Large data sets now load noticeably quicker)
  * `Aug 29, 2026`: **Two-way sync** (Send approved changes back to connected tools)
  * `Aug 14, 2026`: **Custom rules** (Decide what gets flagged, and who hears about it)

### 11. FAQ Accordion
* 6 expandable accordions with smooth toggle animations and high contrast:
  1. *What does Accrue actually do?*
  2. *Which tools does Accrue connect to?*
  3. *How do we know the answers are right?*
  4. *Is our financial data secure?*
  5. *Do we need to replace our current tools?*
  6. *How long does it take to get started?*

### 12. Bottom CTA Banner & Footer
* High-impact CTA banner with ambient lighting and dual action buttons.
* Footer with 5 navigation columns (Product, Solutions, Resources, Company, Legal), brand tagline, and copyright.

---

## 5. Animation & Interaction Specifications
* **Orbit Animation**: Continuous `360deg` rotation (`animation: orbit 24s linear infinite`) for integration nodes.
* **LiquidMetal / Ambient Shader**: Dynamic canvas/CSS gradient mesh (`filter: blur(60px)`) blending `#ADFF30`, `#00D5FF`, and `#D469FF`.
* **Hover Micro-Interactions**:
  * Cards: `transform: translateY(-4px); border-color: rgba(173, 255, 48, 0.25);` with `cubic-bezier(0.16, 1, 0.3, 1)` easing.
  * Buttons: Scale `1.02` with localized radial glow.
* **Typing Simulation**: Staggered text reveal with blinking terminal cursor.
* **Interactive Accordion**: Smooth CSS grid or max-height transition (`0.3s ease-out`).
* **Copy to Clipboard**: Instant toast feedback changing button text from "Copy" to "Copied!".

---

## 6. Global Layout, Container & Alignment System

> [!IMPORTANT]
> **Mandatory Development Rule:**
> "Every new page, section, component and content block must use the shared global container and alignment system. Do not introduce independent horizontal margins, arbitrary left/right padding, custom maximum widths or separate grid boundaries unless the design explicitly requires a documented full-bleed or nested-layout exception."

### 1. Global Maximum Content Width
* **`--container-max-width: 1200px`**
* All primary content across all pages is bounded by a maximum width of `1200px` centered on the viewport (`margin: 0 auto;`).

### 2. Standard Horizontal Page Gutters
* **Desktop (`> 1024px`)**: `--gutter-desktop: 40px` (Active content box: `1120px`)
* **Tablet (`769px - 1024px`)**: `--gutter-tablet: 32px` (Active content box: `calc(100% - 64px)`)
* **Mobile (`<= 768px`)**: `--gutter-mobile: 20px` (Active content box: `calc(100% - 40px)`)
* Dynamic token: `--container-gutter` adjusts automatically via responsive media queries.

### 3. Responsive Container Behaviour Across Breakpoints
| Viewport Breakpoint | Max Width | Horizontal Gutters | Usable Content Width | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop (`> 1024px`)** | `1200px` | `40px` (left & right) | `1120px` | Centered with `margin: 0 auto;` |
| **Tablet (`769px - 1024px`)** | `100%` | `32px` (left & right) | Fluid (`100% - 64px`) | Fluid width, perfectly aligned gutters |
| **Mobile (`<= 768px`)** | `100%` | `20px` (left & right) | Fluid (`100% - 40px`) | Fluid width, compact touch-friendly gutters |

### 4. Shared Container Component & Class Usage
* Always use the canonical class `.container`:
  ```css
  .container {
    width: 100%;
    max-width: var(--container-max-width, 1200px);
    margin: 0 auto;
    padding: 0 var(--container-gutter, var(--gutter-desktop));
    position: relative;
    box-sizing: border-box;
  }
  ```
* **Strict Prohibition**: Never declare a custom max-width or horizontal padding on `.container` for any individual section (e.g. `.testimonial-section .container { max-width: 1024px; padding: 0 24px; }` is strictly prohibited).

### 5. Alignment Rules for Section Headings, Descriptions & Badges
* In left-aligned sections (e.g. Product Showcase, Core Values, Customer Stories / Testimonials, FAQ):
  * **Metallic Pill / Eyebrow Badge**: Must align flush to the left boundary of `.container` (`margin-left: 0; padding-left: 0;`).
  * **Section Title (`H2`)**: Must align flush to the exact same left boundary.
  * **Supporting Description / Subtitle**: Must align flush to the exact same left boundary.
* Do not apply custom horizontal padding to heading wrappers (e.g., `.testimonial-header`, `.values-header`, or `.faq-headline`).

### 6. Grid and Card Alignment Rules
* Grids and flex card rows (`.values-grid`, `.product-showcase-grid`, `.testimonial-cards-row`, bento cards):
  * Must span `100%` of the usable container width (`width: 100%; margin: 0;`).
  * The outer left edge of the first card must match the vertical alignment line of the section title and badge above it.
  * The outer right edge of the last card must terminate cleanly at the container's right boundary.
  * For expandable cards (e.g., `.testimonial-cards-row`), inactive cards maintain fixed compact widths while the active card flexes (`flex: 1 1 0px;`) to occupy the exact remaining width.

### 7. Nested Container Rules (No Double-Padding)
* **Never nest `.container` inside `.container`.**
* Child wrappers inside `.container` (such as `.faq-layout`, `.values-grid`, `.contact-layout-grid`) must have `padding: 0;` (or vertical padding only) so they do not compound with the container gutters.

### 8. Permitted Full-Bleed Layout Exceptions
The following visual elements are explicitly allowed to break outside the `1200px` container to span full-bleed (`100vw`):
1. **Outer Technical Frame System (`.global-frame-system`)**: Spans `1320px` max-width with dual running perimeter glow rays.
2. **Hero Wordmark & Grid (`.hero-brand-title`, `.hero-grid-pattern-canvas`)**: Fluid viewport-sized typographic display and interactive grid.
3. **Storytelling Sticky Section (`.story-scroll-section`)**: Viewport-height sticky canvas with frame grid lines.
4. **Partner Logo Strips / Infinite Marquees (`.partner-logos-strip`, `.line-ticker-wrap`)**: Edge-to-edge sliding marquee bands.
5. **Dark Footer (`.site-footer-dark#cta`)**: Full-bleed `#000000` obsidian backdrop, with inner navigation strictly constrained by `.container`.

### 9. Common Mistakes to Avoid
1. **Section-specific container overrides**: Adding custom `max-width` (e.g., `1024px`, `1080px`, `1280px`) on a single section.
2. **Hardcoded horizontal margins**: Adding arbitrary `margin-left: 24px;` or `left: 16px;` to nudge elements.
3. **Compound viewport paddings**: Using `padding: 0 5vw;` inside an already-padded container.
4. **Omitting the tablet gutter token**: Neglecting `--gutter-tablet: 32px`, resulting in awkward 40px desktop gutters on 769px screens.

### 10. Verification Steps for Checking Alignment on New Sections
1. Open Chrome DevTools and inspect any two adjacent sections (e.g., `#coreValues` and `#testimonials`).
2. Verify that `getBoundingClientRect().left` of the section badge matches the heading and the first card.
3. Verify that the left offset matches across adjacent sections:
   $$\text{Offset}_{\text{left}} = \frac{\text{Viewport Width} - \min(\text{Viewport Width}, 1200\text{px})}{2} + \text{Gutter}$$
4. Test responsiveness across key test widths:
   * **Desktop Large**: `1440px` (Gutter: `40px`, Left: `160px`)
   * **Desktop Standard**: `1280px` (Gutter: `40px`, Left: `80px`)
   * **Laptop / Narrow Desktop**: `1024px` (Gutter: `32px`, Left: `32px`)
   * **Tablet**: `834px` / `768px` (Gutter: `32px` / `20px`)
   * **Mobile**: `390px` (Gutter: `20px`, Left: `20px`)

