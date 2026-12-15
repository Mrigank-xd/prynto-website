import { tickerWords } from "@/lib/config";

/** A black strip of supported files and options that never stops moving. */
export default function Ticker() {
  const half = [...tickerWords, ...tickerWords];
  return (
    <div data-loop-zone className="overflow-hidden bg-ink py-5 text-signal">
      <p className="sr-only">Works with {tickerWords.join(", ")}</p>
      <div aria-hidden="true" className="ticker loop font-dot text-3xl font-black md:text-5xl">
        {[...half, ...half].map((word, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 md:px-9">{word}</span>
            <span className="h-3 w-3 bg-white md:h-4 md:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}
