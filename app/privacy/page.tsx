import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Prynto handles your files and contact details.",
};

const sections = [
  {
    heading: "Your files",
    text: "Files you upload are used only to print your job. They are deleted automatically after printing, and we do not store their contents.",
  },
  {
    heading: "Payments",
    text: "Payments are made through UPI. [Add your payment provider and the transaction details you keep.]",
  },
  {
    heading: "Enquiries",
    text: "When you send the contact form, we receive your name, the option you chose and your phone number or email address. We use them to reply to you. [Add how long you keep them.]",
  },
  { heading: "Contact", text: `For privacy questions, write to ${contact.email}.` },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" sections={sections} />;
}
