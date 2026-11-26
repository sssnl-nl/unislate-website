# Unislate Global Design & Architecture Rules for AI Agents

> **CRITICAL DIRECTIVE FOR ALL AI AGENTS & DEVELOPERS**  
> Every LLM agent, developer, and automated assistant working on this codebase **MUST** read, inspect, and strictly adhere to these instructions before making any modifications. Under no circumstances may an agent break or remove these global architectural foundations.

---

## 1. Universal Global Requirements (Must Be Present on EVERY Page)

Every page in this website (including `index.html`, `about.html`, `contact.html`, and any newly created pages) **MUST** include the following 4 core global architectural elements:

### A. Global Frame System (Left & Right Side Grids + Running Glow Ray)
The entire viewport is framed within a continuous double-line technical grid and traveling chrome/amber perimeter light rays.

**Required HTML Structure:**
```html
<div class="page-frame" id="pageFrame">
  <!-- Global Technical Double-Line Frame System & Traveling Perimeter Rays -->
  <div class="global-frame-system" id="globalFrameSystem" aria-hidden="true">
    <!-- Left Double Guide Lines -->
    <div class="frame-line frame-line-left-outer"></div>
    <div class="frame-line frame-line-left-inner"></div>

    <!-- Right Double Guide Lines -->
    <div class="frame-line frame-line-right-inner"></div>
    <div class="frame-line frame-line-right-outer"></div>

    <!-- Bottom Frame Boundary -->
    <div class="frame-line frame-line-bottom"></div>

    <!-- Traveling Dark Metallic Perimeter Light Rays -->
    <div class="frame-perimeter-ray ray-primary" id="framePerimeterRay1"></div>
    <div class="frame-perimeter-ray ray-secondary" id="framePerimeterRay2"></div>
  </div>

  <!-- Ambient Glass Flow Behind Content -->
  <div class="ambient-glass-flow" aria-hidden="true">
    <div class="ambient-glass-orb orb-1"></div>
    <div class="ambient-glass-orb orb-2"></div>
  </div>

  <!-- Page Content Goes Inside .page-frame -->
  ...
</div>
```

**Key Invariants:**
- The left and right double grid lines (`.frame-line-left-outer`, `.frame-line-left-inner`, `.frame-line-right-inner`, `.frame-line-right-outer`) **must span top to bottom continuously**.
- The traveling perimeter rays (`.frame-perimeter-ray`) are powered by CSS motion paths and `initGlobalFramePerimeter()` in `main.js`. They **must never be deleted, disabled, or hidden**.
- All page content and sections must remain nested inside `.page-frame`.

---

### B. Global Navigation Bar (Header)
The global header (`header.site-header`) provides:
- The fluted / frosted glass navigation bar (`fluted-glass.js`).
- Official Unislate white SVG logo linking to `/`.
- Unified navigation dropdowns and menu links.
- High-fidelity glossy metallic action button (`BOOK A DEMO`).
- Mobile hamburger menu toggle with smooth transitions.

**Rule:** Every page must reuse this exact global header structure. Do not create separate headers per page.

---

### C. Global Master Dark Footer
The global footer (`footer.site-footer-dark#cta`) is defined canonically in `components/footer.html`.

**Required Subsections:**
1. **Full-width CTA Banner (`.footer-cta-banner`):**
   - Satin diagonal ribbons background texture (`/assets/footer_ribbons.png`).
   - Dark background `#0E0B0A`.
   - Heading: *"Ready to run your people on one platform?"*.
   - Subtext: *"Bring hiring, expenses, projects, assets, forms and communication together, so your teams spend less time chasing and more time moving work forward."*.
   - Buttons: Glossy metallic `BOOK A DEMO` (`/#hero`).
2. **Navigation Section (`.footer-nav-section`):**
   - Unislate white logo (`/assets/logo_white.svg`) and brand tagline.
   - "Ask AI" providers row with buttons for **ChatGPT**, **Claude**, and **Grok**.
   - 3-column navigation: `EXPLORE`, `RESOURCES`, and `MORE`.
3. **Giant Outlined Vector Wordmark (`.footer-watermark-section`):**
   - Responsive vector SVG outlined "Unislate" text.
   - Continuous traveling orange linear gradient sweep beam (`#unislate-sweep-grad`).
   - Interactive cursor-tracked radial glow spotlight (`#footerWordmarkHoverCircle`) initialized by `initFooterWordmarkInteractive()` in `main.js`.
4. **Bottom Copyright Bar (`.footer-copyright-bar`):**
   - Notice: `© 2026 all copyright reserved. Built by Sagous`.
   - Social media vector icon links: X (Twitter), Instagram, Facebook.

**Rule:** `components/footer.html` is the single source of truth. Every page must contain the exact identical footer markup.

---

## 2. Strict Rule for External Reference Links & Sites

When the user or prompt provides an external reference link (e.g., from Framer, Dribbble, competitor websites, or third-party web pages):

> ### ⚠️ THE GOLDEN ADAPTATION LAW
> 1. **LAYOUT ONLY:** Take **ONLY** the UI layout, component arrangement, bento grid structure, and information hierarchy from the external reference.
> 2. **NEVER COPY STYLES:** Do **NOT** copy or adopt the external reference's background colors, light themes, random font families, typography styles, button shapes, borders, or aesthetic details.
> 3. **STRICTLY USE UNISLATE DESIGN TOKENS:** All adapted layouts must be skinned 100% with Unislate's design system:
>    - **Background Canvas:** `#0E0B0A` (obsidian dark) / `#000000`, card backgrounds `rgba(255, 255, 255, 0.03)`.
>    - **Accents & Glows:** Unislate brand orange (`#FF6600`), metallic chrome, champagne gold / amber rays.
>    - **Typography:**
>      - Primary Sans: `Inter, sans-serif`
>      - Display Headings: `Helvetica Neue, Inter, sans-serif`
>      - Code / Data / Monospace: `Geist Mono, monospace`
>    - **Typography Colors:** `#FFFFFF` (headings), `rgba(255, 255, 255, 0.7)` (subtext), `rgba(255, 255, 255, 0.45)` (muted).
>    - **Borders & Dividers:** `1px solid rgba(255, 255, 255, 0.08)`.
>    - **Buttons:** `.btn-glossy` (glossy metallic pill) and `.btn-dark-outline` (dark border button).
>    - **Cards & Glass:** `backdrop-filter: blur(16px)`, border radius `20px` or `24px` for bento cards.

---

## 3. Mandatory Pre-Flight Checklist for AI Agents

Before declaring any task complete, the agent **MUST** run through this checklist:

- [ ] **Frame Lines:** Are `.global-frame-system`, the 4 left/right double guide lines, and the bottom line present?
- [ ] **Perimeter Rays:** Are `#framePerimeterRay1` and `#framePerimeterRay2` present and animated?
- [ ] **Navbar:** Is the canonical `header.site-header` intact with working navigation and fluted glass?
- [ ] **Footer:** Does every HTML page match `components/footer.html` 100% identically (including the ribbon banner, Ask AI row, animated SVG wordmark, and copyright bar)?
- [ ] **Isolation Check:** Ensure `.site-footer-dark` retains `background-color: #0E0B0A !important;` so page-specific body classes cannot alter it.
- [ ] **Build Validation:** Run `npm run build` in the terminal to verify clean Vite compilation with 0 errors.

---

*Keep this document preserved in the workspace root. All future LLM agents must comply.*
