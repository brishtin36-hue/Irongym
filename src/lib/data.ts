export const GYM = {
  name: "Iron Empire Gym",
  tagline: "Transform Your Body, Transform Your Life",
  phone: "+13105554766",
  phoneDisplay: "(310) 555-IRON",
  email: "empire@ironempire.gym",
  whatsapp: "13105554766",
  address: "900 W Olympic Blvd",
  city: "Los Angeles, CA 90015",
  mapEmbed:
    "https://maps.google.com/maps?q=900+W+Olympic+Blvd,+Los+Angeles,+CA+90015&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hours: [
    { day: "Monday – Friday", time: "6:00 AM – 10:00 PM" },
    { day: "Saturday", time: "7:00 AM – 9:00 PM" },
    { day: "Sunday", time: "7:00 AM – 8:00 PM" },
  ],
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com",
    x: "https://x.com",
  },
};

export const services = [
  {
    id: "personal-training",
    title: "Personal Training",
    kicker: "1-ON-1 COMMAND",
    copy: "Elite coaches who design programs around your body, goals, and schedule. No guesswork. Just results.",
    image: "/images/personal-training.jpg",
    points: ["Custom programming", "Form correction", "Weekly check-ins"],
  },
  {
    id: "group-classes",
    title: "Group Classes",
    kicker: "PACK ENERGY",
    copy: "HIIT, strength circuits, boxing, and mobility — led by coaches who refuse to let you quit.",
    image: "/images/group-classes.jpg",
    points: ["40+ weekly classes", "All skill levels", "Community heat"],
  },
  {
    id: "cardio-zone",
    title: "Cardio Zone",
    kicker: "ENGINE ROOM",
    copy: "A full floor of assault bikes, treadmills, rowers, and sleds. Condition like an athlete.",
    image: "/images/cardio-zone.jpg",
    points: ["Latest machines", "Heart-rate zones", "Open 6AM–10PM"],
  },
  {
    id: "weight-lifting",
    title: "Weight Lifting",
    kicker: "THE IRON FLOOR",
    copy: "Competition platforms, bumper plates, racks, and enough iron to build an empire. No waiting. No excuses.",
    image: "/images/weight-lifting.jpg",
    points: ["Olympic platforms", "Full rack rows", "24/7 Elite access"],
  },
];

export const plans = [
  {
    id: "basic",
    name: "Basic",
    blurb: "Start the war.",
    monthly: 39,
    yearly: 29,
    featured: false,
    features: [
      "Gym floor access",
      "Cardio zone",
      "Locker rooms & showers",
      "2 guest passes / month",
      "App workout library",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    blurb: "Train like you mean it.",
    monthly: 79,
    yearly: 59,
    featured: true,
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "1 PT session / month",
      "Sauna & recovery lounge",
      "Nutrition starter plan",
      "Priority class booking",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    blurb: "Rule the floor.",
    monthly: 149,
    yearly: 119,
    featured: false,
    features: [
      "Everything in Pro",
      "4 PT sessions / month",
      "24/7 building access",
      "Custom meal coaching",
      "Body composition scans",
      "Guest privileges unlimited",
      "Competition prep support",
    ],
  },
];

export const stories = [
  {
    id: "maya",
    name: "Maya Reyes",
    role: "Pro Member · 14 months",
    quote:
      "I walked in scared of the squat rack. Iron Empire turned fear into fuel. Down 38 lbs and I deadlift 255.",
    result: "−38 lbs · +255 lb DL",
    before: "/images/before-1.jpg",
    after: "/images/after-1.jpg",
    avatar: "/images/testimonial-2.jpg",
  },
  {
    id: "andre",
    name: "Andre Cole",
    role: "Elite Member · 11 months",
    quote:
      "The coaches don't babysit. They demand. I showed up soft. I leave every session sharper than the last.",
    result: "−27 lbs · +18% lean mass",
    before: "/images/before-2.jpg",
    after: "/images/after-2.jpg",
    avatar: "/images/testimonial-1.jpg",
  },
  {
    id: "sloane",
    name: "Sloane Park",
    role: "Pro Member · 9 months",
    quote:
      "Group classes here hit different. The energy is violent in the best way. I finally look like I train.",
    result: "−22 lbs · first pull-up",
    before: "/images/before-3.jpg",
    after: "/images/after-3.jpg",
    avatar: "/images/testimonial-4.jpg",
  },
];

export const schedule = [
  { time: "06:00", name: "Iron Open", type: "Floor" },
  { time: "06:30", name: "Sunrise Strength", type: "Class" },
  { time: "12:10", name: "Lunch HIIT", type: "Class" },
  { time: "17:30", name: "Empire Circuit", type: "Class" },
  { time: "18:45", name: "Heavy Night", type: "Lifting" },
  { time: "20:00", name: "Fight Conditioning", type: "Class" },
];

export const stats = [
  { value: "12K+", label: "Members Forged" },
  { value: "48", label: "Elite Coaches" },
  { value: "18K", label: "Sq Ft of Iron" },
  { value: "6AM", label: "Doors Open Daily" },
];
