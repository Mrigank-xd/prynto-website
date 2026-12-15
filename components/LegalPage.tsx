import Footer from "@/components/Footer";
import Logo from "@/components/Logo";

type Props = { title: string; sections: { heading: string; text: string }[] };

export default function LegalPage({ title, sections }: Props) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-white px-5 py-4 md:px-8">
        <div className="mx-auto max-w-[760px]">
          <Logo />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[824px] flex-1 px-5 py-16 md:px-8">
        <h1 className="section-title">{title}</h1>
        <p className="mt-6 rounded-btn bg-cream p-4">
          [PLACEHOLDER] This is draft text. Replace it with your reviewed policy before launch.
        </p>
        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted">{section.text}</p>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
