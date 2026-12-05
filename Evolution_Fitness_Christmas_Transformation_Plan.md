# Evolution Fitness — Christmas Website Transformation Plan

**Document type:** End-to-end implementation plan and execution brief  
**Target environment:** Antigravity with the existing project workspace open  
**Project:** Evolution Fitness Christmas campaign  
**Frontend baseline:** React + TypeScript + plain CSS  
**Deployment platform:** Vercel  
**Scope:** Full existing website — every current route, page, shared layout and relevant user journey

---

## 0. Mission and expected outcome

Transform the existing Evolution Fitness website into a polished, premium Christmas-season experience while preserving the current application architecture, business content, routes, backend integrations and working functionality.

The result should feel like a high-quality seasonal campaign designed for a premium fitness brand—not a generic Christmas template, not a basic recolour, and not the original website with snowflakes added over it.

The visual direction is **premium fitness at Christmas**: bold fitness imagery, confident typography, strong composition, elegant dark surfaces, selective Christmas red, evergreen and muted gold accents, subtle seasonal details, purposeful animation and excellent responsive behaviour.

The completed website must be:

- Visually distinctive, consistent and professionally art-directed.
- Clearly recognisable as Evolution Fitness.
- Christmas-themed without becoming childish, cluttered or overly decorative.
- Fully responsive across mobile, tablet, laptop and large desktop screens.
- Interactive, accessible and usable with keyboard and touch input.
- Fast enough for normal mobile connections and not overloaded with effects.
- Compatible with the existing React + TypeScript + plain CSS application.
- Compatible with the existing Vercel project and deployment configuration.
- Functionally equivalent to the original website unless an explicitly approved change says otherwise.
- Ready for a Vercel preview deployment so the client can review it before any production release.

## 1. Known project constraints

Treat the following as fixed constraints unless the existing codebase provides evidence that a detail is different:

| Area | Known information | Instruction |
|---|---|---|
| UI framework | React | Keep React; do not rebuild in another framework. |
| Language | TypeScript | Preserve TypeScript and use proper types. |
| Styling | Plain CSS | Continue with plain CSS; do not migrate the project to Tailwind or another styling system. |
| Hosting | Vercel | Preserve the existing Vercel setup and deployment behaviour. |
| Backend | Not yet known | Inspect the code and integrations. Do not replace or modify backend behaviour unnecessarily. |
| Scope | Entire website | Discover and cover every existing page, route and shared layout. |
| Brand | Evolution Fitness | Preserve the logo, brand identity, factual content and existing business information. |
| Client review | Preview before final release | Create a reviewable preview deployment and obtain approval before production deployment. |

### Non-negotiable restrictions

1. Do not convert the project to Next.js, Vue, Angular or another framework.
2. Do not migrate plain CSS to Tailwind.
3. Do not rewrite the application from scratch simply to achieve the design.
4. Do not delete, stub, mock or silently disable existing functionality.
5. Do not invent membership prices, promotions, discounts, schedules, trainer credentials, facilities, reviews, contact details or business claims.
6. Do not expose API keys, private environment variables, credentials or server secrets in client-side code.
7. Do not alter production data, production environment variables or live backend records as part of visual work.
8. Do not merge or deploy to production before the preview has been reviewed and approved.
9. Do not introduce a library just because it appears in this plan. Check whether it is compatible, useful and necessary first.
10. Do not use blue, cyan, purple, violet or blue-toned gradients in the Christmas visual system.

---

# Phase 1 — Workspace audit and baseline capture

**Goal:** Understand the real application before changing it. Antigravity already has access to the project workspace, so inspect the open workspace directly. Do not ask the user to upload or describe files that can be inspected in the workspace.

## 1.1 Inspect the project

Inspect the relevant project files and discover:

- `package.json` and the package manager/lockfile.
- The actual React entry point and application bootstrapping.
- TypeScript configuration and build scripts.
- Existing component, page, route and layout organisation.
- All current routes and navigation destinations.
- Existing CSS files, global styles, CSS variables and responsive breakpoints.
- Existing image, icon, font and other asset directories.
- Existing animation or UI libraries.
- Forms, validation, client-side state and user interactions.
- API clients, backend endpoints, authentication and data dependencies, if present.
- Environment variable names and usage. Never print secret values.
- Vercel configuration, build settings, redirects, rewrites and deployment assumptions.
- Existing tests, linting, type-checking and build commands.

Do not assume the application is a single-page homepage. Enumerate the routes and inspect the components used on each route.

## 1.2 Record the baseline

Before implementation:

1. Run the application using its existing documented development command.
2. Run the existing production build command.
3. Run existing type checks, linting and tests where available.
4. Visit each route and note any pre-existing errors or broken behaviour.
5. Capture screenshots of important routes at desktop and mobile widths where browser tools are available.
6. Record the current page content, links, forms, interactive controls and important user journeys.
7. Record any pre-existing build or runtime problems separately so they are not mistakenly attributed to the makeover.

Do not “fix” unrelated legacy issues without documenting them and confirming that the change is safe.

## 1.3 Produce an audit summary

Create a concise workspace audit containing:

- Framework and build setup confirmed from the code.
- Route/page inventory.
- Shared components and layouts.
- Main CSS structure.
- Existing external dependencies.
- Existing backend/API integrations, if any.
- Existing forms and important user flows.
- Existing assets worth retaining.
- Baseline build/test results.
- Risks or unknowns that could affect the transformation.

**Exit criteria:** The existing site can be run and its main routes and functionality are understood. No major implementation work starts before this baseline exists.

---

# Phase 2 — Content inventory and transformation mapping

**Goal:** Decide what changes visually and what must remain functionally unchanged.

## 2.1 Build a page and section inventory

For every discovered route, document:

- Page purpose.
- Existing sections and their order.
- Primary and secondary calls to action.
- Images and content used.
- Forms, links, data and interactions.
- Shared header, footer or layout dependencies.
- Mobile-specific behaviour.

The following section names are design suggestions, not assumptions. Only implement a section if it exists already or the client-approved content supports adding it:

- Announcement strip and navigation.
- Hero/banner.
- About or brand story.
- Membership/pricing plans.
- Gym facilities and equipment.
- Trainers/team.
- Testimonials/reviews.
- Gallery.
- Classes, schedules or services.
- Seasonal promotion or Christmas campaign.
- Contact, location and enquiry forms.
- Footer.

## 2.2 Create a preservation checklist

For each existing feature, mark it as:

- **Preserve:** Keep the same behaviour and content; update only presentation.
- **Improve visually:** Keep behaviour but improve layout, clarity or responsiveness.
- **New optional feature:** Add only if it is useful, supported by available content and does not create backend requirements without approval.
- **Needs client confirmation:** Business claims, new prices, offers, dates, schedules, gift products, campaign rules or other facts not present in the project.

Do not invent content to fill empty space. Use the existing copy or leave the section out until approved content is available.

## 2.3 Create a transformation matrix

For every route and section, record:

| Existing section/page | Current behaviour to preserve | Planned visual change | New component/dependency, if any | Test required |
|---|---|---|---|---|

**Exit criteria:** Every existing route and important interaction has an explicit preservation and redesign plan.

---

# Phase 3 — Creative direction and design system

**Goal:** Establish one coherent visual language before styling individual pages.

## 3.1 Core art direction

Use the direction **Premium Christmas Fitness**.

The website should combine:

- High-impact fitness imagery and a strong gym identity.
- Editorial-style typography and deliberate hierarchy.
- Rich dark surfaces and confident contrast.
- Seasonal colour used sparingly.
- Restrained Christmas lights, snow, gift and evergreen references.
- Clear calls to action and readable content.
- Motion that supports the experience rather than distracting from it.

Avoid:

- Generic e-commerce Christmas templates.
- Childish cartoon styling unless the existing brand clearly uses that style.
- Overuse of Christmas trees, Santa imagery, ornaments or emoji.
- Excessive glassmorphism, random gradients and glowing borders.
- A different unrelated visual style in every section.
- Large decorative elements that compete with gym imagery or calls to action.

## 3.2 Colour tokens

Use CSS custom properties in the existing global stylesheet or a dedicated theme stylesheet. Start with these values and refine them after reviewing the actual brand assets:

```css
:root {
  --color-bg: #101414;
  --color-bg-deep: #0B0D0C;
  --color-surface: #181D1B;
  --color-surface-raised: #202622;
  --color-christmas-red: #8E1D2C;
  --color-red-hover: #A62A39;
  --color-evergreen: #1F4836;
  --color-muted-gold: #C5A15A;
  --color-warm-white: #F5F2EB;
  --color-text: #F5F2EB;
  --color-text-muted: #A8AAA5;
  --color-border: rgba(245, 242, 235, 0.13);
  --color-focus: #D7B875;
}
```

Use the proposed colour proportions as a starting point:

- Approximately 70% charcoal/black and dark surfaces.
- Approximately 15% warm white and neutral shades.
- Approximately 10% Christmas red.
- Approximately 5% gold and evergreen accents.

These are visual guidelines, not hard mathematical limits. Maintain sufficient text contrast and use the actual Evolution Fitness brand colours where required.

**Strictly avoid blue, cyan, purple, violet, electric blue and blue-toned gradients.**

## 3.3 Typography

- Inspect the current logo and typography before choosing replacements.
- Use a bold, confident display style for major headings.
- Use a highly readable sans-serif for body text and UI controls.
- Limit the number of font families and weights.
- Use responsive font sizing, preferably with `clamp()` where suitable.
- Load fonts efficiently and avoid unnecessary font variants.
- Never sacrifice readability for visual styling.

Google Fonts: <https://fonts.google.com/>

## 3.4 Layout and spacing system

Define reusable spacing, container widths, radii, shadows and section spacing. Use consistent horizontal page padding and content widths. Give each section its own composition while keeping the full site visually related.

Use CSS variables for repeated values. Avoid scattering one-off pixel values across unrelated files.

## 3.5 Image and asset direction

- Prefer existing Evolution Fitness photographs and approved brand assets.
- Use genuine gym, equipment, training and trainer imagery where available.
- Do not replace authentic brand photography with generic Christmas stock images.
- If new imagery is required, use appropriate licensed assets and record their source/licence.
- Use dark overlays only where needed for text legibility.
- Choose `object-fit` and `object-position` intentionally for each responsive layout.
- Use descriptive alt text for meaningful images and empty alt text for purely decorative images.
- Use optimised image formats such as WebP or AVIF when supported by the current pipeline.

## 3.6 Design system deliverable

Before full implementation, establish:

- Colour tokens.
- Typography scale.
- Spacing and container rules.
- Button styles and states.
- Card styles.
- Border, radius and shadow conventions.
- Responsive breakpoints based on the existing application.
- Focus and disabled states.
- Motion principles.

**Exit criteria:** A small but complete design system exists and is used consistently in the first redesigned components.

---

# Phase 4 — Library and component strategy

**Goal:** Use a small set of compatible tools rather than installing every attractive UI library.

## 4.1 Preferred core libraries

Evaluate the current package setup first. If a suitable library is already installed, reuse it rather than adding a duplicate.

### A. Motion for React

Website: <https://motion.dev/>  
React documentation: <https://motion.dev/docs/react>

Recommended use:

- Hero text and image entrance.
- Scroll-triggered section reveals.
- Staggered card entrances.
- Button hover/tap feedback.
- Membership card interactions.
- Subtle transitions between UI states.
- Optional route transitions only if routing architecture supports them cleanly.

Use Motion as the primary React animation system. Do not install multiple animation libraries to perform the same tasks.

### B. tsParticles

Website: <https://particles.js.org/>  
GitHub: <https://github.com/tsparticles/tsparticles>

Recommended use:

- Optional subtle snowfall overlay.
- A small number of restrained seasonal particles.

Requirements:

- Use the official React integration appropriate for the installed tsParticles version.
- Confirm package names and setup against the current official documentation before installation.
- Keep the effect behind site content and use `pointer-events: none` for a purely decorative overlay.
- Do not block clicks or keyboard access.
- Reduce particle count on mobile and lower-powered devices.
- Disable or greatly reduce the effect when `prefers-reduced-motion: reduce` is active.
- Consider disabling snowfall on pages where it reduces readability or performance.

### C. Lucide React

Website: <https://lucide.dev/>

Recommended use:

- Navigation, menu, close, phone, mail, map, arrow and other functional icons.
- Fitness-related icons where a suitable icon exists.
- Consistent stroke weight and sizing.

Use icons to clarify actions, not as decoration in every heading.

## 4.2 Optional UI component sources

These are component libraries, inspiration sources or snippets. Their implementation requirements vary. Inspect each component before using it.

| Resource | Website | Best use | Integration rule |
|---|---|---|---|
| React Bits | <https://reactbits.dev/> | Text effects, animated visual components, backgrounds and interactions | Prefer React-compatible components; adapt styling to plain CSS. Do not add Tailwind solely for a component. |
| Aceternity UI | <https://ui.aceternity.com/> | Spotlight, card, border and background effects | Many examples use Tailwind or extra dependencies; port only suitable components to React + plain CSS. |
| Magic UI | <https://magicui.design/> | Marquees, counters, shimmer and text effects | Check its required stack and dependencies; adapt only if justified. |
| Uiverse | <https://uiverse.io/> | CSS buttons, loaders, toggles and simple effects | Copy and adapt the CSS/HTML into typed reusable React components; inspect quality and accessibility. |
| Animista | <https://animista.net/> | Small CSS keyframe effects | Use sparingly and consolidate keyframes into project stylesheets. |
| CSSFX | <https://cssfx.netlify.app/> | Small CSS interaction ideas | Use only lightweight, accessible effects. |

## 4.3 Optional animation assets

LottieFiles: <https://lottiefiles.com/>  
Lottie Web: <https://github.com/airbnb/lottie-web>

Use only if a small animation meaningfully improves the campaign. Verify each animation's licence and whether attribution or other restrictions apply. Do not include large or continuously looping animations merely for decoration.

## 4.4 Other design resources

- SVG Repo: <https://www.svgrepo.com/> — inspect individual asset licences.
- Haikei: <https://haikei.app/> — optional background shapes and SVG generation.
- Coolors: <https://coolors.co/> — palette exploration; keep the approved palette above.
- Google Fonts: <https://fonts.google.com/> — typography.

## 4.5 Dependency decision rules

Before installing any library:

1. Check whether the project already has an equivalent dependency.
2. Check current official documentation and React/TypeScript support.
3. Check package maintenance and compatibility with the project's React version.
4. Check bundle impact and whether the feature can be achieved with CSS.
5. Check the licence.
6. Explain why the package is needed.
7. Install only the package(s) required for the approved implementation.

Preferred starting combination:

- Motion for React — primary motion system.
- tsParticles — optional snowfall.
- Lucide React — icons.
- Selected React Bits or adapted CSS components — only when useful.
- Lottie — optional and limited.

Do not automatically install AOS, Anime.js, GSAP, ScrollReveal or other overlapping animation libraries alongside Motion. Add another animation tool only if there is a clearly documented feature that Motion and CSS cannot reasonably provide.

**Exit criteria:** The dependency list is justified, compatible with the existing application and intentionally small.

---

# Phase 5 — Shared layout and reusable UI foundation

**Goal:** Build the common components and visual rules before redesigning individual page sections.

## 5.1 Global theme

Implement the approved CSS variables, typography, base styles, container widths, responsive utilities and focus styles. Avoid broad global selectors that unintentionally change existing third-party widgets or embedded content.

## 5.2 Shared components

Create or adapt components only when they fit the existing architecture. Potential components include:

- `AnnouncementBar`
- `Navbar`
- `MobileNavigation`
- `Footer`
- `SectionHeading`
- `PrimaryButton`
- `SecondaryButton`
- `AnimatedButton`
- `Container`
- `Snowfall`
- `MembershipCard`
- `TrainerCard`
- `TestimonialCard`
- `GalleryItem`
- `ChristmasCampaignCard`

Do not create a separate component for every small wrapper. Keep the implementation understandable and aligned with existing project conventions.

## 5.3 Button and link states

Every interactive control must have:

- Default state.
- Hover state for pointer devices.
- Visible keyboard focus state.
- Active/pressed state where relevant.
- Disabled state where relevant.
- Clear accessible name and purpose.

Do not use a clickable `div` where a semantic button or link is appropriate.

## 5.4 Header and footer integration

Redesign shared header/footer components once and verify all routes that use them. Preserve destinations, contact links, external link behaviour and any existing mobile menu logic.

**Exit criteria:** Shared components work across all routes and do not break existing navigation or content.

---

# Phase 6 — Page-by-page Christmas redesign

**Goal:** Transform every existing route using the agreed design system and preservation matrix.

The sections below describe recommended treatments. Apply them only where the corresponding content exists or has been approved.

## 6.1 Announcement bar and navigation

Visual direction:

- A slim seasonal announcement strip if an approved message exists.
- Existing Evolution Fitness logo and brand identity.
- Clean desktop navigation with clear spacing.
- Tasteful red/gold accent on important actions.
- Subtle link hover/focus states.
- Mobile menu that is easy to open, navigate and close.

Functional requirements:

- Preserve all existing destinations.
- Preserve active route behaviour.
- Ensure menu closes after navigation where appropriate.
- Ensure Escape and keyboard operation work where applicable.
- Prevent the menu from causing horizontal overflow.
- Use an accessible menu button with an accurate expanded state.

## 6.2 Hero section

This is the highest-priority visual section.

Design requirements:

- Strong fitness-led image or video already approved for use.
- Confident headline and supporting copy.
- Clear primary CTA and secondary CTA where appropriate.
- Carefully controlled dark overlay for contrast.
- Intentional image crop on mobile and desktop.
- Subtle entrance motion for text and imagery.
- Optional low-density snowfall, only if it improves rather than distracts.
- Seasonal decoration limited to a few details.

Functional requirements:

- Keep CTA destinations and actions intact.
- Do not create an enquiry, signup or membership flow that does not exist.
- Do not invent campaign claims or discounts.
- Ensure key content is visible without waiting for animations.

## 6.3 About or brand story

- Retain the existing brand story and factual content.
- Improve text hierarchy, reading width and spacing.
- Pair copy with genuine brand imagery where available.
- Use subtle reveal motion, not excessive parallax.

## 6.4 Membership and pricing

- Retain actual membership names, prices, terms and benefits.
- Create a consistent and readable pricing hierarchy.
- Highlight a plan only if the existing business rules support it.
- Use subtle hover elevation and restrained border accents.
- Make comparison information accessible on narrow screens.
- Preserve existing enquiry, purchase or signup behaviour.

Potential seasonal treatment (client approval required):

- Gift membership presentation.
- Christmas campaign badge.
- Seasonal offer panel.

Never invent prices, offer expiry dates, discounts or plan benefits.

## 6.5 Facilities and equipment

- Use existing, authentic facility images.
- Build a responsive grid or editorial image layout.
- Use consistent aspect ratios and intentional crops.
- Add restrained hover transitions.
- Keep facility labels and descriptions accurate.

## 6.6 Trainers and team

- Preserve names, images, roles, qualifications and descriptions exactly as supplied.
- Use consistent profile cards and readable hierarchy.
- Avoid inventing certifications or specialisations.
- Ensure images do not crop faces awkwardly at mobile sizes.
- Keep card interactions accessible.

## 6.7 Testimonials and reviews

- Preserve genuine testimonials and attribution.
- Do not fabricate ratings, names or review counts.
- Use a grid by default; add a carousel only if it improves the experience and remains keyboard/touch accessible.
- Avoid auto-advancing content that makes reading difficult.

## 6.8 Services, classes or schedules

Where these exist:

- Preserve actual schedules, class descriptions and availability data.
- Clearly display date/time information.
- Do not change operational information as part of the visual redesign.
- Keep any booking or enquiry action connected to the existing workflow.

## 6.9 Christmas campaign section

Create a seasonal campaign section only when the business has approved the copy and offer details.

Possible concepts:

- “12 Days of Fitness” challenge.
- Holiday workout challenge.
- Gift membership information.
- Christmas fitness event.
- Seasonal membership promotion.
- Christmas countdown.

Rules:

- The countdown should target a clearly defined date and timezone.
- Do not imply an offer or event exists until confirmed by the client.
- Do not create non-functional “Claim offer” buttons.
- Do not collect personal information without an approved form and privacy handling.
- Keep the visual identity premium and fitness-led.

## 6.10 Gallery

- Preserve all existing images and destinations.
- Use consistent crop and spacing.
- Add a lightbox only if it improves the existing experience.
- If adding a lightbox, support keyboard close, focus management, Escape and mobile gestures where appropriate.
- Lazy-load non-critical images.

## 6.11 Contact, location and forms

- Preserve existing contact information, location, maps and social links.
- Preserve API endpoints, field names, validation, success and error states.
- Do not replace a functioning form with a front-end-only mock form.
- Keep labels visible and errors understandable.
- Ensure phone and email links work on mobile.
- Keep map embeds responsive and avoid unnecessary third-party tracking where possible.

## 6.12 Footer

- Preserve brand and business details.
- Use a restrained festive accent, not a large decorative takeover.
- Retain all existing links and social destinations.
- Maintain readable contrast and useful mobile stacking.

## 6.13 Additional routes

For every page discovered during Phase 1, apply the same design system while preserving its unique content and behaviour. Do not leave internal pages in the old theme unless the page has a clear functional reason to be visually separate.

**Exit criteria:** All existing routes have been redesigned consistently and all original content/actions remain present.

---

# Phase 7 — Seasonal interactions and motion system

**Goal:** Add a limited number of memorable, polished interactions.

## 7.1 Motion principles

- Motion should communicate hierarchy, feedback or continuity.
- Keep durations and easing consistent.
- Avoid animating large areas unnecessarily.
- Avoid delaying access to text or actions.
- Do not animate every section in the same way.
- Avoid scroll-jacking and aggressive parallax.
- Respect reduced-motion preferences.

## 7.2 Recommended motion map

| Element | Suggested behaviour | Priority |
|---|---|---|
| Hero heading | Short, subtle entrance | High |
| Hero image | Gentle opacity/position transition | Medium |
| Main CTA | Small hover and press feedback | High |
| Section content | Reveal when entering viewport | Medium |
| Membership cards | Subtle elevation/border transition | High |
| Trainer cards | Image/overlay transition | Medium |
| Gallery | Gentle hover transition | Medium |
| Christmas campaign cards | Small stagger or reveal | Medium |
| Navbar | Subtle state transition | Medium |
| Snowfall | Low-density ambient effect | Optional |

## 7.3 Snowfall requirements

If snowfall is used:

- It must be decorative only.
- It must sit behind interactive content or use `pointer-events: none`.
- It must not reduce text contrast.
- It must not create visual noise over photos or forms.
- It must use a restrained number of particles.
- It must be reduced or disabled on mobile/low-power scenarios as appropriate.
- It must be disabled or replaced with a static decoration for reduced-motion users.
- It must not cause noticeable frame drops or input lag.

## 7.4 Optional festive details

Use at most a few well-chosen details:

- Small decorative light string in a suitable location.
- Minimal evergreen branch or seasonal divider.
- A restrained gift illustration in the campaign section.
- A compact seasonal badge.
- A subtle Christmas countdown if its date and content are approved.

Do not scatter decorative assets across every page.

**Exit criteria:** Animations are consistent, useful, performant and do not interfere with task completion.

---

# Phase 8 — Responsive implementation

**Goal:** Deliver intentionally designed layouts on small and large screens, not a desktop layout squeezed into mobile.

Test at a minimum of these viewport widths:

| Device class | Test widths |
|---|---|
| Small mobile | 320px, 360px |
| Standard mobile | 375px, 390px, 430px |
| Tablet | 768px, 820px, 1024px |
| Laptop | 1280px, 1366px, 1440px |
| Large desktop | 1600px, 1920px |

## Responsive requirements

- No horizontal page scrolling.
- No overlapping text, controls or cards.
- No clipped headings or off-screen CTAs.
- No fixed-width layouts that break between test sizes.
- No tiny text or cramped buttons.
- Navigation must work with touch and keyboard.
- Cards must reflow logically.
- Membership details must remain readable.
- Images must keep sensible aspect ratios and focal points.
- Hero text must remain readable over imagery.
- Forms must fit the viewport and remain easy to complete.
- Section padding and type sizes should scale smoothly.
- Decorative effects must not obscure content.

Use the existing breakpoints where sensible; consolidate inconsistencies rather than adding many arbitrary breakpoints.

Do not rely solely on device emulation at one width. Check intermediate widths and real browser rendering when possible.

**Exit criteria:** All routes pass the responsive checklist at the agreed viewport widths.

---

# Phase 9 — Accessibility, SEO and content quality

**Goal:** Ensure that the redesigned site remains usable and discoverable.

## Accessibility

- Use semantic landmarks and heading order.
- Provide visible keyboard focus indicators.
- Ensure interactive controls have accessible names.
- Use buttons for actions and links for navigation.
- Preserve keyboard access to menus, carousels and overlays.
- Ensure adequate contrast for normal and large text.
- Add alt text to meaningful images.
- Hide decorative graphics from assistive technology.
- Respect `prefers-reduced-motion`.
- Do not communicate important information with colour alone.
- Ensure errors and form statuses are announced or discoverable.

## SEO and metadata

- Preserve existing metadata and structured data unless verified improvements are needed.
- Ensure each route has an appropriate page title and description.
- Preserve canonical URLs and indexing rules.
- Set appropriate Open Graph/social preview metadata where supported.
- Use meaningful image alt text.
- Avoid duplicate titles across routes.
- Do not change URL structures without a clear requirement and redirect plan.

## Content integrity

- Proofread all changed copy.
- Preserve approved business facts.
- Do not invent promotions, prices, operational hours or claims.
- Make seasonal copy clear and concise.

**Exit criteria:** The site has no obvious accessibility regressions, metadata remains valid, and content is factually grounded.

---

# Phase 10 — Performance and technical quality

**Goal:** Keep the new experience smooth without adding unnecessary page weight.

## Performance checklist

- Optimise image dimensions and formats.
- Lazy-load below-the-fold images.
- Avoid loading all gallery imagery immediately.
- Avoid unnecessarily large background videos.
- Avoid multiple animation engines.
- Avoid excessive DOM nodes and particles.
- Avoid layout shifts by reserving image/media dimensions.
- Load only required font weights.
- Keep third-party scripts to a minimum.
- Use code splitting only where it helps the actual application.
- Avoid unnecessary state updates and repeated effects.
- Check that animation does not cause long main-thread tasks.

## Technical checklist

- No TypeScript errors.
- No broken imports.
- No React key warnings.
- No avoidable console errors.
- No failed network requests introduced by the redesign.
- No missing assets.
- No broken routes or refresh behaviour.
- No accidental exposure of environment variables.
- No unintended changes to API request/response handling.
- No duplicate/conflicting global CSS rules.
- No unused dependencies introduced by abandoned experiments.

## Build verification

Use the actual scripts in the project. Do not assume command names. Run the available:

- Production build.
- Type checking.
- Linting.
- Unit/integration tests.
- End-to-end tests, if configured.

Record the results and distinguish pre-existing issues from newly introduced issues.

**Exit criteria:** The production build succeeds and the project has no new high-severity runtime, type or console problems.

---

# Phase 11 — Functional and visual QA

**Goal:** Verify that the site looks correct and works correctly.

## 11.1 Functional regression checklist

Test all applicable existing features:

- Logo navigation.
- Desktop navigation.
- Mobile navigation.
- Internal and external links.
- Membership/enquiry CTAs.
- Forms and validation.
- Form success and error states.
- Phone and email links.
- Maps and directions.
- Social media links.
- Gallery and lightbox interactions.
- Carousels, if present.
- Authentication or account flows, if present.
- Existing booking or payment flows, if present.
- Route changes and direct URL refresh.
- Any backend-dependent content.

Use test or preview-safe data where needed. Do not submit fake transactions or alter production records.

## 11.2 Visual QA checklist

For every route and viewport:

- Correct colours and typography.
- Consistent section spacing.
- No unwanted blue/purple/cyan tones.
- Images load and crop correctly.
- Headings wrap naturally.
- Buttons are aligned and legible.
- Cards have consistent spacing.
- No overflow or overlap.
- Decorations do not obstruct content.
- Animations start and end cleanly.
- Mobile layout feels intentional.
- Footer and header work across routes.

## 11.3 Compare against baseline

Compare the redesigned site with the Phase 1 screenshots and functional inventory. Confirm that:

- Every original section is accounted for.
- Important business information is retained.
- Existing user journeys still work.
- No page has been unintentionally omitted.

## 11.4 Bug handling

Fix all severe and high-priority defects before preview handoff. Document lower-priority issues honestly. Do not conceal a known issue by removing the affected feature.

**Exit criteria:** Functional and visual QA is complete, and remaining issues are documented.

---

# Phase 12 — Vercel preview deployment and client review

**Goal:** Share a working preview with the client without changing the live production website.

## 12.1 Git workflow

- Preserve the existing production branch.
- Create or use a dedicated branch such as `christmas-theme`.
- Commit changes in understandable milestones.
- Do not commit secrets, `.env` files or local build artefacts.
- Keep changes reviewable and avoid unrelated refactoring.

## 12.2 Preview deployment

- Use the existing Vercel project and its normal Git integration if configured.
- Deploy the Christmas branch as a Vercel Preview Deployment.
- Confirm the preview uses the correct preview environment variables.
- Ensure preview integrations do not point to production write endpoints unless specifically intended and safe.
- Open the deployed preview and test key routes, direct refresh, assets, forms and responsive layouts.
- Share the preview URL with the client for review.

## 12.3 Client review checklist

Ask the client to review:

- Overall Christmas design direction.
- Use of Evolution Fitness branding.
- Hero imagery and copy.
- Membership and campaign content.
- Trainer and facility content.
- Mobile presentation.
- Any new seasonal interactions.

Collect change requests and classify them as:

- Visual adjustment.
- Copy/content correction.
- Functional correction.
- New feature requiring approval or backend work.

Do not move to production solely because the preview builds successfully.

## 12.4 Revision cycle

- Apply approved feedback.
- Re-run the relevant QA checks.
- Update the preview deployment.
- Obtain final approval before production release.

**Exit criteria:** The client has reviewed the preview and explicitly approved the production release.

---

# Phase 13 — Production release, monitoring and rollback

**Goal:** Release the approved version safely.

## 13.1 Pre-release checks

- Confirm explicit client approval.
- Confirm the correct branch and commit.
- Confirm production environment variables are present in Vercel without exposing values.
- Confirm build and tests pass.
- Confirm no preview-only configuration remains.
- Confirm production API and form behaviour is expected.
- Confirm rollback path is available.

## 13.2 Production deployment

- Merge through the project's normal review process.
- Deploy using the existing Vercel production workflow.
- Do not change unrelated Vercel settings.
- Verify the live production domain after deployment.

## 13.3 Post-release smoke test

Check:

- Homepage and all main routes.
- Header and footer.
- Primary CTAs.
- Contact/enquiry forms.
- Mobile navigation.
- Images and fonts.
- Backend-dependent features.
- Browser console and network failures.

## 13.4 Rollback

If a serious regression occurs:

- Use the existing Vercel rollback/previous deployment procedure.
- Restore the last known good production version.
- Document the defect and affected user journey.
- Fix and re-test in preview before trying again.

**Exit criteria:** Approved production version is live and has passed the post-release smoke test.

---

# 14. Suggested implementation milestones

Use these milestones to keep the work reviewable. They are sequencing milestones, not permission to skip QA.

| Milestone | Deliverable | Review point |
|---|---|---|
| M0 | Workspace audit and baseline | Confirm app structure and current behaviour. |
| M1 | Content inventory and preservation matrix | Confirm all pages and functionality are accounted for. |
| M2 | Approved design system and visual direction | Confirm colour, typography and visual style. |
| M3 | Shared layout and core UI foundation | Review navbar, buttons, containers and common components. |
| M4 | Main page and all route redesigns | Review each route and page section. |
| M5 | Seasonal interactions and animations | Check restraint, usefulness and performance. |
| M6 | Responsive and accessibility pass | Check agreed device widths and keyboard behaviour. |
| M7 | Functional regression and production build | Confirm no regressions. |
| M8 | Vercel preview deployment | Share the preview for client review. |
| M9 | Approved revisions | Confirm feedback is resolved. |
| M10 | Production release and smoke test | Release only after explicit approval. |

---

# 15. Definition of done

The transformation is complete only when all applicable conditions below are true.

## Design

- [ ] The website has a coherent Premium Christmas Fitness visual identity.
- [ ] The Evolution Fitness brand remains recognisable.
- [ ] The approved charcoal, red, evergreen, gold and warm-white palette is used consistently.
- [ ] No blue, cyan, purple or violet theme has been introduced.
- [ ] Typography, spacing, buttons, cards and imagery are consistent.
- [ ] Christmas details are tasteful and do not overwhelm the fitness identity.

## Coverage

- [ ] Every existing route has been reviewed.
- [ ] Every existing page has been transformed or has a documented reason to remain unchanged.
- [ ] Shared header/footer and global components work throughout the site.
- [ ] No important original section or business information has been lost.

## Functionality

- [ ] Existing navigation works.
- [ ] Existing CTAs work.
- [ ] Existing forms and validation work.
- [ ] Existing API/backend interactions are preserved.
- [ ] Existing gallery, maps, booking, payment or account features work where applicable.
- [ ] No fake buttons or non-functional offers have been added.

## Responsive quality

- [ ] 320px and 360px mobile layouts checked.
- [ ] 375px, 390px and 430px mobile layouts checked.
- [ ] 768px, 820px and 1024px tablet layouts checked.
- [ ] 1280px, 1366px and 1440px desktop layouts checked.
- [ ] 1600px and 1920px large-screen layouts checked.
- [ ] No horizontal overflow, clipping or overlapping elements.
- [ ] Touch targets and mobile navigation are usable.

## Accessibility and performance

- [ ] Keyboard navigation and focus states work.
- [ ] Reduced-motion preferences are respected.
- [ ] Text and UI contrast are acceptable.
- [ ] Images have appropriate alt text.
- [ ] Images and fonts are optimised.
- [ ] Animations and particle effects do not noticeably degrade performance.

## Technical quality

- [ ] TypeScript checks pass, where available.
- [ ] Production build succeeds.
- [ ] Lint and tests pass, where available.
- [ ] No new significant console errors or React warnings.
- [ ] No secrets have been exposed.
- [ ] Existing Vercel configuration remains intact.

## Delivery

- [ ] Vercel preview deployment is available.
- [ ] Preview has been tested after deployment.
- [ ] Client feedback has been addressed.
- [ ] Explicit client approval has been received.
- [ ] Production release has been smoke-tested.
- [ ] Final summary and known limitations are documented.

---

# 16. Antigravity execution instructions

You have access to the existing project workspace. Inspect it directly; do not ask the user to re-upload files or repeat information that can be discovered from the repository.

Execute this plan in order. Make reasonable implementation decisions independently, but do not guess business facts, modify production data, change backend behaviour unnecessarily or bypass the preview approval process.

At the beginning:

1. Read this entire plan.
2. Audit the workspace and establish the baseline.
3. Report the actual routes, architecture, current dependencies and important functional flows.
4. Identify any discrepancy between this plan and the real codebase.
5. Present the proposed implementation mapping and dependency choices.

During implementation:

1. Work in small, coherent milestones.
2. Keep the existing application runnable.
3. Use the approved design tokens and reusable components.
4. Keep CSS organised and avoid global style regressions.
5. Test after each major milestone.
6. Report important decisions and any blockers honestly.
7. Do not stop after producing a design description or static mockup; implement the real application.

At the end, provide:

- Summary of all redesigned routes and sections.
- New and modified components.
- Dependencies added or deliberately not added, with reasons.
- Existing functionality checked and preserved.
- Responsive viewport checks performed.
- Accessibility and performance checks performed.
- Build, type-check, lint and test results.
- Vercel preview URL, once deployed.
- Client feedback status.
- Production deployment status.
- Any remaining limitations or known issues.

**Final quality principle:** Make the experience feel art-directed, premium, responsive and genuinely useful. Do not equate “more animations” or “more components” with better design. Every visual and technical decision should improve the Evolution Fitness website.

---

## Quick reference: approved visual and technical direction

**Visual:** Premium Christmas Fitness  
**Core colours:** Charcoal, black, Christmas red, evergreen, muted gold and warm white  
**Forbidden theme colours:** Blue, cyan, purple and violet  
**Framework:** Existing React  
**Language:** Existing TypeScript  
**Styling:** Plain CSS  
**Primary animation system:** Motion for React  
**Optional seasonal particles:** tsParticles  
**Icons:** Lucide React  
**Component inspiration:** React Bits, Aceternity UI, Magic UI, Uiverse  
**Optional animation assets:** LottieFiles, subject to asset licence checks  
**Hosting:** Existing Vercel project  
**Release process:** Preview deployment → client review → approval → production deployment
