import { delay, MiniKiosk, Phone } from "@/components/steps/Scene";
import { demoCode } from "@/lib/config";

const dots = [
  { place: "left-3 top-24", color: "bg-signal" },
  { place: "right-4 top-20", color: "bg-accent" },
  { place: "left-6 top-56", color: "bg-white" },
  { place: "right-2 top-48", color: "bg-signal" },
  { place: "left-1 top-40", color: "bg-accent" },
  { place: "right-7 top-64", color: "bg-white" },
];

export default function StepCollect() {
  return (
    <>
      <div className="collect-kiosk absolute inset-0">
        <MiniKiosk>
          <div className="mx-auto mt-3 w-[108px] rounded-[6px] bg-[#0b1526] px-2 py-2.5 text-center text-[9px] text-white">
            Enter pickup code
            <div className="mt-1.5 flex justify-center gap-1">
              {[...demoCode].map((digit, i) => (
                <span key={i} className="grid h-6 w-5 place-items-center rounded-[4px] bg-white font-heading text-[12px] font-bold text-ink">
                  <span className="collect-key" style={delay(i)}>
                    {digit}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto mt-5 h-4 w-[112px] rounded-[4px] border-2 border-signal bg-[#0b1526]">
            <span className="collect-glow absolute -inset-1.5 rounded-[8px] border-[3px] border-signal/60" />
          </div>
          {/* Clips the sheets, so they seem to come out of the slot. */}
          <div className="absolute inset-x-0 bottom-0 top-[123px] overflow-hidden">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{ ...delay(i), rotate: `${(i - 1) * 4}deg` }}
                className="absolute left-1/2 top-2 -ml-9 block h-24 w-[72px]"
              >
                <span className="collect-sheet block h-full space-y-1.5 border border-line bg-white p-2.5" style={delay(i)}>
                  <span className="block h-1 w-2/3 bg-[#9aa7ba]" />
                  <span className="block h-1 bg-line" />
                  <span className="block h-1 bg-line" />
                  <span className="block h-1 w-1/2 bg-line" />
                </span>
              </span>
            ))}
          </div>
        </MiniKiosk>
        {dots.map((dot, i) => (
          <span key={dot.place} style={delay(i)} className={`collect-dot absolute h-2 w-2 rounded-full ${dot.place} ${dot.color}`} />
        ))}
        <span className="collect-chip absolute bottom-5 left-1/2 -ml-[78px] w-[156px] rounded-full bg-signal py-2 text-center">
          Collect your prints ✓
        </span>
      </div>
      <div className="collect-phone absolute inset-0">
        <Phone>
          <p className="mt-3 text-center font-semibold text-[#15803d]">Payment successful</p>
          <div className="mt-5 rounded-[12px] bg-steel px-2 py-4 text-center">
            Your pickup code
            <div className="mt-3 flex justify-center gap-1.5">
              {[...demoCode].map((digit, i) => (
                <span key={i} className="grid h-9 w-6 place-items-center overflow-hidden rounded-[6px] bg-white font-heading text-lg font-bold">
                  <span className="collect-digit" style={delay(i)}>
                    {digit}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Phone>
      </div>
    </>
  );
}
