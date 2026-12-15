import { MiniKiosk, QrCode } from "@/components/steps/Scene";
import { site } from "@/lib/config";

export default function StepScan() {
  return (
    <>
      <MiniKiosk>
        <div className="mx-auto mt-3 h-9 w-20 rounded-[5px] border-2 border-[#0b1526] bg-[#0b1526]" />
        <div className="mx-auto mt-3 h-3 w-24 rounded-[3px] border-2 border-signal bg-[#0b1526]" />
        <QrCode className="mx-auto mt-5 h-[92px] w-[92px] rounded-[6px]" />
        <p className="mt-2 text-center text-[10px] text-white">Scan to begin</p>
      </MiniKiosk>
      {/* The phone frame is see-through, like a camera view of the QR code. */}
      <div className="scan-phone absolute left-1/2 top-[92px] -ml-[66px] h-[190px] w-[132px] overflow-hidden rounded-[20px] border-[5px] border-white">
        <div className="scan-line absolute inset-x-2 top-[26px] h-[3px] rounded-full bg-[#22c55e]" />
        <div className="scan-result absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white">
          <span className="scan-found rounded-full bg-[#15803d] px-2.5 py-1.5 text-white">Kiosk found ✓</span>
          <span className="scan-opening text-center">
            Opening
            <br />
            {site.domain}…
          </span>
        </div>
        <div className="scan-flash absolute inset-0 bg-white" />
      </div>
    </>
  );
}
