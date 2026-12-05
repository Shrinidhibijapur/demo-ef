# Evolution Fitness Christmas Theme: Site Review and 3D Plan

**Prepared:** 5 December 2026  
**Purpose:** Project-specific design and implementation plan for the seasonal redesign.  
**Related brief:** [Evolution_Fitness_Christmas_Transformation_Plan.md](./Evolution_Fitness_Christmas_Transformation_Plan.md)

This document applies the friend-authored transformation brief to the actual Evolution Fitness project. It records the current site, the proposed creative direction, the page-by-page treatment, and the functional and performance boundaries for a scroll-led 3D experience. The friend’s brief remains the broader execution checklist; this file supplies the project audit and the 3D design detail it does not currently specify.

## 1. Direction in one sentence

Create a **premium winter training campaign**: real Evolution Fitness photography, a graphite and warm-ivory foundation, restrained evergreen and oxblood accents, fine champagne-metal details, and one cinematic 3D scroll story on the home page. Keep the site recognisably a gym, easy to navigate, and quick to enquire from.

Seasonal design should feel like a considered campaign layered over the existing brand, not a generic Christmas template. Keep the existing silver Evolution Fitness wordmark. Use the holiday palette in the interface and photography treatment, then make the seasonal tokens easy to remove after the campaign.

## 2. Baseline reviewed

### Project and current visual system

- React 18, TypeScript, Vite 5, React Router 6, and plain CSS.
- Existing motion library: Framer Motion. There is no Three.js, React Three Fiber, GSAP, or icon package in `package.json`.
- Shared site shell is in `src/App.tsx`, `src/components/Nav.tsx`, and `src/components/Footer.tsx`. The home page also uses a legacy-style section system in `src/pages/Home.tsx` and `src/classic.css`.
- The current UI is primarily navy/near-black with vivid blue controls. The home hero leads with two large branch-photo panels. Interior routes use a shared image-led page intro and cards.
- Use the genuine gym photos in `public/photos/` first. Additional image references are centralized in `src/data/images.ts`; the legacy homepage also uses `public/classic/` assets. Avoid replacing real branch imagery with generic Christmas stock.
- Existing icons are hand-authored SVG React components in `src/components/icons.tsx`.
- Content and business data are kept in `src/data/branches.ts`, `src/data/services.ts`, and `src/data/site.ts`.

### Routes reviewed in the browser

All current route types rendered with their expected page headings/content. The home page has no `h1` today; this is an opportunity to add a proper primary heading as part of the redesign.

| Route | Current page / content to carry forward |
|---|---|
| `/` | Home, branch panels, brand story, reasons to join, gallery, reviews, blog cards |
| `/branches/kumaraswamy-layout` | KS Layout facilities, photos, amenities, timetable, trainers, location/contact |
| `/branches/kanakapura-road` | Kanakapura Road facilities, photos, amenities, timetable, trainers, location/contact |
| `/services` | Five coached training programs |
| `/services/fit-at-40` | Program overview, principles, movement library, sample week and enquiry links |
| `/services/crossfit` | Program overview, principles, movement library, sample week and enquiry links |
| `/services/fat-loss` | Program details, BMI/calorie calculator and cited references |
| `/services/muay-thai` | Program details, grades, sparring guidance and movement content |
| `/services/bodybuilding-strength` | Program details, principles, strength library and sample week |
| `/about` | Gym story, values and member reviews |
| `/membership` | Membership information, training programs and other services |
| `/blog` and `/blog/:slug` | Blog index and article detail; invalid slugs show the not-found page |
| `/offers` | Existing branch offers and enquiry path |
| `/gallery` | Gym photos and keyboard-operated lightbox |
| `/privacy-policy`, `/terms-and-conditions` | Legal copy and contact details |
| unmatched path | Not-found page |

The route inventory comes from `src/App.tsx` and the page data. Existing business details and claims should remain as currently authored unless the owner supplies updates.

### Local run and baseline checks

- `npm install` completed successfully.
- `npm run dev` started Vite at `http://localhost:5180/`.
- `npm run build` completed: TypeScript and Vite production build succeeded.
- The browser showed no runtime errors while reviewing routes. It logged five warnings: React Router v7 future-flag notices and Framer Motion `useScroll`/target-ref setup warnings. Record these as baseline items before deciding whether they need a separate fix.
- At the checked mobile browser width, the home page had no horizontal document overflow and the mobile navigation/menu rendered. The enquiry drawer opened with the expected required name and phone fields, branch and interest selectors, optional message, and modal scroll lock. No enquiry was submitted.
- `npm install` reported five package audit findings (one moderate, four high). Do not run a forced dependency upgrade as part of a visual redesign; review dependency changes separately.

### Current business and interaction behavior

The repository search did not find an API client or `/api` request in the reviewed app source. The existing enquiry is a client-side form that validates name and phone, selects a branch and interest, then opens that branch’s WhatsApp conversation with the entered details. The BMI tool calculates in the browser. This plan therefore treats those working user journeys as the integration contract; if a separate server exists outside this repo, confirm it with the owner before implementation.

## 3. Proposed art direction

### Palette and materials

Use the friend brief’s seasonal palette as the starting point, tuned against the live silver logo and existing photos:

| Role | Starting token | Use |
|---|---|---|
| Graphite | `#101414` | Main background and deep panels |
| Raised charcoal | `#1B211E` | Cards, forms and surface changes |
| Warm ivory | `#F5F2EB` | Main text on dark surfaces and occasional light editorial panels |
| Muted text | `#A8AAA5` | Secondary copy and metadata |
| Evergreen | `#1F4836` | Small seasonal surfaces, labels and dividers |
| Oxblood | `#8E1D2C` | Primary seasonal CTA and key highlights |
| Champagne metal | `#C5A15A` | Fine rules, icon details, light reflections and selected numbers |

Keep the mix mostly graphite and ivory. Use oxblood for action and small seasonal emphasis; evergreen and champagne metal should read as supporting accents. Avoid electric blue, cyan, purple, neon green, candy-cane stripes, large red/green gradients, busy snow overlays, and decorative Christmas icons in every section. Preserve the silver brand mark.

### Type and composition

- Keep Saira for assertive display headings and Inter for body/UI text initially; both are already loaded. Reassess the actual logo and rendering before adding another font.
- Use short, editorial headings, generous negative space, clear photo crops, consistent max-widths, and a restrained radius/shadow system. Use responsive `clamp()` type sizes.
- Keep real gym imagery prominent and human. Apply warm practical lighting, subtle grain, or a controlled dark overlay only where it improves legibility.
- Reuse existing inline SVG icons for functional controls. If the existing set lacks a needed interface icon, use a consistent Lucide SVG rather than mixing emoji, filled icons and unrelated styles.

## 4. 3D scroll experience

### Homepage story

Build one bounded, scroll-linked scene on the home page, after the navigation and before the main branch/program content. The suggested art object is a **sculptural strength plate**: a brushed-metal weight plate with a slim champagne ring and a small evergreen/light detail. It should feel like a premium campaign object, not a toy or a literal pile of Christmas clip-art.

| Scroll chapter | Visual beat | On-screen content / action |
|---|---|---|
| 1. Arrive | Dark gym atmosphere resolves into the hero object and a warm edge light | “Stronger this season” style campaign headline; primary existing enquiry action |
| 2. Train | Object rotates/changes scale gently while authentic branch/training images move through layered depth | Introduce the two branches and existing coached programs |
| 3. Commit | Lighting warms, object settles, seasonal detail resolves into a simple divider | Route to existing offers or open the existing enquiry drawer |

The exact campaign headline and any offer copy require owner approval. Do not invent discounts, gift cards, dates, trainer claims, class schedules, or new booking promises.

### Interaction rules

- Keep ordinary vertical browser scrolling. Do not hijack the wheel, trap scroll in a canvas, add snap-to-chapter behavior, or make users wait for the 3D scene to finish before using the page.
- Limit the pinned/immersive sequence to the home hero. Keep the rest of the site content-led, with short section reveals and modest image depth.
- Tie scene progress to native page scroll. Let scene changes support the copy; never hide an important heading, offer term, or call to action behind a scroll gesture.
- Keep the canvas decorative (`aria-hidden`) and expose all meaningful campaign text, navigation and CTAs as normal HTML.
- On small screens, reduced-motion settings, or unsupported/slow graphics devices, use a still campaign poster plus simple CSS/Framer Motion transitions. The user should get the same information and links.
- Load the 3D code and model only for the home page and only when near the hero. Show the poster first. Prefer on-demand rendering when the scene is idle; pause work when it is offscreen.

### Technical recommendation to validate before implementation

Framer Motion already handles route transitions and scroll-linked transforms in this project, so keep it for normal UI motion. For actual 3D, prototype a small isolated React Three Fiber scene using a compressed GLB model and native page progress. Add only the needed `three`/`@react-three/fiber` packages (and `@react-three/drei` only if a specific helper is justified). Do not add GSAP just to reproduce another library’s demo; compare the smallest working prototype first. If the 3D bundle or device behavior misses the performance target, keep the same composition as a pre-rendered WebP/AVIF poster with Framer Motion depth layers.

The scene should use low material/texture counts, sensible canvas resolution, compressed geometry/textures where practical, and an explicit fallback. Set a provisional model target of about 1 MB or less after compression; measure the actual route bundle and mobile load before accepting it. Do not ship a continuously running particle field or full-page WebGL canvas.

## 5. Page-by-page visual treatment

| Page | Proposed treatment |
|---|---|
| Shared header | Keep all current destinations, branch dropdown, social links, mobile menu and enquiry action. Use a graphite header, quiet seasonal marker and clear oxblood CTA. Keep logo size and contrast strong. |
| Home | Replace the two oversized split panels with an editorial 3D hero/story; retain both branch choices, brand story, reasons to join, real gallery, reviews and blog preview. Give the page one descriptive `h1`. Add a small campaign panel only if approved copy exists. |
| Branch pages | Keep address, opening hours, phone, map directions/embed, timetable, amenities, trainers, program links and enquiry routing. Lead with each branch’s own photo and a compact facts panel; use the same shared page intro and card system. |
| Training index | Present the five programs in a consistent high-contrast card grid with clear branch/interest actions. |
| Program details | Preserve each program’s copy, principles, movement library, sample week, branch links and enquiry CTA. Keep the Fat Loss BMI/calorie tool and reference table intact; retain Muay Thai grade/sparring information. No global 3D canvas on these long content pages. |
| About | Give the existing story and values an editorial photo-led layout; retain member testimonials. |
| Membership & Services | Preserve every existing membership/service item and its enquiry path. Do not add prices or a checkout flow. Make “Price on enquiry” easy to see where it exists. |
| Blog index/article | Keep all article data, date/author metadata and routes. Use a quieter reading layout with comfortable measure and image treatment. |
| Offers | Retain current offer data and branch-specific terms; no invented countdown or scarcity labels. Make the enquiry CTA branch-aware. |
| Gallery | Keep current photos and the lightbox’s close/Escape/left/right behavior. Restyle controls and focus states; no 3D layer over images. |
| Privacy, terms, not found | Use the shared seasonal tokens, but keep legal copy readable and low-distraction. Preserve contact links and a clear route back home. |
| Footer and floating contact | Retain current phone/email, map, branch, social and contact actions. Maintain contrast and avoid placing festive decoration behind small text. |

## 6. Behavior that must stay the same

| Existing behavior | Keep exactly |
|---|---|
| React Router routes and links | All current paths, direct refresh behavior, active navigation, branch dropdown, blog slug handling and not-found route |
| Enquiry | Drawer entry points, required name/phone validation, phone pattern, branch/interest/message fields, WhatsApp number selection, prefilled message and drawer close behavior |
| BMI/calorie tool | Metric/imperial toggles, sliders and numeric inputs, Asian-Indian/WHO cut-offs, calorie/protein calculations, references and informational disclaimer |
| Branch content | Current phone, hours, address, maps, directions, amenity, timetable, trainer and branch-service data |
| Gallery | Image order, accessible open labels, keyboard Escape/arrow navigation and close behavior |
| Contact links | Telephone, mail, social and map destinations |
| Content data | Existing service, blog, review, membership and offer data unless the business owner provides a correction |

Keep the current WhatsApp enquiry mechanism; do not silently replace it with a server endpoint or add a form backend. If owner confirms there is an external backend not represented in this repo, treat it as an explicit dependency to test before shipping.

## 7. Asset and reference shortlist

- **First-party:** `public/logo.png`, `public/logo-symbol.png`, `public/photos/*`, and the existing local SVG icon components. These are the preferred brand assets.
- **3D model:** Prefer a purpose-made GLB exported from Blender to match the strength-plate art direction. If sourcing a model or HDRI, verify the specific asset’s commercial-use terms and attribution requirements; record the source and license beside the asset.
- **Model loading:** [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) documents loading glTF 2.0 assets.
- **Performance:** [React Three Fiber: Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance) covers on-demand rendering and other ways to reduce the cost of WebGL scenes.
- **Accessibility:** [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) explains how to honor a reduced-motion preference. The 3D scene needs an actual static fallback, not merely slower movement.
- **Scroll interaction reference:** [Cinematic landing Hero on 21st.dev](https://21st.dev/@jahed/components/cinematic-landing-hero) is a reference for staged scroll pacing and a bounded sticky hero. Its phone/SaaS art direction and GSAP implementation are not a design to copy into this gym site.
- **Icon reference:** [Lucide license and project](https://lucide.dev/license). Existing project SVGs are already sufficient for most UI; only add new icon code if a real interface need appears.
- **Scroll-story inspiration:** [Creative Bloq’s parallax examples](https://www.creativebloq.com/web-design/parallax-scrolling-1131762), especially its descriptions of Dogstudio and the New York Times story. Use the depth/storytelling idea, while keeping this site’s scrolling direct and accessible.

## 8. Implementation file map

Keep the eventual code change localized and seasonal:

- Add a small seasonal token block or stylesheet and an opt-in page class, rather than scattering Christmas overrides through both existing CSS files.
- Refactor the home hero in `src/pages/Home.tsx`; place the 3D scene in its own lazy-loaded component under `src/components/`.
- Keep route data and behavior in the current files. Only change `Nav.tsx`, `Footer.tsx`, `Enquiry.tsx`, `BMICalculator.tsx`, branch/service pages, or data files when the new presentation requires it; do not alter their business logic.
- Store approved static posters and optimized GLB assets under `public/` with recorded source/license notes.
- Do not add a UI framework or a second general-purpose animation library for this visual pass.

## 9. Delivery sequence

1. Confirm the campaign copy, offer validity, dates, and any approved new business facts.
2. Capture clean desktop/mobile baselines and agree the art direction/palette.
3. Design the home hero as a static composition first; approve framing and content before 3D work.
4. Prototype one small scroll-linked 3D scene and its still/mobile/reduced-motion fallback. Measure load and rendering cost before expanding it.
5. Apply the shared design system to all routes and components in the page matrix.
6. Recheck the preservation table on desktop and mobile. Run the existing production build and inspect every route, gallery, branch link, enquiry drawer, BMI tool and legal text.
7. Review the local/preview build with the owner before production deployment.

## 10. Acceptance checklist

- [ ] The homepage has a polished, fitness-led Christmas story and a real scroll-linked 3D moment on capable devices.
- [ ] Normal browser scrolling remains in control; 3D does not block the content or enquiry CTA.
- [ ] Mobile, reduced-motion and WebGL-fallback views show complete content and working actions.
- [ ] The holiday palette follows the friend brief while preserving the Evolution Fitness wordmark and first-party gym photography.
- [ ] Every listed route retains its current content and purpose.
- [ ] WhatsApp enquiry routing, validation, branch selection, BMI calculations, maps, gallery controls and contact links behave as before.
- [ ] No prices, offers, schedules, claims, or backend workflows have been invented.
- [ ] No new library is added without a measured reason; GLB, poster and route-load costs are recorded.
- [ ] Reduced-motion support, keyboard focus, image alternatives, readable contrast and direct route loading are reviewed.
- [ ] Production build succeeds and any pre-existing console warnings are distinguished from new ones.

