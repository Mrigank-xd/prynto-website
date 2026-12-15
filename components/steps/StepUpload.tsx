import { CheckIcon } from "@/components/Icons";
import { delay, Phone } from "@/components/steps/Scene";

const tags = [
  { name: "PDF", place: "left-0 top-14" },
  { name: "DOCX", place: "right-0 top-24" },
  { name: "JPG", place: "left-0 top-44" },
  { name: "PNG", place: "right-0 top-52" },
];

export default function StepUpload() {
  return (
    <>
      {tags.map((tag, i) => (
        <span key={tag.name} style={delay(i)} className={`upload-tag absolute rounded-[6px] bg-[#3A3F4B] px-1.5 py-1 text-[9px] text-white ${tag.place}`}>
          {tag.name}
        </span>
      ))}
      <Phone>
        <p className="font-heading text-[13px] font-semibold leading-tight">What are we printing today?</p>
        <div className="upload-file mt-4 rounded-[10px] border border-line p-2">
          <p className="text-[10px]">Assignment.pdf</p>
          <p className="flex items-center justify-between text-[9px] text-muted">
            12 pages <span className="upload-percent" />
          </p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="upload-bar h-full origin-left bg-accent" />
          </div>
        </div>
        <span className="upload-check mx-auto mt-5 grid h-10 w-10 place-items-center rounded-full bg-[#15803d] text-white">
          <CheckIcon className="h-5 w-5" />
        </span>
        <div className="upload-sheet absolute inset-x-0 bottom-0 space-y-1.5 rounded-t-[14px] bg-steel p-2.5 pb-9">
          {["Files", "Camera", "WhatsApp"].map((source, i) => (
            <div key={source} className={`rounded-[8px] bg-white px-2.5 py-2.5 ${i === 0 ? "upload-tap" : ""}`}>
              {source}
            </div>
          ))}
        </div>
        <span className="upload-pointer absolute left-[84px] top-[150px] h-5 w-5 rounded-full border-2 border-white bg-accent/70" />
      </Phone>
    </>
  );
}
