import { Phone } from "@/components/steps/Scene";
import { samplePrice } from "@/lib/config";

function Toggle({ options, className }: { options: [string, string]; className: string }) {
  return (
    <div className="relative grid grid-cols-2 rounded-[8px] bg-steel p-1 text-center text-[10px]">
      <span className={`${className} absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[6px] bg-white shadow-sm`} />
      {options.map((option) => (
        <span key={option} className="relative py-1.5">
          {option}
        </span>
      ))}
    </div>
  );
}

export default function StepPay() {
  const total = samplePrice * 2; // two black & white copies of one page

  return (
    <Phone>
      <p className="font-heading text-[13px] font-semibold">Set up your print</p>
      <div className="mt-2 h-[118px] overflow-hidden">
        <div className="pay-track space-y-2.5">
          <div className="flex items-center justify-between">
            Copies
            <span className="flex items-center gap-2 rounded-[8px] border border-line px-2 py-1">
              −
              <span className="relative inline-block w-2 text-center">
                <span className="pay-one absolute inset-0">1</span>
                <span className="pay-two">2</span>
              </span>
              +
            </span>
          </div>
          <Toggle options={["B&W", "Colour"]} className="pay-colour" />
          <Toggle options={["Single", "Double"]} className="pay-sides" />
          <div className="flex items-center justify-between pb-1">
            Pages <span>1</span>
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
        Total
        <span className="pay-price rounded-full bg-steel px-2 py-0.5 font-semibold">
          ₹<span className="pay-total" style={{ "--end": total } as React.CSSProperties} />
        </span>
      </div>
      <div className="pay-button relative mt-2 overflow-hidden rounded-[10px] bg-accent py-2.5 text-center text-white">
        <span className="pay-label">Pay with UPI</span>
        <span className="pay-spinner absolute inset-0 grid place-items-center">
          <span className="spinner h-4 w-4 rounded-full border-2 border-white/40 border-t-white" />
        </span>
        <span className="pay-done absolute inset-0 grid place-items-center bg-[#15803d]">Paid ✓</span>
      </div>
    </Phone>
  );
}
