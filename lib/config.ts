// Everything you are likely to edit lives here.
// Values in [SQUARE BRACKETS] are placeholders: replace them before launch.

export const site = {
  name: "Prynto",
  title: "Prynto – Self-Service Printing Kiosks in Kolkata",
  description:
    "Scan, upload, pay with UPI and collect your prints in about a minute. Prynto is a self-service document printing kiosk in Kolkata, with files deleted automatically after printing.",
};

export const contact = {
  email: "[YOUR EMAIL]",
  phone: "[YOUR NUMBER]", // include the country code, e.g. "+91 ..."
  location: "Kolkata, West Bengal",
};

/** How many hours a pickup code stays valid, e.g. "12". */
export const pickupCodeHours = "[HOURS]";

export const navLinks = [
  { label: "Product", href: "#how" },
  { label: "Why Prynto", href: "#compare" },
  { label: "Franchise", href: "#partner" },
  { label: "Pricing", href: "#pricing" },
];

export const stats = [
  { value: "24/7", caption: "Always available" },
  { value: "~60s", caption: "Per print job" },
  { value: "Auto-delete", caption: "Files after printing" },
];

export type Price = {
  name: string;
  detail: string;
  /** Amount in rupees without the ₹ sign. null shows "Soon". */
  price: string | null;
  unit?: string;
  highlight?: boolean;
};

export const prices: Price[] = [
  { name: "Black & white", detail: "Notes, assignments and forms.", price: "[PRICE]", unit: "side" },
  { name: "Colour", detail: "Slides, charts and project covers.", price: "[PRICE]", unit: "side", highlight: true },
  { name: "Blank A4 sheet", detail: "Plain paper when you run out.", price: "[PRICE]", unit: "sheet" },
  { name: "Photo prints", detail: "We're working on it.", price: null },
];

export const comparison = [
  { topic: "Waiting time", prynto: "About a minute per print job", shop: "Depends on the queue" },
  { topic: "Opening hours", prynto: "24/7", shop: "Shop hours only" },
  { topic: "Sending your file", prynto: "Upload from your phone browser", shop: "Pen drive, email or WhatsApp to the shop" },
  { topic: "Privacy", prynto: "File deleted automatically after printing", shop: "A copy can stay on the shop's computer" },
  { topic: "Payment", prynto: "UPI, with the exact total shown first", shop: "Worked out at the counter" },
  { topic: "If something fails", prynto: "You pay only for what prints", shop: "Sort it out with the shopkeeper" },
];

export const reasons = [
  { title: "Private by design", text: "Nobody at a counter opens your file. It is deleted automatically after printing." },
  { title: "Prints only when you're there", text: "Nothing comes out until you enter your pickup code at the kiosk." },
  { title: "No pen drive, no app", text: "Scan the QR code and upload from your phone browser. There is nothing to install." },
  { title: "Pay only for what prints", text: "Choose your pages and copies, see the exact total, then pay with UPI." },
];

export const faqs = [
  {
    question: "What file types can I print?",
    answer: "PDFs, Word documents and photos. You can pick them from Files, Camera or WhatsApp on your phone.",
  },
  {
    question: "How long does my pickup code stay valid?",
    answer: `Your 4-digit code works for ${pickupCodeHours} hours after you pay. Enter it on the kiosk touchscreen whenever you're ready to collect.`,
  },
  {
    question: "Is my document safe?",
    answer: "Your file is used only to print your job and is deleted automatically after printing. Printing starts only when the pickup code is entered at the kiosk, so don't share your code.",
  },
  {
    question: "Do I need an account?",
    answer: "No. There is no account to create and no app to install. Scan the QR code and everything happens in your phone browser.",
  },
  {
    question: "How can I get a kiosk at my college, hostel or office?",
    answer: "Send us an enquiry using the form below. Tell us who you are and how to reach you, and we'll get in touch.",
  },
];
