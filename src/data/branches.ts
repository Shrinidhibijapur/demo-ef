import { img, real } from "./images";

// Addresses, phone and opening hours come from the gym's Google Maps / FITPASS listings and Instagram.
// Trainer names and class slots are placeholders — replace them with the real ones before going live.

export type Trainer = { name: string; role: string; focus: string; years: number; image: string };
export type Slot = { time: string; mon: string; tue: string; wed: string; thu: string; fri: string; sat: string; sun: string };

export type Branch = {
  slug: string;
  name: string;
  navLabel: string;
  area: string;
  short: string;
  address: string;
  hours: { weekdays: string; sunday: string };
  phone: string;
  mapQuery: string;
  coords: string; // lat,lng of the gym's Google Maps pin
  floors: string;
  image: string;
  gallery: string[];
  blurb: string;
  services: string[]; // service slugs
  amenities: string[];
  timetable: Slot[];
  trainers: Trainer[];
};

export const branches: Branch[] = [
  {
    slug: "kumaraswamy-layout",
    name: "Kumaraswamy Layout",
    navLabel: "KS Layout Branch",
    area: "KS Layout · 2nd Stage",
    short: "KSL",
    address: "#1833, 3rd & 4th Floor, 14th Cross Rd, 2nd Stage, Kumaraswamy Layout, Bengaluru",
    hours: { weekdays: "05:00 – 23:00", sunday: "Open · reduced slots" },
    phone: "+91 63643 54283",
    mapQuery: "Evolution Fitness, 14th Cross Rd, Kumaraswamy Layout 2nd Stage, Bengaluru",
    coords: "12.9059806,77.5584138",
    floors: "Two floors",
    image: real.kslStrength,
    gallery: [real.kslMainFloor, real.kslCardioWall, real.kslGroupClass, real.kslCardioRow],
    blurb:
      "The flagship. Two floors split between a free-weight floor with platforms and a functional box for CrossFit and fight training.",
    services: ["crossfit", "bodybuilding-strength", "muay-thai", "fat-loss", "fit-at-40"],
    amenities: ["Lifting platforms", "Functional rig", "Heavy bags", "Cardio deck", "Lockers", "Body-comp scans"],
    timetable: [
      { time: "06:00", mon: "CrossFit", tue: "CrossFit", wed: "CrossFit", thu: "CrossFit", fri: "CrossFit", sat: "Team WOD", sun: "—" },
      { time: "07:00", mon: "Fit at 40", tue: "Strength", wed: "Fit at 40", thu: "Strength", fri: "Fit at 40", sat: "Open gym", sun: "Mobility" },
      { time: "08:00", mon: "Fat Loss", tue: "CrossFit", wed: "Fat Loss", thu: "CrossFit", fri: "Fat Loss", sat: "Sparring", sun: "—" },
      { time: "11:00", mon: "CrossFit", tue: "—", wed: "CrossFit", thu: "—", fri: "CrossFit", sat: "—", sun: "—" },
      { time: "18:00", mon: "Muay Thai", tue: "Strength", wed: "Muay Thai", thu: "Strength", fri: "Muay Thai", sat: "Fat Loss", sun: "—" },
      { time: "19:30", mon: "Fat Loss", tue: "Conditioning", wed: "Fat Loss", thu: "Sparring", fri: "Strength", sat: "—", sun: "—" },
    ],
    trainers: [
      { name: "Arjun Rao", role: "Head Coach", focus: "Strength & powerlifting", years: 9, image: img.bodybuilder },
      { name: "Meera Shenoy", role: "CrossFit Lead", focus: "Gymnastics & metcons", years: 6, image: img.overheadPress },
      { name: "Kiran Gowda", role: "Muay Thai Kru", focus: "Clinch & sparring", years: 8, image: img.fighter },
      { name: "Nisha Patil", role: "Nutrition Coach", focus: "Fat loss & habits", years: 5, image: img.groupClass },
    ],
  },
  {
    slug: "kanakapura-road",
    name: "Kanakapura Road",
    navLabel: "Kanakapura Branch",
    area: "Yelachenahalli · next to the metro",
    short: "KNR",
    address: "No. 4, 2nd Floor, J.C. Industrial Estate, Kanakapura Road, next to Yelachenahalli Metro, Bengaluru",
    hours: { weekdays: "05:00 – 22:30", sunday: "Open · reduced slots" },
    phone: "+91 96112 90907",
    mapQuery: "Evolution Fitness, J.C. Industrial Estate, Kanakapura Road, Yelachenahalli, Bengaluru",
    coords: "12.8941615,77.5679087",
    floors: "One open floor",
    image: real.knrBuilding,
    gallery: [real.knrFloor, real.knrBuilding, img.kettlebell, img.battleRopes],
    blurb:
      "A metro-side box built around conditioning. Rowers, sleds and an open rig — the place for early CrossFit and late-evening strength.",
    services: ["crossfit", "bodybuilding-strength", "fat-loss", "fit-at-40"],
    amenities: ["Open rig", "Rowers & bikes", "Sled lane", "Free-weight zone", "Showers", "Metro access"],
    timetable: [
      { time: "05:30", mon: "CrossFit", tue: "CrossFit", wed: "CrossFit", thu: "CrossFit", fri: "CrossFit", sat: "Team WOD", sun: "—" },
      { time: "07:00", mon: "Strength", tue: "Fat Loss", wed: "Strength", thu: "Fat Loss", fri: "Strength", sat: "Fit at 40", sun: "Open gym" },
      { time: "09:30", mon: "Fit at 40", tue: "—", wed: "Fit at 40", thu: "—", fri: "Fit at 40", sat: "—", sun: "—" },
      { time: "18:30", mon: "CrossFit", tue: "Strength", wed: "CrossFit", thu: "Strength", fri: "CrossFit", sat: "Fat Loss", sun: "—" },
      { time: "20:00", mon: "Fat Loss", tue: "CrossFit", wed: "Fat Loss", thu: "CrossFit", fri: "Open gym", sat: "—", sun: "—" },
    ],
    trainers: [
      { name: "Rohit Naik", role: "Branch Coach", focus: "Hypertrophy programming", years: 7, image: img.curl },
      { name: "Sneha Reddy", role: "CrossFit Coach", focus: "Olympic lifting", years: 5, image: img.squatBack },
      { name: "Vikram Hegde", role: "Fit at 40 Coach", focus: "Mobility & joint care", years: 11, image: img.restWall },
    ],
  },
];

export const mapEmbed = (b: Branch) => `https://maps.google.com/maps?q=${b.coords}&z=17&output=embed`;
export const mapDirections = (b: Branch) => `https://www.google.com/maps/dir/?api=1&destination=${b.coords}`;
export const whatsappUrl = (b: Branch, message: string) =>
  `https://wa.me/${b.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const getBranch = (slug?: string) => branches.find((b) => b.slug === slug);
