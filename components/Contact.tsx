import EnquiryForm from "@/components/EnquiryForm";
import { contact } from "@/lib/config";

const isPlaceholder = (value: string) => value.startsWith("[");

function ContactLink({ value, href }: { value: string; href: string }) {
  if (isPlaceholder(value)) return <>{value}</>;
  return (
    <a href={href} className="break-words underline decoration-1 underline-offset-4 hover:text-blue">
      {value}
    </a>
  );
}

export default function Contact() {
  const rows = [
    { label: "Email", value: <ContactLink value={contact.email} href={`mailto:${contact.email}`} /> },
    {
      label: "Phone / WhatsApp",
      value: <ContactLink value={contact.phone} href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} />,
    },
    { label: "Location", value: contact.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 pb-20 md:px-8 lg:pb-28">
      <div className="reveal mx-auto grid max-w-[1240px] gap-10 rounded-panel bg-cream p-6 md:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div>
          <h2 id="contact-title" className="section-title">
            Get in touch
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Want a kiosk on your campus, or have a question about printing? Send us a message.
          </p>
          <dl className="mt-8 space-y-5">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="label">{row.label}</dt>
                <dd className="mt-1 font-heading text-lg font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
