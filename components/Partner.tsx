const cards = [
  {
    title: "Colleges, hostels & offices",
    text: "Put a self-service printing kiosk where your people already are, so they can print without leaving the building.",
    action: "Request a kiosk",
    className: "btn-yellow",
  },
  {
    title: "Xerox & print shop owners",
    text: "Run a Prynto kiosk as a franchise partner and let customers print for themselves, even when the counter is closed.",
    action: "Become a partner",
    className: "btn bg-white text-navy hover:bg-hero",
  },
];

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="section on-dark bg-navy text-white">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="partner-title" className="section-title reveal">
          Partner with Prynto
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map((card) => (
            <div key={card.title} className="reveal flex flex-col items-start rounded-panel bg-navy-card p-7 md:p-10">
              <h3 className="text-2xl font-semibold md:text-3xl">{card.title}</h3>
              <p className="mb-8 mt-4 max-w-md text-lg leading-relaxed text-[#cbd5e3]">{card.text}</p>
              <a href="#contact" className={`${card.className} mt-auto`}>
                {card.action}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
