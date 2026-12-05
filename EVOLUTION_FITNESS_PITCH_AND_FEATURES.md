# Evolution Fitness — Current Features & Pitch Roadmap

> **Repo Snapshot:** Frontend-only **React + TypeScript + Vite** Single Page Application (custom CSS, Framer Motion animations, React Router). No backend, database, or payment gateway is connected yet.

---

## 1. What We Currently Have (Live Visible Features)

### Global Navigation & Contact
- **Top Navigation Bar (`Nav`)**: Sticky header with Evolution Fitness logo, **Home** dropdown (KS Layout Branch, Kanakapura Branch), **Training**, **About Us**, **Membership & Services**, **Blog**, **Offers**, **Gallery**, social links (Facebook, Instagram, YouTube), **Enquire Now** CTA button, and mobile drawer menu.
- **Enquiry Drawer (`Enquiry` / `ContactForm`)**: Slide-out modal triggered from *Request a Call*, *Enquire Now*, or `#enquiry`. Collects Name, Phone Number, Branch (`KS Layout` or `Kanakapura`), Interest, and Message, then opens a pre-filled **WhatsApp** (`wa.me`) message to that branch's phone number.
- **Floating Contact Widget (`FloatContact`)**: Persistent bottom-right button expanding into per-branch **WhatsApp** and **Call (`tel:`)** shortcuts.
- **Footer (`Footer`)**: Branch addresses, phone numbers, email (`info@evolutionfitness.in`), social links, and legal pages (**Privacy Policy** & **Terms and Conditions**).

### Home Page (`/`)
- **Branch Hero Banners**: Split showcase for **KS Layout Branch** and **Kanakapura Branch** with *Learn More* links and *Request a Call* buttons.
- **Feature Tiles**: 3 highlight cards (*Best Fitness Center*, *Expert Trainer*, *Quality Equipments*).
- **About & Why Choose Us Sections**: Brand overview, core differentiators (*Diverse Fitness Options*, *Top-Notch Facilities*, *Community and Support*).
- **Gallery Preview + Lightbox**: Preview grid with full-screen lightbox and keyboard navigation (`←` / `→` / `Esc`).
- **Animated Counters**: Stat counters (*Happy Client*, *Total Equipments*, *Expert Trainers*, *Awards Win*, *Personal Trainers*, *Customer Feedback*).
- **Client Reviews Carousel**: Real Google Reviews (4.8★, 780+ reviews) from KS Layout members.
- **Latest Blog Posts**: Preview cards linking to full articles.

### Branch Pages (`/branches/kumaraswamy-layout`, `/branches/kanakapura-road`)
- **Branch Hero & Metadata**: Opening hours (Mon–Sat & Sunday), floor layout, and program count.
- **Interactive 5-Panel Horizontal Explorer (`HScroll`)**:
  1. **Overview**: Branch description & amenities list (lifting platforms, functional rig, heavy bags, sled lane, metro access, etc.).
  2. **Services**: Programs available at that specific branch.
  3. **Timetable**: Weekly class schedule with interactive class-type filter buttons and today-highlighting.
  4. **Trainers**: Coach cards (role, focus area, years of experience).
  5. **Location**: Embedded **Google Maps** view + one-click *Get Directions* link.

### Training & Program Pages (`/services`, `/services/:slug`)
5 dedicated program pages:
- **CrossFit** (`/services/crossfit`)
- **Bodybuilding & Strength** (`/services/bodybuilding-strength`)
- **Muay Thai** (`/services/muay-thai`) — includes **6-Grade Khan Certification Pathway** and **Sparring Rules**.
- **Fat Loss** (`/services/fat-loss`) — includes the **Interactive BMI & Calorie Calculator** (`BMICalculator`).
- **Fit at 40** (`/services/fit-at-40`)

Key interactive tools inside Program pages:
- **Exercise Library (`ExerciseLibrary`)**: Filterable movement cards by category tag (e.g., *Compound*, *Hypertrophy*, *Clinch*, *Mobility*) with a slide-out **How-To Drawer** (step-by-step form cues, target muscles, and beginner scaling options).
- **BMI, BMR & TDEE Calculator (`BMICalculator`)**: Supports **Metric & Imperial** units, **Male / Female**, **Asian-Indian vs. WHO BMI cut-offs**, activity level, and outputs BMI band, healthy weight range, BMR, TDEE, fat-loss calorie target, and daily protein target.

### Supporting Pages
- **Membership & Services (`/membership`)**: 4 plan cards (*Monthly*, *Quarterly*, *Half-yearly [Featured]*, *Annual*), 5 training programs, and 6 add-on/included services (*Personal training*, *Diet & nutrition*, *Body composition*, *Fitness assessment*, *Lockers & showers*, *Open gym*).
- **Offers (`/offers`)**: 4 promotional cards (*Free trial session*, *Refer & earn*, *Train together [Couples]*, *Student plan*).
- **Gallery (`/gallery`)**: Filterable masonry photo grid (*All*, *KS Layout*, *Kanakapura*, *Classes & Community*) with lightbox.
- **Blog (`/blog`, `/blog/:slug`)**: Fitness articles (e.g., *Why BMI cut-offs are lower for Indians*, *Strength training after 40*).
- **About Us (`/about`)**: Gym philosophy and core values.

---

## 2. Current Gaps (What Is Static or Placeholder Right Now)

Knowing these helps you explain *why* the next phase is valuable:
1. **No Lead Database / CRM**: *Request a Call* and *Enquire Now* only open WhatsApp on the user's device. If a visitor doesn't hit Send in WhatsApp, the gym loses the lead completely.
2. **Placeholder Pricing & Data**: Membership plan prices are `null` (showing *"Enquire"*), and branch trainer names/timetable slots are marked as placeholders in the code.
3. **No Online Booking or Payments**: Visitors cannot book a free trial slot, reserve a CrossFit/Muay Thai class spot, or pay for a membership online.
4. **No Member or Admin Accounts**: No login for members to track progress, and no dashboard for branch managers to update offers, timetables, or trainers without editing code.

---

## 3. High-Impact Features We Can Pitch & Build Next

Grouped by business impact so the gym owners immediately see **more leads, higher retention, and less manual work**.

### Phase 1 — Lead Capture & Revenue (Immediate ROI)
- **Smart Lead Capture + Instant Branch Alerts**
  - Save every *Request a Call*, *Free Trial*, and *Offer* enquiry to a database before opening WhatsApp, and auto-notify the KS Layout or Kanakapura front desk via **WhatsApp Business API / Email / Google Sheet**.
  - Capture **BMI Calculator leads**: let visitors email/WhatsApp themselves their custom calorie & protein report in exchange for their phone number.
- **Interactive Trial & Assessment Booking**
  - Pick branch (KS Layout / Kanakapura), preferred date, and time slot for their **Day-1 Free Trial + Body-Comp Scan**—synced to the gym's calendar.
- **Transparent Plan Builder & Online Payments (UPI / Razorpay)**
  - Toggle between branches, compare Monthly / Quarterly / Half-Yearly / Annual plans, apply **Couple / Student / Referral codes**, and pay via UPI, cards, or EMI.

### Phase 2 — Member Experience & Retention (Stickiness)
- **Live Class & Slot Booking**
  - Turn the static KS Layout & Kanakapura timetables into live bookable slots with seat limits (e.g., CrossFit 6 AM, Muay Thai 6 PM), waitlists, and 1-tap cancellation.
- **Member Portal (Web App / PWA)**
  - **QR Check-in** at the front desk.
  - **Membership Status & Freeze Requests** (the Annual plan already mentions a 30-day freeze—let members request it online).
  - **Progress & Body-Comp Log**: Track weight, body fat %, muscle mass, and strength PRs from their 12-week reassessments.
- **Muay Thai Khan & Program Tracker**
  - Digital badge/certificate progress for Muay Thai's 6 Khan grades and coach feedback notes.

### Phase 3 — Coach & Management Tools (Operational Efficiency)
- **Branch Manager & Admin Dashboard**
  - Edit membership prices, seasonal offers (e.g., New Year / Summer transformations), timetables, and trainer profiles without touching code.
  - Track lead conversion by branch (KS Layout vs. Kanakapura) and popular programs.
- **Real Coach Profiles & PT Booking**
  - Feature real coaches (such as the trainers praised in their Google reviews) with certifications, transformation stories, and 1-on-1 Personal Training slot booking.
- **Automated Member Follow-ups**
  - Automated WhatsApp/SMS reminders for missed trial bookings, upcoming membership renewals, and 12-week reassessment check-ins.

---

## 4. Suggested 3-Minute Pitch Flow for Tomorrow

1. **Show What's Already Built (1 min)**:
   - Open the site on **KS Layout & Kanakapura**, show the **Timetable**, **Exercise Library** drawer, **Muay Thai Khan grades**, and **Indian-cutoff BMI/Calorie Calculator**—emphasize that this is already far ahead of a typical static gym brochure site.
2. **Point Out the Lost-Lead Problem (30 sec)**:
   - Explain that right now, if someone clicks *Request a Call* or calculates their BMI at 11 PM, nothing is saved unless they manually send a WhatsApp message.
3. **Pitch the Upgrade Phases (1.5 min)**:
   - **Step 1 (Quick Win)**: Connect a backend so every enquiry, trial booking, and BMI report is captured in a branch dashboard + instant WhatsApp alert, plus online UPI membership checkout.
   - **Step 2 (Retention)**: Let members book CrossFit/Muay Thai slots, track their 12-week body-comp scans, and renew/freeze plans online.
   - **Step 3 (Scale)**: Give branch managers an easy admin panel to update offers, prices, and schedules anytime.
