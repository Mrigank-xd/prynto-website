import Headline from "@/components/motion/Headline";
import Reveal from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import StepCard from "@/components/StepCard";
import { stagger } from "@/lib/motion";

const steps = [
  { scene: "scan", title: "Scan the QR", text: "Point your phone camera at the QR code on the kiosk." },
  { scene: "upload", title: "Upload your file", text: "Pick a PDF, Word file or photo from Files, Camera or WhatsApp." },
  { scene: "pay", title: "Choose & pay", text: "Set copies, B&W or colour, and pages. Then pay with UPI." },
  { scene: "collect", title: "Enter code & collect", text: "Type your pickup code on the kiosk screen and take your prints." },
] as const;

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="section on-dark bg-ink text-white">
      <div className="mx-auto max-w-[1376px]">
        <div className="grid items-end gap-6 lg:grid-cols-[2fr_1fr]">
          <h2 id="how-title" className="section-title">
            <Headline text="Your phone is the control panel" />
          </h2>
          <Reveal>
            <p className="max-w-md text-lg text-[#b9bec8]">Four steps, all from your phone browser. Nothing to install.</p>
          </Reveal>
        </div>
        <Stagger as="ol" gap={stagger.cards} className="mt-14 grid gap-px overflow-hidden rounded-panel bg-white/20 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => (
            <StepCard key={step.title} number={i + 1} {...step} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
