import { CodeMockup, PayMockup, ScanMockup, UploadMockup } from "@/components/StepMockups";

const steps = [
  { title: "Scan the QR", text: "Point your phone camera at the QR code on the kiosk.", Mockup: ScanMockup },
  {
    title: "Upload your file",
    text: "Pick a PDF, Word file or photo from Files, Camera or WhatsApp.",
    Mockup: UploadMockup,
  },
  {
    title: "Choose & pay",
    text: "Set copies, B&W or colour, and pages. Then pay with UPI.",
    Mockup: PayMockup,
  },
  {
    title: "Enter code & collect",
    text: "Type your pickup code on the kiosk screen and take your prints.",
    Mockup: CodeMockup,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="section bg-white">
      <div className="mx-auto max-w-[1240px]">
        <div className="reveal text-center">
          <p className="inline-block rounded-full border border-blue px-4 py-1.5 text-sm font-medium text-blue">
            How Prynto works
          </p>
          <h2
            id="how-title"
            className="mx-auto mt-6 max-w-4xl text-[clamp(2.25rem,6vw,4rem)] font-bold leading-[1.05] tracking-tight"
          >
            Scan. Upload. <span className="text-blue">Print.</span> In about a minute.
          </h2>
          <p className="mt-5 text-lg text-muted">Four steps, all from your phone browser. Nothing to install.</p>
        </div>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ title, text, Mockup }, i) => (
            <li key={title} className="reveal rounded-panel bg-page p-4">
              <Mockup />
              <div className="px-2 pb-3 pt-5">
                <p className="font-heading font-bold text-blue">0{i + 1}</p>
                <h3 className="mt-1 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
