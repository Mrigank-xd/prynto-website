import MotionToggle from "@/components/motion/MotionToggle";
import { jobSteps } from "@/lib/config";

/** The print job, step by step. It runs on the same clock as the kiosk screen. */
export default function JobPanel() {
  return (
    <div className="kiosk-demo overflow-hidden rounded-panel bg-ink text-white">
      <div className="flex items-center justify-between gap-2 py-2 pl-3 pr-2 lg:pl-4">
        <h2 className="font-semibold">Print job</h2>
        <MotionToggle />
      </div>
      <ol>
        {jobSteps.map((step, i) => (
          <li key={step.label} style={{ "--i": i } as React.CSSProperties} className="relative border-t border-white/15">
            <span aria-hidden="true" className="job-fill k absolute inset-0 bg-signal" />
            <span className="job-text k relative flex items-baseline gap-2.5 px-3 py-2.5 text-[#b9bec8] lg:gap-3 lg:px-4">
              <span aria-hidden="true" className="font-dot text-lg font-black leading-none">
                {i + 1}
              </span>
              <span className="text-[15px] font-semibold leading-tight">{step.label}</span>
              <span className="ml-auto hidden text-right text-[13px] leading-tight xl:block">{step.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
