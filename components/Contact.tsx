import EnquiryForm from "@/components/EnquiryForm";
import Headline from "@/components/motion/Headline";
import Reveal from "@/components/motion/Reveal";
import { contact } from "@/lib/config";

function ContactLink({ value, href }: { value: string; href: string }) {
  return (
    <a href={href} className="break-words underline decoration-1 underline-offset-4 hover:decoration-2">
      {value}
    </a>
  );
}

export default function Contact() {
  const rows = [
    { label: "Email", value: <ContactLink value={contact.email} href={`mailto:${contact.email}`} /> },
    ...(contact.phone
      ? [
          {
            label: "Phone / WhatsApp",
            value: <ContactLink value={contact.phone} href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} />,
          },
        ]
      : []),
    { label: "Location", value: contact.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-signal">
      <div className="mx-auto grid max-w-[1376px] gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="contact-title" className="section-title">
            <Headline text="Tell us where you need a kiosk" />
          </h2>
          <p className="mt-6 max-w-md text-lg font-medium leading-relaxed">
            Want one on your campus, or have a question about printing? Send us a message.
          </p>
          <dl className="mt-10 border-t-2 border-ink">
            {rows.map((row) => (
              <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b-2 border-ink py-4">
                <dt className="font-medium">{row.label}</dt>
                <dd className="font-heading text-xl font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Reveal className="rounded-panel bg-white p-6 md:p-10">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
