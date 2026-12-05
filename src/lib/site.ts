/**
 * Aamantran — single source of truth for brand + business details.
 * Everything on the site (header, footer, designs, pricing, FAQ, legal pages) reads from here.
 */

export const SITE = {
  brand: "Aamantran",
  brandScript: "आमंत्रण",
  tagline: "Invitations that open like a story.",
  domain: "amntrn.in",
  url: "https://amntrn.in",

  // ---- Contact (used across footer, contact page, legal pages) ----
  // WhatsApp number for every Enquire button (country code, no +, no spaces)
  whatsapp: "917875795738",
  email: "adityaramnani91581@gmail.com",
  location: "Mumbai, Maharashtra, India",

  // ---- Legal entity (used in the legal pages) ----
  legal: {
    entityName: "Ray Ventures",
    // set true once you accept online payments (Razorpay etc.); switches on the payment-gateway clauses
    takesOnlinePayments: false,
    effectiveDate: "2 November 2026",
    advancePercent: 30,
  },

  // ---- WhatsApp enquiry prefill ----
  enquiryMessage: "Hi Aamantran! I'd love to know more about your wedding invitations.",
} as const;

export function waLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// ---- Navigation ----
export const NAV: { label: string; href: string }[] = [
  { label: "Designs", href: "/#designs" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/#how" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

// ---- Designs (preview video + cover live in /public/designs/<slug>.mp4 / .webp) ----
export type Design = { slug: string; name: string; note: string; tag?: string };

export const DESIGNS: Design[] = [
  { slug: "emerald-gold", name: "Emerald & Gold", note: "Deep emerald, antique gold & a hint of wine" },
  { slug: "lotus-courtyard", name: "Lotus Courtyard", note: "Painted pavilion, peacock & lotus · blush & gold", tag: "Painted artwork" },
  { slug: "kerala-kasavu", name: "Kerala Kasavu", note: "Cream & gold kasavu bands" },
  { slug: "royal-rajasthani", name: "Royal Rajasthani", note: "Maroon & gold · arched frame" },
  { slug: "modern-minimal", name: "Modern Minimal", note: "Ivory & charcoal · clean type" },
  { slug: "temple-brass", name: "Temple", note: "Teak & brass · jasmine strand" },
  { slug: "coastal", name: "Coastal", note: "Sand & sea blue · soft waves" },
  { slug: "boho-blossom", name: "Boho Blossom", note: "Terracotta & sage · hand-painted florals", tag: "Painted artwork" },
];

// ---- Experiences: interactive invitations (preview video + cover in /public/experiences/<slug>.mp4 / .webp) ----
// Only experiences whose every element is a finished, realistic render are listed here.
export type Experience = { slug: string; name: string; line: string; how: string; demo: string };

export const EXPERIENCES: Experience[] = [
  {
    slug: "lantern-night",
    name: "Lantern Night",
    line: "A single lantern waits in the dusk. One tap and it rises, and a sky of lanterns follows.",
    how: "Tap to light the lantern",
    demo: "/i/lantern-night",
  },
];

// What every experience comes with, on every plan
export const EXPERIENCE_INCLUDES: string[] = [
  "Your names, events and venues",
  "Event timeline with venue maps",
  "RSVPs straight to your WhatsApp",
  "Animated invitation to send to every guest",
  "Works on every phone, no app needed",
  "One link to share with all your guests",
];

// ---- Pricing: plans (each includes everything in the one before it) ----
export type PlanId = "classic" | "signature" | "bespoke";
export type Tier = {
  id: PlanId;
  name: string;
  price: string;
  note: string;
  highlight?: boolean;
  features: string[];
};

export const TIERS: Tier[] = [
  {
    id: "classic",
    name: "Classic",
    price: "₹6,999",
    note: "RSVP website + animated invitation",
    features: [
      "Any design from the collection",
      "RSVP website personalised with your names, events & venues",
      "Animated invitation to broadcast to all your guests",
      "Tap-to-open reveal & scratch-card save-the-date",
      "Event timeline & venue maps",
      "Guests' RSVPs arrive on your WhatsApp",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    price: "₹9,999",
    note: "Every RSVP in one place",
    highlight: true,
    features: [
      "Everything in Classic",
      "All RSVPs collected in your own Google Sheet",
      "Headcount for every event, ready for your caterer",
      "Live countdown to the wedding",
      "Add-to-calendar for your guests",
    ],
  },
  {
    id: "bespoke",
    name: "Bespoke",
    price: "₹15,999",
    note: "The complete experience",
    features: [
      "Everything in Signature",
      "Custom monogram / couple logo",
      "Pull-to-release reveal — our premium animation",
      "Guest photo gallery — guests upload, you see every photo in one place",
      "Priority WhatsApp support",
    ],
  },
];

// ---- Plan comparison table ----
export const PLAN_MATRIX: { label: string; values: [string, string, string] }[] = [
  { label: "RSVP website (any design)", values: ["✓", "✓", "✓"] },
  { label: "Animated invitation", values: ["✓", "✓", "✓"] },
  { label: "Tap-to-open & scratch-card save-the-date", values: ["✓", "✓", "✓"] },
  { label: "Event timeline & venue maps", values: ["✓", "✓", "✓"] },
  { label: "Where RSVPs go", values: ["Your WhatsApp", "Google Sheet", "Google Sheet"] },
  { label: "Headcount per event", values: ["—", "✓", "✓"] },
  { label: "Countdown & add-to-calendar", values: ["—", "✓", "✓"] },
  { label: "Custom monogram / couple logo", values: ["Add-on ₹999", "Add-on ₹999", "✓"] },
  { label: "Pull-to-release reveal", values: ["—", "—", "✓"] },
  { label: "Guest photo gallery", values: ["—", "—", "✓"] },
  { label: "Priority support", values: ["—", "—", "✓"] },
];

// ---- What happens after you enquire ----
export const PROCESS: { head: string; body: string }[] = [
  { head: "Say hello on WhatsApp", body: "Tell us your date and the plan or design you like. Ask us anything." },
  { head: "Share your details", body: "Fill our 2-minute wedding brief — names, events, venues, colours." },
  { head: "Pay a 30% advance", body: "By UPI or bank transfer. This books your slot and we start designing." },
  { head: "Review your first draft", body: "You get a private link to your RSVP website and the invitation to check." },
  { head: "Request changes", body: "Tell us what to tweak on WhatsApp — we revise until it's right." },
  { head: "Pay the balance & share", body: "Your final link and invitation are ready to send to your guests." },
];

// ---- Pricing: the animated invitation (image / video) ----
export const INVITATION = {
  name: "Animated Invitation",
  price: "₹2,999",
  note: "A beautifully animated image or video with your event details — ready to broadcast to all your guests on WhatsApp.",
};

// ---- Pricing: add-ons ----
export const ADDONS: { name: string; price: string }[] = [
  { name: "Custom monogram / couple logo", price: "₹999" },
  { name: "Additional function / event", price: "₹1,500" },
  { name: "Same-day rush delivery", price: "₹1,500" },
  { name: "Extra revision", price: "₹500" },
];

// ---- FAQ ----
export const FAQS: { q: string; a: string }[] = [
  {
    q: "What's the difference between the Invitation and the RSVP website?",
    a: "The Invitation is an animated image or video with your event details, made to broadcast to all your guests on WhatsApp. The RSVP website is a full interactive invitation your guests open from a link — with your events, venue maps and a form to tell you whether they're coming. Every plan includes both.",
  },
  {
    q: "Which plan should I choose?",
    a: "Classic if you're happy to receive each RSVP as a WhatsApp message. Signature if you want every response collected in one Google Sheet with headcounts per event — the easiest way to plan catering. Bespoke if you also want your own monogram, our premium pull-to-release reveal and a photo gallery where guests upload pictures for you.",
  },
  {
    q: "Can I choose any design on any plan?",
    a: "Yes. All designs are available on every plan. The plan decides which features and animations are switched on.",
  },
  {
    q: "How do my guests RSVP?",
    a: "They open your link, tap through the invitation and fill a short form for each event — whether they're coming, how many, and their names. On Classic the RSVP arrives on your WhatsApp; on Signature and Bespoke it's added to your Google Sheet automatically.",
  },
  {
    q: "How does the guest photo gallery work?",
    a: "On Bespoke, your RSVP website gets an upload section. Guests add their photos from their phones, and you see every photo together in your private gallery — no chasing people for pictures after the wedding.",
  },
  {
    q: "We have more than one function. Is that included?",
    a: "Your plan covers your main event. Each additional function — haldi, mehndi, sangeet, reception and so on — is ₹1,500, with its own timing, venue, map and RSVP.",
  },
  {
    q: "How long does it take?",
    a: "You'll usually see your first draft within 3 working days of sending your brief and advance. Need it faster? Same-day rush delivery is ₹1,500.",
  },
  {
    q: "How many changes can I make?",
    a: "We revise until your details and design choices are right. Larger changes after you've approved the final version — for example a new date or venue — are ₹500 per revision.",
  },
  {
    q: "How do I pay?",
    a: "A 30% advance by UPI or bank transfer to begin, and the balance before we deliver your final link and invitation. Payment details are shared on WhatsApp when you confirm.",
  },
  {
    q: "Can I see a design live before ordering?",
    a: "Yes — tap \"Try it live\" on any design to open a working demo, switch between plans and send a test RSVP. After your advance you get a private personalised draft to review before anything is shared.",
  },
  {
    q: "Is my information private?",
    a: "Yes. Your RSVP website lives on a private link that isn't listed on Google, and guest responses are visible only to you.",
  },
  {
    q: "What device does it work on?",
    a: "Any phone, tablet or computer with a web browser. The link opens instantly — nothing to download or install.",
  },
];
