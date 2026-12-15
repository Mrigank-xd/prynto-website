import { CheckIcon, FileIcon, PrinterIcon, TrashIcon } from "@/components/Icons";
import { QrCode } from "@/components/steps/Scene";
import { demoCode, jobSteps } from "@/lib/config";

// Sits on top of the kiosk photo and plays the whole print job on its screen,
// while a page slides out of the tray. Positions are percentages of the photo.
// --i is the step number (it sets when a part plays), --d a small extra delay.
const step = (i: number) => ({ "--i": i }) as React.CSSProperties;
const wait = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

const Bar = ({ name }: { name: string }) => (
  <span className="kiosk-bar">
    <span className={`k ${name}`} />
  </span>
);

// One picture per step, in the same order as jobSteps in lib/config.ts.
const pictures = [
  {
    picture: (
      <span className="relative block w-[46cqw]">
        <QrCode className="w-full rounded-[3cqw]" />
        <span className="k k-scan absolute inset-0 border-t-[2.5cqw] border-signal" />
      </span>
    ),
  },
  {
    picture: (
      <>
        <FileIcon className="k k-upload h-[34cqw] w-[34cqw]" />
        <Bar name="k-upload-bar" />
      </>
    ),
  },
  {
    picture: [0, 1, 2].map((row) => (
      <span key={row} className="flex w-[68cqw] items-center justify-between">
        <span className="h-[4cqw] rounded-full bg-white/60" style={{ width: `${[26, 18, 30][row]}cqw` }} />
        <span className="flex w-[24cqw] rounded-full bg-white/25 p-[1.5cqw]">
          <span className="k k-toggle h-[9cqw] w-1/2 rounded-full bg-signal" style={wait(row * 0.35)} />
        </span>
      </span>
    )),
  },
  {
    picture: (
      <span className="relative grid h-[46cqw] w-[46cqw] place-items-center">
        <span className="k k-pay grid h-full w-full place-items-center rounded-full border-[3cqw] border-signal text-[26cqw]">₹</span>
        <span className="k k-done absolute inset-0 grid place-items-center rounded-full bg-signal text-ink">
          <CheckIcon className="h-[26cqw] w-[26cqw]" />
        </span>
      </span>
    ),
  },
  {
    picture: (
      <span className="flex gap-[3cqw]">
        {[...demoCode].map((digit, i) => (
          <span key={i} className="kiosk-box">
            <span className="k k-digit" style={wait(i * 0.28)}>
              {digit}
            </span>
          </span>
        ))}
      </span>
    ),
  },
  {
    picture: (
      <>
        <PrinterIcon className="h-[34cqw] w-[34cqw]" />
        <Bar name="k-print-bar" />
      </>
    ),
  },
  {
    picture: (
      <span className="relative grid h-[50cqw] w-[46cqw] place-items-end justify-items-center">
        <FileIcon className="k k-delete absolute top-0 h-[26cqw] w-[26cqw] text-signal" />
        <TrashIcon className="h-[32cqw] w-[32cqw]" />
        <span className="k k-done absolute bottom-0 right-0 grid h-[17cqw] w-[17cqw] place-items-center rounded-full bg-signal text-ink">
          <CheckIcon className="h-[11cqw] w-[11cqw]" />
        </span>
      </span>
    ),
  },
];

export default function KioskScreen() {
  return (
    <div aria-hidden="true" className="kiosk-demo">
      <div className="kiosk-screen">
        {jobSteps.map(({ label }, i) => (
          <div key={label} className="kiosk-face k k-step" style={step(i)}>
            <span className="kiosk-picture">{pictures[i].picture}</span>
            <span>{label}</span>
          </div>
        ))}
        <span className="kiosk-steps">
          <span />
        </span>
        <div className="kiosk-glow loop" />
      </div>
      <div className="kiosk-slot" style={step(5)}>
        <div className="kiosk-paper k">
          <span className="w-2/3" />
          <span />
          <span />
          <span className="w-1/2" />
        </div>
      </div>
    </div>
  );
}
