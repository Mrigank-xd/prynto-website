const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

type Props = { className?: string };

export const PrinterIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <path d="M7 14h10v7H7z" />
  </svg>
);

export const ArrowIcon = ({ className = "h-4 w-4" }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const MenuIcon = ({ open }: { open: boolean }) => (
  <svg {...stroke} className="h-6 w-6">
    <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
  </svg>
);

export const PlusIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
