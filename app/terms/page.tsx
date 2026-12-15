import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pickupCodeText, site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for using ${site.name} self-service printing kiosks.`,
};

const sections: LegalSection[] = [
  {
    heading: "Before you print",
    points: [
      "Check your file, page count, copies and colour settings before you pay. The kiosk prints what you choose.",
      "Colours and margins on paper can look slightly different from your screen.",
      "Keep your own copy of the file. We delete it after printing and cannot recover it.",
    ],
  },
  {
    heading: "What you may not print",
    text: ["Print only files you have the right to use. You must not use the kiosk to print:"],
    points: [
      "anything illegal, or anything that harms, threatens or harasses someone",
      "fake currency, fake identity documents, fake certificates or other forgeries",
      "books, papers or other work that would break someone else's copyright",
    ],
  },
  {
    heading: "Prices and payment",
    points: [
      "You see the exact total before you pay. The minimum order is ₹5.",
      "Payment is by UPI.",
      "Prices on this website are a guide and may change. The total shown when you pay is the price that applies.",
      "Double-sided printing is available only at selected kiosks.",
    ],
  },
  {
    heading: "Pickup codes",
    points: [pickupCodeText, "Anyone who has your code can collect your prints, so keep it private."],
  },
  {
    heading: "Refunds",
    points: [
      "If a print fails because of the kiosk, for example a paper jam, a printer fault or missing pages, you get an automatic refund for the pages that did not print.",
      "Refunds go back to the account you paid from. How fast the money arrives depends on your bank and UPI app.",
      "If a refund does not reach you, email us the date, the kiosk location and your UPI reference number.",
      "We cannot refund prints that came out correctly but had a mistake in the file or the settings you chose.",
    ],
  },
  {
    heading: "Using the kiosk",
    text: [
      "Please use the kiosk with care. Do not damage it, open it or try to interfere with its software. Kiosks may sometimes be unavailable because of maintenance, power or internet problems.",
    ],
  },
  {
    heading: "Our responsibility",
    text: [
      "If something goes wrong with a print, our responsibility is limited to the amount you paid for that order, as far as the law allows. Nothing here takes away your rights as a consumer under Indian law.",
    ],
  },
  {
    heading: "Law and changes",
    text: [
      "These terms follow the laws of India, and the courts of West Bengal will handle any dispute. If we change these terms, we will post the new version here and update the date at the top.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      updated="15 December 2026"
      intro={`These are the rules for using ${site.name} kiosks and this website. By using them, you agree to these terms.`}
      sections={sections}
    />
  );
}
