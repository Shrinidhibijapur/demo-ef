import { img, real } from "./images";

// Social profiles: leave a url empty to hide that icon.
export const socials = {
  instagram: "https://www.instagram.com/evolutionfitness19/",
  youtube: "https://www.youtube.com/@evolutionfitness19",
  facebook: "https://www.facebook.com/evolutionfitness19/",
  twitter: "https://twitter.com/Evolutionfit_",
  linkedin: "https://www.linkedin.com/company/evolution-fitness-kumarswamy-layout/",
  pinterest: "https://in.pinterest.com/evolutionf2k22/",
};

export const email = "info@evolutionfitness.in";

// Real Google reviews of Evolution Fitness, KS Layout (Google Maps, 2026).
export const reviews: { name: string; role: string; stars: number; text: string }[] = [
  {
    name: "Tejaswini S",
    role: "Google review · KS Layout",
    stars: 5,
    text: "I've had a great experience at Evolution Fitness. The gym has a very positive and motivating environment, along with all the required equipment for a complete workout. A special mention to my trainer, Abhishek. He has excellent knowledge of fitness and the science behind it, understands individual needs and designs workouts accordingly. He closely monitors everything from diet to performance which really makes a difference. Highly recommend this gym to anyone looking for a supportive environment and knowledgeable trainers.",
  },
  {
    name: "Ranjitha Shekar",
    role: "Google review · KS Layout",
    stars: 5,
    text: "I had a great experience training with my gym trainer Mr. Anand. He is very knowledgeable, professional and supportive. He explains each exercise clearly and makes sure that the correct technique and posture are maintained to avoid injuries. I have seen a noticeable improvement in my strength, fitness and overall confidence since training with him.",
  },
  {
    name: "Gowtham Lucky",
    role: "Google review · Local Guide",
    stars: 5,
    text: "Joined Evolution Fitness recently and had a great experience. The gym is well-maintained with all equipment. The trainer Ganesh is a genuinely good guy, very friendly and helps you with correct form and proper guidance. Makes working out actually enjoyable!",
  },
  {
    name: "R Deepashree",
    role: "Google review · KS Layout",
    stars: 5,
    text: "Amazing gym! Well-maintained machines, good hygiene, and a motivating environment. The trainers are knowledgeable and guide you properly. Highly recommended for beginners and regulars alike 💪",
  },
  {
    name: "Hunter",
    role: "Google review · KS Layout",
    stars: 5,
    text: "It's a nice gym to go to, very clean and they have good trainers, especially Ganesh bhaiya (Chandu). He's very supportive and will help anyone. It's been a week I'm going and I can see the changes in my lifestyle already.",
  },
];
export const googleRating = {
  score: 4.8,
  count: "780+",
  url: "https://www.google.com/maps/place/EVOLUTION+FITNESS/@12.9059806,77.5584138,17z/data=!4m6!3m5!1s0x3bae3f21b4e9df41:0x1c5ed32ddf6231dd!8m2!3d12.9059806!4d77.5584138!16s%2Fg%2F11h5w8q447",
};

// Content for About, Membership, Offers, Blog and Gallery.
// Plan prices and offers are PLACEHOLDERS: set `price` to show a price, or leave it null to show "Enquire".

export type Plan = { name: string; months: number; price: number | null; perks: string[]; featured?: boolean };

export const plans: Plan[] = [
  { name: "Monthly", months: 1, price: null, perks: ["Full gym floor access", "Locker room", "Fitness assessment"] },
  { name: "Quarterly", months: 3, price: null, perks: ["Everything in Monthly", "1 group program", "Diet consultation"] },
  { name: "Half-yearly", months: 6, price: null, perks: ["Everything in Quarterly", "All group programs", "Body-comp scan every month"], featured: true },
  { name: "Annual", months: 12, price: null, perks: ["Everything in Half-yearly", "2 PT sessions / month", "Membership freeze (30 days)"] },
];

export const extraServices = [
  { t: "Personal training", d: "One-to-one coaching with a written plan, technique work and weekly progress reviews." },
  { t: "Diet & nutrition", d: "Habit-based meal plans built around Indian food, with fortnightly check-ins." },
  { t: "Body composition", d: "Scans for fat %, muscle mass and visceral fat so progress isn't just the scale." },
  { t: "Fitness assessment", d: "Movement screen, strength and cardio tests on day one, re-tested every 12 weeks." },
  { t: "Lockers & showers", d: "Secure lockers and changing rooms at both branches." },
  { t: "Open gym", d: "Train on your own any time during opening hours with coaches on the floor." },
];

export const offers = [
  { tag: "New members", title: "Free trial session", body: "Your first session is on us — tour the floor, train with a coach and get an assessment.", cta: "Book trial" },
  { tag: "Bring a friend", title: "Refer & earn", body: "Refer a friend who joins and both of you get extra days added to your membership.", cta: "Ask about referrals" },
  { tag: "Couples", title: "Train together", body: "Special pricing when two people join together on the same plan.", cta: "Enquire" },
  { tag: "Students", title: "Student plan", body: "Discounted plans for college students with a valid ID.", cta: "Enquire" },
];

export const values = [
  { t: "Coaching over equipment", d: "Machines don't change bodies — good coaching does. Every member gets a plan and a coach who checks it." },
  { t: "Every level, one floor", d: "First-timers, forty-plus returners, fighters and lifters train side by side, each on their own scale." },
  { t: "Measured progress", d: "Assessments, body-comp scans and logged lifts so you can see what's working." },
  { t: "Respect the floor", d: "Re-rack your weights, encourage the person next to you, leave ego at the door." },
];

export type Post = { slug: string; title: string; date: string; read: string; tag: string; image: string; excerpt: string; body: { h?: string; p: string }[] };

export const posts: Post[] = [
  {
    slug: "bmi-cut-offs-for-indians",
    title: "Why BMI cut-offs are lower for Indians",
    date: "2026-10-12",
    read: "4 min",
    tag: "Fat loss",
    image: real.kslGroupClass,
    excerpt: "A BMI of 24 is 'normal' by global standards — but not for most of us. Here's why, and what to measure instead.",
    body: [
      { p: "The WHO's global BMI ranges call 18.5–24.9 healthy. But research on Asian populations found that South Asians carry more body fat and develop diabetes and heart disease at lower BMIs than Europeans." },
      { h: "The Asian-Indian thresholds", p: "Indian consensus guidelines treat 23–24.9 as overweight and 25 or above as obese. So a BMI of 24 that looks fine on a global chart is already in the overweight band for most Indians." },
      { h: "Measure your waist too", p: "Abdominal fat is the bigger risk marker. For Asian Indians, a waist of 90 cm or more for men and 80 cm or more for women signals higher metabolic risk — even at a 'normal' BMI." },
      { h: "What we do with it", p: "Every new member gets BMI, waist and a body-composition scan on day one. Try the calculator on our Fat Loss page to see where you stand on both scales." },
    ],
  },
  {
    slug: "strength-training-after-40",
    title: "Strength training after 40: what changes",
    date: "2026-09-28",
    read: "5 min",
    tag: "Fit at 40",
    image: img.restWall,
    excerpt: "Muscle and bone start to decline after 40. Lifting is the best way to slow it — if you train a little differently.",
    body: [
      { p: "From your 40s, muscle mass, bone density and recovery speed all start to drop. The good news: resistance training is the single most effective way to slow all three." },
      { h: "Pick joint-friendly lifts", p: "Trap-bar deadlifts, box squats, landmine presses and chest-supported rows give the same training effect as their classic versions with far less stress on knees, backs and shoulders." },
      { h: "Recover on purpose", p: "Leave a day between sessions that train the same pattern, deload every fourth week, and treat sleep and protein as part of the program." },
      { h: "Don't skip balance", p: "Single-leg work and quick, light movements keep you steady on your feet — the skill that matters most later in life." },
    ],
  },
  {
    slug: "your-first-crossfit-class",
    title: "What happens in your first CrossFit class",
    date: "2026-09-10",
    read: "3 min",
    tag: "CrossFit",
    image: img.battleRopes,
    excerpt: "Nervous about the whiteboard and the clock? Here's exactly how a class runs and how we scale it for you.",
    body: [
      { p: "Every class runs to the same structure, so after your first session nothing is a surprise." },
      { h: "Warm-up (10–15 min)", p: "Mobility and light versions of the day's movements, so your body and your technique are ready." },
      { h: "Skill or strength (15 min)", p: "A lift or gymnastics skill, coached in small groups. This is where technique is built." },
      { h: "The WOD (10–20 min)", p: "The workout of the day. Your coach picks the weight, reps or movement version that fits you — nobody does the 'Rx' version on day one." },
      { h: "Cool-down", p: "Stretching, a quick log of your score, and a high-five. That's it — see you tomorrow." },
    ],
  },
  {
    slug: "muay-thai-grading-explained",
    title: "Muay Thai grading, explained",
    date: "2026-08-22",
    read: "4 min",
    tag: "Muay Thai",
    image: img.fighter,
    excerpt: "Six Khan grades from first stance to fight-ready. What each one tests and how long it usually takes.",
    body: [
      { p: "Our Muay Thai pathway runs through six Khan grades. Each grading is a practical test on pads and in drills, assessed by a senior coach." },
      { h: "Khan 1–2: foundations", p: "Stance, guard, footwork, the basic punches, teep and roundhouse, then combinations. Expect three to four months per grade with two classes a week." },
      { h: "Khan 3: defence & sparring", p: "Parries, catches and counters. Passing Khan 3 clears you for controlled technical sparring." },
      { h: "Khan 4–6: clinch to fighter", p: "Clinch work, elbows, ring craft and finally coach approval for amateur competition." },
    ],
  },
];

export const getPost = (slug?: string) => posts.find((p) => p.slug === slug);

export type Photo = { src: string; cat: "KS Layout" | "Kanakapura" | "Classes & Community"; caption: string };

export const gallery: Photo[] = [
  { src: real.kslStrength, cat: "KS Layout", caption: "KS Layout — strength floor" },
  { src: real.kslCardioWall, cat: "KS Layout", caption: "KS Layout — cardio zone" },
  { src: real.knrBuilding, cat: "Kanakapura", caption: "Kanakapura Road branch, next to Yelachenahalli Metro" },
  { src: real.kslGroupClass, cat: "Classes & Community", caption: "Group class on the mats" },
  { src: real.kslCardioRow, cat: "KS Layout", caption: "Treadmills & bikes" },
  { src: real.knrFloor, cat: "Kanakapura", caption: "Kanakapura Road — training floor" },
  { src: real.kslCommunity, cat: "Classes & Community", caption: "The Evolution community" },
  { src: real.kslMainFloor, cat: "KS Layout", caption: "KS Layout — functional area" },
];
