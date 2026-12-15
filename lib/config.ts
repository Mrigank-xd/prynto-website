// Everything you are likely to edit lives here.

/** Change the brand name here and it updates across the site. */
const name = "Prynto";

export const site = {
  name,
  /** Your web address. Used for link previews and the "Scan the QR" animation. */
  domain: "prynto.tech",
  title: `${name} – Self-Service Printing Kiosks in West Bengal`,
  description:
    `Scan, upload, pay with UPI and collect your prints in about a minute. ${name} is a self-service document printing kiosk in West Bengal, with files deleted automatically after printing.`,
};

export const contact = {
  email: "hello@prynto.tech",
  phone: "", // leave empty to hide it. Include the country code, e.g. "+91 ..."
  location: "West Bengal",
};

/** How many hours a pickup code stays valid, e.g. "12". Empty shows a general sentence. */
const pickupCodeHours = "";

export const pickupCodeText = pickupCodeHours
  ? `Your pickup code works for ${pickupCodeHours} hours after you pay.`
  : "Your pickup code works for a limited time, so collect your prints soon after you pay.";

/** Example code used in the animations. */
export const demoCode = "4729";

export const navLinks = [
  { label: "Product", href: "#how" },
  { label: `Why ${name}`, href: "#compare" },
  { label: "Franchise", href: "#partner" },
  { label: "Pricing", href: "#pricing" },
];

export const stats = [
  { value: "24/7", caption: "Always available" },
  { value: "~60s", caption: "Per print job" },
  { value: "Auto-delete", caption: "Files after printing" },
];

/** The seven steps shown on the kiosk screen and in the live print-job panel. */
export const jobSteps = [
  { label: "Scan QR", note: "phone camera" },
  { label: "Upload files", note: "PDF, Word, photo" },
  { label: "Print settings", note: "copies, colour" },
  { label: "Pay", note: "UPI" },
  { label: "Enter OTP", note: "on the kiosk" },
  { label: "Printing files", note: "A4" },
  { label: "Files deleted", note: "automatic" },
];

/** Moves across the black strip under the hero. */
export const tickerWords = ["PDF", "DOCX", "JPG", "PNG", "A4", "Black & white", "Colour", "UPI"];

/* ---------- Prices. Amounts are in rupees, without the ₹ sign. ---------- */

/** One black & white page. Also used by the "Choose & pay" animation. */
const blackAndWhitePage = "3";

export type PriceRow = { name: string; detail: string; price: string; unit?: string };

export const priceGroups: { title: string; rows: PriceRow[] }[] = [
  {
    title: "Document printing",
    rows: [
      { name: "Black & white", detail: "Notes, assignments, forms", price: blackAndWhitePage, unit: "page" },
      { name: "Black & white, double-sided*", detail: "Both sides of one sheet", price: "5", unit: "sheet" },
      { name: "Colour", detail: "Text with colour headings, charts, diagrams", price: "10", unit: "page" },
      { name: "Colour, image-heavy", detail: "More than half the page covered: posters, full-page photos", price: "15", unit: "page" },
      { name: "Colour, double-sided*", detail: "Both sides of one sheet", price: "18", unit: "sheet" },
      { name: "Blank A4 sheet", detail: "For forms or rough work", price: "2", unit: "sheet" },
    ],
  },
  {
    title: "Bulk & student offers",
    rows: [
      { name: "Black & white, 50+ pages", detail: "In a single order", price: "2.50", unit: "page" },
      { name: "Black & white, 100+ pages", detail: "In a single order", price: "2", unit: "page" },
      { name: "Exam-season Notes Pack", detail: "Up to 200 black & white pages in one order", price: "399" },
    ],
  },
  {
    title: "Coming soon",
    rows: [
      { name: "Passport photos", detail: "8 photos on one glossy 4×6 sheet", price: "40" },
      { name: "Photo print 4×6", detail: "Glossy photo paper", price: "15" },
      { name: "A4 glossy photo", detail: "Glossy photo paper", price: "40" },
      { name: "Scan to phone", detail: "A PDF of your document", price: "2", unit: "page" },
    ],
  },
];

export const samplePrice = Number(blackAndWhitePage);

export const priceNotes = [
  "Minimum order ₹5",
  "Paper and ink included",
  "Automatic refund if a print fails",
];

export const priceSmallPrint = "*Double-sided printing is available at selected kiosks. Prices may change.";

export const comparison = [
  { topic: "Waiting time", kiosk: "About a minute per print job", shop: "Depends on the queue" },
  { topic: "Opening hours", kiosk: "24/7", shop: "Shop hours only" },
  { topic: "Sending your file", kiosk: "Upload from your phone browser", shop: "Pen drive, email or WhatsApp to the shop" },
  { topic: "Privacy", kiosk: "File deleted automatically after printing", shop: "A copy can stay on the shop's computer" },
  { topic: "Payment", kiosk: "UPI, with the exact total shown first", shop: "Worked out at the counter" },
  { topic: "If something fails", kiosk: "Automatic refund if a print fails", shop: "Sort it out with the shopkeeper" },
];

export const reasons: { icon: "shield" | "person" | "phone" | "receipt"; title: string; text: string }[] = [
  { icon: "shield", title: "Private by design", text: "Nobody at a counter opens your file. It is deleted automatically after printing." },
  { icon: "person", title: "Prints only when you're there", text: "Nothing comes out until you enter your pickup code at the kiosk." },
  { icon: "phone", title: "No pen drive, no app", text: "Scan the QR code and upload from your phone browser. There is nothing to install." },
  { icon: "receipt", title: "Pay only for what prints", text: "Choose your pages and copies, see the exact total, then pay with UPI." },
];

export const faqs = [
  {
    question: "What file types can I print?",
    answer: "PDFs, Word documents and photos. You can pick them from Files, Camera or WhatsApp on your phone.",
  },
  {
    question: "How long does my pickup code stay valid?",
    answer: `${pickupCodeText} Enter the 4 digits on the kiosk touchscreen when you're ready to collect.`,
  },
  {
    question: "What happens if my print fails?",
    answer: "You get an automatic refund.",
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
