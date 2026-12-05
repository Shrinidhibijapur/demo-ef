# Evolution Fitness

React + TypeScript + Vite site for Evolution Fitness (Bengaluru). Navy theme, Framer Motion animations.

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # production build in dist/
```

## Logo

The logo lives at `public/logo.png` (background removed from the original). Replace that file to update it everywhere;
a higher-resolution version (400px+ wide) will look sharper on retina screens.

## Where to edit things

| What | File |
| --- | --- |
| Photos (all of them) | `src/data/images.ts`: swap a URL, or put a file in `public/` and use `"/name.jpg"` |
| Branches: address, hours, timetable, trainers, amenities | `src/data/branches.ts` |
| Programs: copy, exercises, sample week | `src/data/services.ts` |
| Muay Thai grades, sparring rules, conditioning | `src/data/services.ts` (bottom) |
| Membership plans & prices, offers, blog posts, gallery, About values | `src/data/site.ts` |
| Social links, Google rating, member reviews | `src/data/site.ts` (top) |
| Nav menu items | `src/components/Nav.tsx` (`links`) |
| BMI cut-offs & references | `src/components/BMICalculator.tsx`, `bmiReferences` in `services.ts` |
| Colours & fonts | top of `src/styles.css` |
| Home page + footer (layout of the gym's original seomantras.in site) | `src/pages/Home.tsx`, `src/components/Footer.tsx`, `src/classic.css`; extra images in `public/classic` |

Branch addresses, phone, hours, photos (`public/photos`) and reviews come from the gym's Google Maps, FITPASS and Instagram listings. Trainer names, class times, plan
prices (shown as "Price on enquiry" until set), and the offers are **placeholders** or
unverified, so replace them before going live.

## Routes

- `/`: home
- `/branches/:slug`: `kumaraswamy-layout` (KS Layout Branch), `kanakapura-road` (Kanakapura Branch)
- `/services`: Training, all programs
- `/services/:slug`: `fit-at-40`, `crossfit`, `fat-loss` (BMI calculator at `#bmi`), `muay-thai`, `bodybuilding-strength`
- `/about`, `/membership`, `/blog`, `/blog/:slug`, `/offers`, `/gallery`, `/privacy-policy`, `/terms-and-conditions`
- Enquire Now opens a form that sends the enquiry to the branch on WhatsApp
