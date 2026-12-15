import { PrinterIcon } from "@/components/Icons";
import { features } from "@/lib/motion";

// Runs before the page paints, so returning visitors never see a flash.
// Phones skip the intro: on slow connections it would only delay the content.
const script = `try{if(!sessionStorage.getItem("intro")&&matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches){sessionStorage.setItem("intro","1");document.documentElement.dataset.intro=""}}catch{}`;

/** The logo prints a strip of paper, then fades. Plays once per session. */
export default function Intro() {
  if (!features.intro) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div aria-hidden="true" className="intro">
        <div className="relative">
          <span className="relative z-10 grid h-20 w-20 place-items-center rounded-[10px] bg-ink text-signal">
            <PrinterIcon className="h-11 w-11" />
          </span>
          <span className="intro-slot">
            <span className="intro-paper">
              <i />
              <i />
              <i />
            </span>
          </span>
        </div>
      </div>
    </>
  );
}
