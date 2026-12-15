import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact, pickupCodeHours } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using Prynto self-service printing kiosks.",
};

const sections = [
  {
    heading: "Using the kiosk",
    text: "Upload only files you have the right to print. You are responsible for checking your file, pages and print options before paying.",
  },
  {
    heading: "Pickup codes",
    text: `Your pickup code is valid for ${pickupCodeHours} hours. Anyone who has the code can collect your prints, so keep it private.`,
  },
  {
    heading: "Files",
    text: "Files are deleted automatically after printing, and no file contents are stored. Keep your own copy, because we cannot recover a file for you.",
  },
  {
    heading: "Payments and refunds",
    text: "The exact total is shown before you pay. [Add your refund policy for failed or incomplete prints.]",
  },
  { heading: "Contact", text: `Questions about these terms? Write to ${contact.email}.` },
];

export default function TermsPage() {
  return <LegalPage title="Terms" sections={sections} />;
}
