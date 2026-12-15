import { site } from "@/lib/config";

// Shared parts for the four step animations. Each scene is drawn in a fixed
// 240×288 box. Without .is-playing it shows a still picture of the step.

type Props = { children?: React.ReactNode; className?: string };

export const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Phone({ children, className = "" }: Props) {
  return (
    <div className={`absolute left-1/2 top-7 -ml-[78px] h-[290px] w-[156px] overflow-hidden rounded-[22px] border-[5px] border-[#5A606E] bg-white p-3 ${className}`}>
      {children}
    </div>
  );
}

export function MiniKiosk({ children, className = "" }: Props) {
  return (
    <div className={`absolute left-1/2 top-6 -ml-[70px] h-[290px] w-[140px] overflow-hidden rounded-[12px] border border-[#5A606E] bg-[#E2E5E9] ${className}`}>
      <p className="bg-ink py-1 text-center font-dot text-[17px] font-black leading-none text-signal">{site.name}</p>
      {children}
    </div>
  );
}

// 11×11 pattern that looks like a QR code but does not scan.
const dots = [
  "00000100000", "00000010000", "00000100000", "00000110000", "01011010110", "10100101001",
  "01101011010", "00001010100", "00000101011", "00001100110", "00000011001",
];
const corners = [[0, 0], [7, 0], [0, 7]];

export function QrCode({ className }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 13 13" className={className} shapeRendering="crispEdges" fill="#0E1016">
      <rect x="-1" y="-1" width="13" height="13" fill="#fff" />
      {dots.flatMap((row, y) =>
        [...row].map((dot, x) => dot === "1" && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />),
      )}
      {corners.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path fillRule="evenodd" d={`M${x} ${y}h4v4h-4zM${x + 0.8} ${y + 0.8}v2.4h2.4v-2.4z`} />
          <rect x={x + 1.4} y={y + 1.4} width="1.2" height="1.2" />
        </g>
      ))}
    </svg>
  );
}
