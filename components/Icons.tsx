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
  <svg {...stroke} className={`arrow ${className}`}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const MenuIcon = ({ open }: { open: boolean }) => (
  <svg {...stroke} className="h-6 w-6">
    <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
  </svg>
);

export const UpIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

export const PlusIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M12 4v16M4 12h16" />
  </svg>
);

export const CheckIcon = ({ className }: Props) => (
  <svg {...stroke} strokeWidth={3} className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const FileIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M6 2.5h8l4.5 4.5v14.5H6zM14 2.5V7h4.5M9 12h6M9 16h4" />
  </svg>
);

export const TrashIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" />
  </svg>
);

const reasonPaths = {
  shield: "M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6zM9 12l2.2 2.2L15.5 10",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5",
  phone: "M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18h2",
  receipt: "M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8h6M9 12h6",
};

export const ReasonIcon = ({ name, className }: Props & { name: keyof typeof reasonPaths }) => (
  <svg {...stroke} className={className}>
    <path d={reasonPaths[name]} />
  </svg>
);
