// Data for the Kurti Gallery page.

import type { Mood, Outfit } from "./three/kit";

/* The Kurti Lookbook: four sightings of cartoon Jensen hiding in kurtis. */

export type Cat = "work" | "escape";

export const EXHIBITS: {
  id: string;
  cat: Cat;
  where: string;
  badge: string;
  title: string;
  image: string;
  sweat: number;
  mood: Mood;
  outfit: NonNullable<Outfit>;
  blurb: string;
  excuse: string;
  spec: string;
  roasts: string[];
}[] = [
  {
    id: "01",
    cat: "work",
    where: "Office desk",
    badge: "100% fictional",
    title: "Indigo floral two-phone kurti",
    image: "/images/image_1.webp",
    sweat: 74,
    mood: "panic",
    outfit: { body: 0x27306b, trim: 0xc81e1e, flower: 0xff5a4f },
    blurb:
      "Hand-block indigo and crimson cotton. Chosen for “breathable late nights at the office”, used to juggle two ringing phones at 11:42 pm.",
    excuse: "“The office runs hot, so I wear cotton. Both phones are for work. Both of them.”",
    spec: "Hand-block cotton · Sweat index 74% · Two deep side pockets for simultaneous buzzing.",
    roasts: [
      "The kurti is innocent. The man in it told both callers he was “in a tunnel”.",
      "Indigo hides coffee spills, not two overlapping calendar invites.",
      "Even the desk plant muted his notifications.",
    ],
  },
  {
    id: "02",
    cat: "work",
    where: "All-hands meeting",
    badge: "High airflow",
    title: "Mustard big-meeting kurti",
    image: "/images/image_2.webp",
    sweat: 89,
    mood: "smug",
    outfit: { body: 0xe8b923, trim: 0x2f4bff, flower: 0x2f4bff },
    blurb:
      "Mustard and cobalt botanical print. Worn to present the quarterly plan while silencing a second phone with his elbow.",
    excuse: "“Mustard improves meeting attention by 14%. The ringing was a live demo.”",
    spec: "Mustard and cobalt floral weave · Sweat index 89% · Tested under conference-room lights.",
    roasts: [
      "He called the hemline “aerodynamic thermal management” during Q&A.",
      "Holding the clicker does not hide the burner phone in your other hand.",
      "The cat backstage already unplugged the projector.",
    ],
  },
  {
    id: "03",
    cat: "escape",
    where: "Two-dinner sprint",
    badge: "Busted at 8:14 pm",
    title: "Double-table cardio kurti",
    image: "/images/image_3.webp",
    sweat: 96,
    mood: "panic",
    outfit: { body: 0x167a78, trim: 0xfff1d0, flower: 0xff8a3d },
    blurb:
      "Side-slit cotton built for starter-to-dessert dashes across the street. Both waiters still recognised the print.",
    excuse: "“I wasn’t at two restaurants. I was jogging past a bistro in a similar print.”",
    spec: "High-mobility side-slit cotton · Sweat index 96% · Zero resistance to garlic butter.",
    roasts: [
      "You can’t claim “identical twin” when the kurti has a sauce stain shaped like Goa.",
      "Waiter 1 returned his sunglasses to Waiter 2 before dessert.",
      "Sprinting in a kurti is bold. Sprinting between two dates is a crime.",
    ],
  },
  {
    id: "04",
    cat: "escape",
    where: "Boutique trunk show",
    badge: "Stealth mode",
    title: "Crimson embroidered hideaway",
    image: "/images/image_4.webp",
    sweat: 81,
    mood: "idle",
    outfit: { body: 0xa3192b, trim: 0xfff1d0, flower: 0xfff1d0 },
    blurb:
      "Crimson and cream embroidered linen. Used as camouflage behind a kurti rack while two phones buzzed in his tote.",
    excuse: "“I’m behind this rack checking the stitching. For a client gift.”",
    spec: "Crimson and cream embroidered linen · Sweat index 81% · Pairs badly with loud ringtones.",
    roasts: [
      "Hiding behind hangers doesn’t work when your pompadour sticks out four inches.",
      "Two phones buzzing in a canvas tote sounds like angry bees.",
      "The shop asked if he needed a fitting room or a lawyer.",
    ],
  },
];

export const FILTERS: { key: "all" | Cat; label: string }[] = [
  { key: "all", label: "All exhibits" },
  { key: "work", label: "Office & meetings" },
  { key: "escape", label: "Dinner & escape" },
];

export const CLAIMS = [
  {
    tag: "Fabric excuse",
    claim: "“It’s for the airflow.”",
    truth: "He only wears breathable cotton when he is sprinting four streets between two reservations.",
  },
  {
    tag: "Pocket capacity",
    claim: "“Deep pockets for my ID badge.”",
    truth: "Left pocket: Phone A. Right pocket: Phone B. Both on silent, both vibrating.",
  },
  {
    tag: "Boutique alibi",
    claim: "“Picking up a gift.”",
    truth: "He bought three identical kurtis so he can change in a cab and nobody notices.",
  },
];

