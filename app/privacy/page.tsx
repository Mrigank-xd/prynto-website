import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { contact, site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} handles your files, payments and contact details.`,
};

const sections: LegalSection[] = [
  {
    heading: "Files you print",
    points: [
      "We use the file you upload only to print your job.",
      "It is deleted automatically after printing. We do not keep a copy.",
      "Nobody at a counter opens your file, and we do not sell it, share it for advertising or use it for anything else.",
      `If you upload a file but do not collect your prints, write to ${contact.email} and we will delete it.`,
    ],
  },
  {
    heading: "Payments",
    text: [
      "You pay through UPI. Your UPI app and our payment partner process the payment, under their own privacy policies. We never ask for or see your UPI PIN.",
      "We keep a basic payment record, such as the amount, date, status and reference number. We need it to confirm your order, give refunds and keep our accounts.",
    ],
  },
  {
    heading: "Messages you send us",
    text: [
      "When you use the enquiry form, we receive your name, the option you chose and your phone number or email address. If you email us, we receive whatever you write. We use this only to reply to you and follow up on your request.",
    ],
  },
  {
    heading: "This website",
    text: [
      "We do not use advertising or tracking cookies. Your browser remembers, until you close the tab, that you have already seen our opening animation.",
      "Like most websites, our hosting provider may record technical details such as your IP address and browser type to keep the site secure and working.",
    ],
  },
  {
    heading: "Who we share information with",
    text: ["We share information only when it is needed:"],
    points: [
      "with companies that help us run the service, such as our payment and hosting providers. Some of them may process information outside India",
      "with the authorities, when the law requires it",
    ],
  },
  {
    heading: "How long we keep it",
    text: [
      "Files are deleted automatically after printing. We keep enquiries only as long as we need them to help you, and payment records for as long as tax and accounting law requires.",
    ],
  },
  {
    heading: "Your rights",
    text: [
      "You can ask us what personal information we hold about you, and ask us to correct or delete it. You can also withdraw your consent at any time. We may still have to keep some records, such as payments, when the law requires it.",
      "If you are not happy with our answer, you may complain to the Data Protection Board of India, as the law allows.",
    ],
  },
  {
    heading: "Children",
    text: ["If you are under 18, please use the kiosk and the enquiry form with the permission of a parent or guardian."],
  },
  {
    heading: "Changes to this policy",
    text: ["If we change this policy, we will post the new version here and update the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="15 December 2026"
      intro={`In short: ${site.name} prints your file, then deletes it automatically. This page explains what we collect and why.`}
      sections={sections}
    />
  );
}
