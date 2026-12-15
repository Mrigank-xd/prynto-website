import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { contact } from "@/lib/config";

export type LegalSection = { heading: string; text?: string[]; points?: string[] };

type Props = { title: string; intro: string; updated: string; sections: LegalSection[] };

export default function LegalPage({ title, intro, updated, sections }: Props) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <header className="on-dark bg-ink px-5 py-3.5 text-white md:px-8">
        <div className="mx-auto max-w-[1376px]">
          <Logo />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[824px] flex-1 px-5 py-16 text-lg leading-relaxed md:px-8 lg:py-24">
        <h1 className="section-title">{title}</h1>
        <p className="mt-4 text-base text-muted">Last updated: {updated}</p>
        <p className="mt-8 text-xl font-medium">{intro}</p>
        {sections.map((section) => (
          <section key={section.heading} className="mt-12 border-t-2 border-ink pt-6">
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            {section.text?.map((text) => (
              <p key={text} className="mt-3 text-muted">
                {text}
              </p>
            ))}
            {section.points && (
              <ul className="mt-3 list-square space-y-2 pl-5 text-muted marker:text-signal">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section className="mt-12 border-t-2 border-ink pt-6">
          <h2 className="text-2xl font-semibold">Contact us</h2>
          <p className="mt-3 text-muted">
            Questions or complaints? Write to{" "}
            <a href={`mailto:${contact.email}`} className="font-semibold text-accent underline underline-offset-4">
              {contact.email}
            </a>
            . We are based in {contact.location}, India.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
