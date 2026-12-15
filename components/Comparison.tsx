import { comparison } from "@/lib/config";

export default function Comparison() {
  return (
    <section id="compare" aria-labelledby="compare-title" className="section">
      <div className="mx-auto max-w-[1080px]">
        <div className="reveal">
          <h2 id="compare-title" className="section-title">
            Prynto vs the usual print shop
          </h2>
          <p className="mt-4 text-lg text-muted">Same pages. A lot less hassle.</p>
        </div>
        <div
          role="region"
          aria-label="Comparison table"
          tabIndex={0}
          className="reveal mt-10 overflow-x-auto rounded-panel border border-line bg-white"
        >
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="font-heading">
                <td className="w-[24%] p-5" />
                <th scope="col" className="w-[38%] bg-navy p-5 text-lg font-semibold text-white">
                  Prynto kiosk
                </th>
                <th scope="col" className="p-5 text-lg font-semibold">
                  Traditional print shop
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.topic} className="border-t border-line">
                  <th scope="row" className="p-5 font-medium text-muted">
                    {row.topic}
                  </th>
                  <td className="bg-[#eef3ff] p-5 font-semibold">{row.prynto}</td>
                  <td className="p-5 text-muted">{row.shop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
