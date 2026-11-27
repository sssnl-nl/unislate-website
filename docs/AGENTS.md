# AGENTS.md — Workspace Directives for AI Agents

> **MANDATORY RULES FOR ALL AI AGENTS WORKING IN THIS REPOSITORY**  
> Read and comply with [GLOBAL_DESIGN_RULES.md](file:///Users/arjun/Desktop/Unislate%20Website/GLOBAL_DESIGN_RULES.md) and [DESIGN_SYSTEM.md](file:///Users/arjun/Desktop/Unislate%20Website/DESIGN_SYSTEM.md) before making changes.

---

## 1. Global Shell Must Never Break
Every page (`index.html`, `about.html`, `contact.html`, and all future pages) **must** maintain:
1. **Left & Right Technical Grid Lines:** `.global-frame-system` with the double guide lines (`.frame-line-left-outer`, `.frame-line-left-inner`, `.frame-line-right-inner`, `.frame-line-right-outer`, `.frame-line-bottom`).
2. **Running Metallic Perimeter Glow Rays:** `#framePerimeterRay1` and `#framePerimeterRay2` animated via CSS motion path and `initGlobalFramePerimeter()` in `main.js`.
3. **Global Navigation Bar:** Canonical `header.site-header` with fluted glass styling, Unislate SVG logo, dropdowns, and glossy CTA button.
4. **Global Master Dark Footer:** Canonical `footer.site-footer-dark#cta` matching [components/footer.html](file:///Users/arjun/Desktop/Unislate%20Website/components/footer.html) byte-for-byte across all pages.

---

## 2. External Reference Sites & Links
When a user provides any external link (Framer, Dribbble, competitor site, etc.) as reference:
- **EXTRACT ONLY:** Layout structure, grid distribution, component groupings, and content flow.
- **NEVER COPY:** External colors, light backgrounds, random fonts, typography, button aesthetics, or borders.
- **ALWAYS APPLY:** Native Unislate design tokens:
  - Background: `#0E0B0A` obsidian canvas / `#000000`
  - Accents: Unislate brand orange (`#FF6600`) and metallic highlights
  - Fonts: `Inter` (sans), `Helvetica Neue` (display), `Geist Mono` (code/metrics)
  - Buttons: `.btn-glossy` and `.btn-dark-outline`
  - Cards: `backdrop-filter: blur(16px)` with `1px solid rgba(255, 255, 255, 0.08)`

---

## 3. Mandatory Pre-Flight Verification
Always verify:
1. `components/footer.html` is synced 1:1 across all HTML pages.
2. The global frame system and rays are intact on all pages.
3. Run `npm run build` to confirm 0 compilation errors.
