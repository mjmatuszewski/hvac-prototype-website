// ─── Company Info ────────────────────────────────────────────────────────────

export const COMPANY_NAME = "Ironclad Heating & Air";
export const COMPANY_TAGLINE = "Fast, Reliable HVAC Repair. Greater Boston.";
export const COMPANY_PHONE = "(617) 555-0199";
export const COMPANY_PHONE_HREF = "tel:+16175550199";
export const COMPANY_FOUNDED = 2009;
export const COMPANY_LICENSE_PLACEHOLDER = "MA Lic. #HIC-XXXXXX"; // replace before going live

// ─── Service Area ─────────────────────────────────────────────────────────────
// Also fed into JSON-LD areaServed — never use a street address

export const SERVICE_AREA_TOWNS = [
  "Newton",
  "Somerville",
  "Quincy",
  "Brookline",
  "Waltham",
  "Medford",
  "Malden",
  "Watertown",
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export const STATS = [
  { value: "12,400+", label: "Emergency Calls Answered Since 2009" },
  { value: "92%", label: "First-Visit Fix Rate" },
  { value: "47 min", label: "Average Arrival Time" },
  { value: "4.9★", label: "Average Rating Across 600+ Reviews" },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    quote:
      "AC went out on a Friday afternoon with temps in the 90s. Tech showed up within an hour and had it running before we lost the rest of the day.",
    author: "Dave",
    location: "Newton",
    rating: 5,
  },
  {
    quote:
      "Furnace died the morning of a snowstorm. They explained exactly what broke and why, no upsell pressure.",
    author: "Karen",
    location: "Somerville",
    rating: 5,
  },
  {
    quote:
      "Quoted me the plan before touching anything. Nice change from contractors who surprise you at the end.",
    author: "Marcus",
    location: "Quincy",
    rating: 5,
  },
  {
    quote:
      "Third time using them for our rental properties. Always on time, always clean work.",
    author: "Priya",
    location: "Brookline",
    rating: 5,
  },
  {
    quote:
      "Called Saturday morning, tech was there by 10 AM. Diagnosed, fixed, and done before noon.",
    author: "Tom",
    location: "Waltham",
    rating: 5,
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const FAQ_ITEMS = [
  {
    question: "How fast can you actually get here?",
    answer:
      "Most calls get a technician on-site within an hour during business hours. You get a live person on the phone, not a call center voicemail.",
  },
  {
    question: "What are your hours?",
    answer:
      "We operate Monday through Saturday, 7 AM to 7 PM. Call during those hours and a real person answers. No voicemail, no call center.",
  },
  {
    question: "Are your technicians actually licensed and insured?",
    answer:
      "Every technician is licensed, insured, and background-checked before they're ever sent to a home.",
  },
  {
    question: "What if the problem isn't fixable in one visit?",
    answer:
      "Fully-stocked trucks mean most repairs finish same-visit. If a part needs to be special-ordered, you'll know exactly what to expect.",
  },
  {
    question: "How do I know I won't get surprise charges on the invoice?",
    answer:
      "You approve the plan after diagnosis, before any repair work begins. What you agree to is what you get.",
  },
  {
    question: "Is it worth calling for a smaller issue, or should I wait?",
    answer:
      "Small HVAC issues rarely stay small. A quick diagnostic call now is almost always better than an emergency call later.",
  },
  {
    question: "What if I'm not satisfied with the repair?",
    answer:
      "Every repair is backed by a 1-year workmanship warranty on parts and labor.",
  },
];

// ─── Advantage Cards ──────────────────────────────────────────────────────────

export const ADVANTAGE_ITEMS = [
  {
    icon: "Phone",
    title: "Live Phone Dispatch",
    body: "A real person answers your call. Never a voicemail, never a call center.",
  },
  {
    icon: "ShieldCheck",
    title: "Upfront Diagnosis Promise",
    body: "You approve the plan before any repair work starts. No surprises on the invoice.",
  },
  {
    icon: "BadgeCheck",
    title: "Licensed, Insured & Background-Checked",
    body: "Every technician is vetted before they ever set foot in your home.",
  },
  {
    icon: "Wrench",
    title: "1-Year Workmanship Warranty",
    body: "Every repair is backed by a full year of parts-and-labor coverage.",
  },
  {
    icon: "Clock",
    title: "Fully-Stocked Trucks",
    body: "Most repairs finished in a single visit. No waiting on parts.",
  },
  {
    icon: "CheckCircle",
    title: "On-Time Arrival Guarantee",
    body: "We call 30 minutes out, every time, so you're never left guessing.",
  },
];

// ─── Before/After Cases ───────────────────────────────────────────────────────

export const CASE_STUDIES = [
  {
    title: "AC Failure During a Heatwave",
    problem:
      "A Newton family's AC died on a Friday afternoon with two young kids and temps pushing 95°F.",
    response:
      "Call answered live at 1:15 PM. Technician on-site within 45 minutes.",
    result:
      "Failed capacitor diagnosed and replaced on the spot. AC running again before dinner.",
  },
  {
    title: "Furnace Out Before a Snowstorm",
    problem:
      "A Somerville homeowner's furnace failed the morning a snowstorm was forecasted, temps dropping into the teens.",
    response:
      "Technician arrived same-day and walked the homeowner through the failed ignitor before starting work.",
    result:
      "Furnace fully operational within two hours. Heat never lost through the storm.",
  },
  {
    title: "The Issue Other Contractors Missed",
    problem:
      "A Quincy homeowner had two previous contractors 'fix' a recurring AC issue that kept coming back within weeks.",
    response:
      "Ironclad ran a full diagnostic instead of a quick patch and found a refrigerant leak the prior contractors missed.",
    result:
      "Repaired once, correctly. No repeat visits, no recurring issue.",
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export const SERVICES = [
  {
    icon: "Wind",
    title: "AC Repair",
    description: "Same-day cooling repair, any brand, any breakdown.",
  },
  {
    icon: "Flame",
    title: "Furnace Repair",
    description: "Fast furnace diagnostics and repair before the cold sets in.",
  },
  {
    icon: "Zap",
    title: "Emergency HVAC",
    description: "Live dispatch Mon–Sat, 7 AM–7 PM. We answer when you call.",
  },
];
