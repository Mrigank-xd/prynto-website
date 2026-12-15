import { reasons } from "@/lib/config";

export default function WhyPrynto() {
  return (
    <section id="why" aria-labelledby="why-title" className="section bg-white">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="why-title" className="section-title reveal">
          Why students choose Prynto
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason) => (
            <li key={reason.title} className="reveal rounded-panel border border-line p-6">
              <h3 className="text-xl font-semibold">{reason.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
