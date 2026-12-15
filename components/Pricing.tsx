import { prices } from "@/lib/config";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section">
      <div className="mx-auto max-w-[1240px]">
        <div className="reveal">
          <h2 id="pricing-title" className="section-title">
            Simple pricing
          </h2>
          <p className="mt-4 text-lg text-muted">You see the exact total before you pay.</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {prices.map((item) => (
            <li
              key={item.name}
              className={`reveal flex flex-col rounded-panel bg-white p-6 ${
                item.highlight ? "border-2 border-blue" : "border border-line"
              }`}
            >
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="mt-1 text-muted">{item.detail}</p>
              <p className="mt-auto pt-10 font-heading">
                {item.price === null ? (
                  <span className="text-4xl font-bold">Soon</span>
                ) : (
                  <>
                    <span className={`text-4xl font-bold tracking-tight ${item.highlight ? "text-blue" : ""}`}>
                      ₹{item.price}
                    </span>{" "}
                    <span className="whitespace-nowrap text-muted">/ {item.unit}</span>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
