# DESIGN.md — Chandan S. Portfolio — Permanent Design Source of Truth

This document is the authoritative source of truth for all UI and visual design decisions for this portfolio website. Any future development must follow this design system exactly. Do not redesign, do not change the visual identity without explicit approval from the project owner.

---

## 1. Overall Design Philosophy

A premium, editorial, magazine-inspired developer portfolio. The design draws from cinematic black backgrounds with strategic deep-red oversized display typography. The aesthetic is minimal, high-contrast, and typography-led — content is structured with precision and generous negative space. The goal is to feel like a carefully art-directed developer portfolio, not a generic template.

Core principles:
- Black dominates every surface.
- Red is used for emphasis, large display type, and accent rules, and active states only.
- White carries primary headings and body copy.
- Grey handles secondary and muted information.
- Thin hairlines and borders structure the page.
- Minimal but intentional motion.

---

## 2. Reference Image Interpretation

The reference is a single-page editorial portfolio with:
- Near-black background.
- A giant red uppercase background typography (PORTFOLIO) bleeding behind the hero.
- Oversized condensed display name in white.
- Red professional-title labels.
- Thin horizontal separators between sections.
- Numbered content sections (01, 02, 03).
- Large project previews in a row.
- A vertical numbered work-process list with a connecting line.
- A strong final contact call-to-action.

This interpretation was adapted to Chandan's identity as a Java / full-stack developer (no fabricated metrics, no stock photography, no invented experience).

---

## 3. Exact Color Palette

| Purpose | Hex |
|---|---|
| Main background | `#080808` |
| Secondary background (cert section surfaces) | `#111111` |
| Primary red | `#C81024` |
| Deep red (hover/secondary red) | `#8F0B18` |
| Primary text | `#F5F5F5` |
| Secondary text | `#A3A3A3` |
| Borders / hairlines | `#292929` |
| Muted elements | `#666666` |

Rules:
- Never introduce blue, purple, green, orange, or unrelated accent colors.
- No multicolor gradients.
- No random colors for technology badges — all badges use border `#292929` border with `#F5F5F5` text, hover to `#C81024`.

Defined in `src/index.css` under `@theme` and used via Tailwind arbitrary values (`bg-[#080808]`, `text-[#C81024]`, `border-[#292929]`, etc.

---

## 4. Typography and Font Families

Fonts loaded via Google Fonts in `index.html`:
- Display / headings: **Anton** (condensed display).
- Body: **Inter** (clean sans-serif).
- Labels / mono: **IBM Plex Mono** (for section numbers, metadata, labels).

Defined in `src/index.css`:
```
--font-display: "Anton", "Bebas Neue", Impact, "Arial Narrow", sans-serif;
--font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
```

Utility classes:
- `.font-display` — Anton, used for all large uppercase headings and names).
- Body uses default `font-sans` (Inter).
- `.font-mono` for small labels, section numbers, metadata, and uppercase tracked labels.

---

## 5. Typography Hierarchy and Responsive Sizes

- Hero name (`h1): `.font-display text-[18vw] sm:text-[15vw] lg:text-[12rem] leading-[0.85] tracking-tight.
- Section headings (`h2`): `.font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide uppercase`.
- Project titles (`h3`): `.font-display text-2xl sm:text-3xl tracking-wide`.
- Capstone title: `.font-display text-3xl sm:text-4xl lg:text-5xl`.
- Body: `text-[15px] sm:text-base` leading-[1.7] / [1.75].
- Section meta labels: `font-mono text-xs uppercase tracking-[0.2em]`.
- Category labels (skills): `font-mono text-[11px] uppercase tracking-[0.18em]`.
- Nav links: `text-[12px] font-medium tracking-[0.12em] uppercase`.
- Never use text smaller than 11px for readable body never go below 11px).
- All display type is uppercase for headings and labels.

---

## 6. Spacing System

- Section vertical padding: `py-20 sm:py-24` (projects/certifications use `py-20 sm:py-28`).
- Section header bottom padding +` `pb-8 border-b border-[#292929]`.
- Content horizontal padding: `px-6 sm:px-10`.
- Grid gaps: `gap-8 lg:gap-12`.
- Consistent use Tailwind's default spacing scale for internal gaps.

---

## 7. Container Widths

- Maximum content width: `max-w-7xl` (80rem) centered with `mx-auto`.
- Applied to every section's inner wrapper.

---

## 8. Grid and Column Rules

- Hero: single column on mobile, 12-col grid on `lg`.
- Projects capstone: 12-col grid, text `col-span-6` each side on `lg`.
- Secondary projects: 12-col grid, image `col-span-5`, text `col-span-7`, alternating order.
- Education & Skills: 12-col grid, Education `col-span-6`, Skills `col-span-6` with left border divider on `lg`.
- Work process: 12-col grid, about text `col-span-5`, process list `col-span-7`.
- Contact rows: 12-col grid, label `col-span-3`, value `col-span-7`, action `col-span-2`.

---

## 9. Header and Navigation Specifications

- Sticky header, `z-40`, `border-b border-[#292929]`, `bg-[#080808]/90 backdrop-blur-sm`.
- Height: `h-16`.
- Left: `CHANDAN S.` in `.font-display text-lg`.
- Right (desktop): uppercase nav links HOME · ABOUT · PROJECTS · SKILLS · CERTIFICATIONS · CONTACT with `text-[12px] tracking-[0.12em]`, active link has a `#C81024` underline.
- Availability indicator: red pulsing dot + "OPEN TO OPPORTUNITIES" (desktop only, `xl`).
- Mobile: hamburger toggles a full-width drawer with numbered uppercase Anton links, closes on link click or Escape.

---

## 10. Hero Layout

- Full-bleed black section with `overflow-hidden`.
- Giant red `PORTFOLIO` background type centered, `opacity-[0.12]`, `text-[22vw] sm:text-[20vw] lg:text-[18rem]`, clipped by container.
- Red vertical accent bar on the left edge.
- Top meta row: left "MCA STUDENT · JAVA DEVELOPER" / right "BENGALURU, INDIA" with pulsing red dot.
- Name "CHANDAN S." in white Anton, "S." in red.
- Title row: "MCA STUDENT / JAVA DEVELOPER / ASPIRING SOFTWARE ENGINEER" (red + white).
- Intro paragraph (Inter, `#A3A3A3`).
- Actions: "View Projects" (red solid button), "Contact Me" (outlined button).
- Social row: GitHub, LinkedIn, Resume (mono labels with inline brand SVG icons).
- Bottom hairline bar: education meta + scroll link.
- No profile photograph (none available); typography-led hero.

---

## 11. Project Section Layout

- Heading: `01 / Work` + `SELECTED PROJECTS`.
- Capstone (01): featured large two-column layout.
  - Large red `01` number (`font-display text-6xl sm:text-7xl text-[#C81024].
  - Capstone label, title, overview, problem box (red left border, `#111` bg), 4-step implementation list, GitHub button.
  - Right: project image (16:10, `#111` bg, hover scale.
- Secondary projects (02–07): alternating two-column editorial rows.
  - Large red number, category label, title, description, GitHub link, image.
- All project images use `transition-transform duration-500 hover:scale-[1.02]`.

---

## 12. Education and Skills Layout

- Two-column on `lg`.
- Left: Education — vertical list with red dot markers, `border-l border-[#292929]`.
- Right: Technical Skills grouped by category (PROGRAMMING, BACKEND, FRONTEND, DATABASE, TOOLS).
- Skill labels: outlined pills `border border-[#292929]`, hover to `#C81024`.
- Category headings in red mono uppercase.

---

## 13. Certification Layout

- Secondary background `#111111`.
- Category filter tabs (All, Career & Professional, Cloud & Serverless, AI & Data Training).
- Editorial list: large red display number, title, issuer, date, View button.
- Click opens a lightbox modal with the certificate image, title, issuer, date, details, credential ID, Open Original + Verify links.
- Escape closes modal. Click outside closes modal closes.

---

## 14. Development-Process Layout

- Heading: `04 / Process` + `HOW I BUILD SOFTWARE`.
- Left column: short about paragraph.
- Right column: 5 numbered steps (UNDERSTAND → ANALYZE → DESIGN → DEVELOP → TEST & DELIVER).
- Each step: outlined number badge (`border border-[#292929]`, red number), title, description.
- Vertical connecting line (`bg-[#292929]` between badges.

---

## 15. Contact Section

- Heading: `05 / Contact` + `LET'S BUILD SOMETHING TOGETHER.` (three lines, "TOGETHER." in red).
- Contact rows: Email, Phone, GitHub, LinkedIn, Location.
- Each row: outlined icon badge + red mono label + value + action (Copy / Open / none).
- Prominent "Send an Email" red button.

---

## 16. Footer

- `bg-[#080808]`, `border-t border-[#292929]`.
- `CHANDAN S.` display name + subtitle.
- Essential nav links (uppercase).
- GitHub / LinkedIn brand SVG icons.
- Dynamic copyright year via `new Date().getFullYear()`.
- Back to top button.

---

## 17. Border and Radius Rules

- All borders use `#292929` (except red accent borders use `#C81024`).
- Border width: `1px` (hairlines).
- Corners: square (no border-radius) except skill pills use minimal rounded-none by default (radius-none`).
- No rounded corners on cards, buttons, images use sharp/square corners.
- Buttons: square corners (no radius).

---

## 18. Shadow Rules

- No drop shadows used.
- No glassmorphism.
- Hover states use color transitions only.
- Images use only `hover:scale-[1.02]` transition only.

---

## 19. Animation and Interaction Specifications

- Smooth scrolling (`scroll-behavior: smooth` in CSS, with scroll-padding-top.
- `Reveal` component (framer-motion): `opacity 0→1, y 12→0`, `duration 0.55s`, `once: true`. Honors `prefers-reduced-motion`.
- Hero background pulsing dot (`animate-ping` red dot in nav/hero).
- Project image hover scale.
- Nav link hover color transitions.
- Button hover color transitions.
- No parallax, no constant moving backgrounds, no animated cursors, no 3D.
- All animations respect `prefers-reduced-motion` (CSS `@media` block in `index.css`).

---

## 20. Responsive Breakpoints

- Mobile (< 640px): single column, stacked sections, scaled hero type, mobile nav drawer, vertical project layouts.
- Tablet (sm 640px, md 768px): adjusted spacing increases, two-column where appropriate.
- Desktop (lg 1024px, xl 1280px): full editorial 12-col grids, large background type, multi-column sections.
- Container `overflow-hidden` prevents horizontal overflow.
- Viewport meta: `width=device-width, initial-scale=1.0`.

---

## 21. Component Styling Conventions

- All sections use semantic HTML (`section`, `article`, `nav`, `footer`, `header`, `main`).
- Colors use Tailwind arbitrary values matching the palette above.
- Icons: lucide-react for generic icons; inline SVG for brand marks (GitHub, LinkedIn) since lucide-react 1.x removed brand icons.
- `Reveal` wraps reveal animations.
- `aria-*` attributes for accessibility.
- External links use `target="_blank" rel="noopener noreferrer"`.

---

## 22. Accessibility Requirements

- Skip-to-content link (sr-only focus:not-sr-only).
- Semantic HTML landmarks (`header`, `nav`, `main`, `footer`).
- `aria-label` on icon-only buttons.
- `aria-current="location"` on active nav links.
- `role="dialog" aria-modal="true"` on certificate modal.
- Escape key closes modal and mobile nav.
- Focus-visible outlines in red.
- `prefers-reduced-motion` honored.
- Color contrast: white `#F5F5F5` on `#080808` (high), secondary `#A3A3A3` on `#080808`).
- Images have descriptive `alt` text.
- Certificate images have meaningful alt text.

---

## 23. Design Restrictions

- Do not change the color palette.
- Do not change font families or sizes.
- Do not add gradients, shadows, glassmorphism, or new decorative elements.
- Do not introduce colors outside the palette.
- Do not add progress bars or fabricated skill percentages.
- Do not invent metrics, years of experience, client counts.
- Do not use fake screenshots or stock photography.
- Do not change the section order.
- Do not change the section order or layout structure.

---

## 24. Instructions for Future Development

1. Read this DESIGN.md before making any UI change.
2. Feature requests (add project, certificate, fix link, improve accessibility, fix bug) do NOT authorize redesign.
3. New components must follow the existing design tokens above.
4. Bug fixes must not cause unrelated visual changes.
5. Refactoring must preserve the established UI.
6. If a feature requires visual modification, explain the proposed change and wait for explicit approval.
7. Update DESIGN.md only when explicitly requested by the owner.
8. Do not overwrite or regenerate DESIGN.md automatically.

---

### DESIGN LOCK — DO NOT MODIFY WITHOUT EXPLICIT APPROVAL

This portfolio has an established visual identity and design system.

DESIGN.md is the authoritative source of truth for all UI and visual design decisions.

Any future AI agent, developer, or automated coding assistant working on this project MUST follow these rules:

1. NEVER automatically redesign the website.
2. NEVER automatically change the color palette.
3. NEVER change typography, font sizes, or font families without explicit approval.
4. NEVER change the established layout, spacing, section order, or component appearance without explicit approval.
5. NEVER introduce a new design system.
6. NEVER add gradients, colors, shadows, animations, or decorative elements outside the documented design system.
7. NEVER change the visual identity just because a different design looks more modern or attractive.
8. Feature development must preserve the existing visual appearance.
9. Bug fixes must not cause unrelated visual changes.
10. Refactoring must preserve the established UI.
11. New components must follow the existing design specifications.
12. If a requested feature requires a visual modification, explain the proposed modification and wait for my explicit approval.
13. Update DESIGN.md only when I explicitly request a design change.
14. Ordinary feature requests do NOT authorize visual redesign.
15. Do not overwrite or regenerate DESIGN.md automatically.
16. Before making future UI-related changes, read DESIGN.md and follow it.

### DESIGN CHANGE AUTHORIZATION

Only the project owner can authorize changes to the established design.

A request such as:
- Add a new project.
- Add a certificate.
- Update project descriptions.
- Fix a broken link.
- Add functionality.
- Improve accessibility.
- Fix a technical bug.

Does NOT authorize a redesign.

A request such as:
- Change the color palette.
- Redesign the hero.
- Change the typography.
- Modify the section layout.
- Replace the design system.

Requires explicit design approval.

If approval is unclear, preserve the existing design and ask before changing it.
