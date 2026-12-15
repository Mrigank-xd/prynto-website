import Link from "next/link";
import { PrinterIcon } from "@/components/Icons";
import { site } from "@/lib/config";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-btn">
      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-navy text-yellow">
        <PrinterIcon className="h-5 w-5" />
      </span>
      <span className="font-heading text-xl font-bold tracking-tight">{site.name}</span>
    </Link>
  );
}
