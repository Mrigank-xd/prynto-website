// Decorative mini screens for the "How it works" cards.

function Screen({ children, kiosk = false }: { children: React.ReactNode; kiosk?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="on-dark flex h-64 items-end justify-center overflow-hidden rounded-card bg-navy px-6 pt-7 text-[11px] font-medium text-navy"
    >
      <div
        className={`flex h-full w-full flex-col gap-2 border-x-[5px] border-t-[5px] border-[#33435c] bg-white p-3 ${
          kiosk ? "max-w-[210px] rounded-t-[10px]" : "max-w-[160px] rounded-t-[22px]"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

// 11×11 pattern that looks like a QR code but does not scan.
const qrDots = [
  "00000100000", "00000010000", "00000100000", "00000110000", "01011010110", "10100101001",
  "01101011010", "00001010100", "00000101011", "00001100110", "00000011001",
];

export function ScanMockup() {
  return (
    <Screen>
      <p className="text-center">Point at the QR code</p>
      <div className="relative mx-auto mt-2 h-28 w-28 p-3">
        {["left-0 top-0 border-l-[3px] border-t-[3px]", "right-0 top-0 border-r-[3px] border-t-[3px]", "bottom-0 left-0 border-b-[3px] border-l-[3px]", "bottom-0 right-0 border-b-[3px] border-r-[3px]"].map(
          (corner) => (
            <span key={corner} className={`absolute h-5 w-5 border-blue ${corner}`} />
          ),
        )}
        <svg viewBox="0 0 11 11" className="h-full w-full" shapeRendering="crispEdges" fill="#0F1B2D">
          {qrDots.flatMap((row, y) =>
            [...row].map((dot, x) => (dot === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
          )}
          {[[0, 0], [7, 0], [0, 7]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <path fillRule="evenodd" d={`M${x} ${y}h4v4h-4zM${x + 0.8} ${y + 0.8}v2.4h2.4v-2.4z`} />
              <rect x={x + 1.4} y={y + 1.4} width="1.2" height="1.2" />
            </g>
          ))}
        </svg>
      </div>
      <p className="mx-auto mt-1 rounded-full bg-yellow px-3 py-1.5">Open Prynto</p>
    </Screen>
  );
}

export function UploadMockup() {
  return (
    <Screen>
      <p>Upload your file</p>
      <div className="rounded-[10px] border border-dashed border-blue bg-[#eef3ff] px-2 py-3 text-center text-blue">
        PDF, Word or photo
      </div>
      {["Files", "Camera", "WhatsApp"].map((source) => (
        <div key={source} className="flex items-center justify-between rounded-[8px] border border-line px-2.5 py-2">
          {source}
          <span className="text-blue">+</span>
        </div>
      ))}
    </Screen>
  );
}

export function PayMockup() {
  return (
    <Screen>
      <div className="flex items-center justify-between">
        Copies
        <span className="flex items-center gap-2 rounded-[8px] border border-line px-2 py-1">
          <span>−</span>2<span>+</span>
        </span>
      </div>
      <div className="grid grid-cols-2 rounded-[8px] bg-hero p-1 text-center">
        <span className="rounded-[6px] bg-white py-1.5 shadow-sm">B&amp;W</span>
        <span className="py-1.5">Colour</span>
      </div>
      <div className="flex items-center justify-between py-1">
        Pages<span>All</span>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2">
        Payment<span>UPI</span>
      </div>
      <p className="mt-1 rounded-[10px] bg-blue py-2.5 text-center text-white">Pay now</p>
    </Screen>
  );
}

export function CodeMockup() {
  return (
    <Screen kiosk>
      <p className="text-center">Enter pickup code</p>
      <div className="flex justify-center gap-1.5">
        {["4", "8", "2", ""].map((digit, i) => (
          <span
            key={i}
            className={`grid h-9 w-8 place-items-center rounded-[8px] border font-heading text-lg font-bold ${
              digit ? "border-line bg-page" : "border-2 border-blue"
            }`}
          >
            {digit}
          </span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-3 gap-1.5 text-center text-sm">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((key) => (
          <span key={key} className={`rounded-[8px] py-1.5 ${key === 7 ? "bg-yellow" : "bg-hero"}`}>
            {key}
          </span>
        ))}
      </div>
    </Screen>
  );
}
