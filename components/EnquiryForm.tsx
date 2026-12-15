"use client";

import * as m from "framer-motion/m";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { audiences } from "@/lib/audiences";
import { duration } from "@/lib/motion";

type Errors = Partial<Record<"name" | "audience" | "contact", string[]>>;
type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "field-glow mt-2 block h-12 w-full rounded-btn border border-[#767C88] bg-white px-4 text-base text-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-[#b42318]";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (status !== "error") return;
    form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (reduced) return;
    const shake = [0, -6, 6, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` }));
    form.current?.animate(shake, { duration: 400, easing: "ease-in-out" });
  }, [status, reduced]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const element = event.currentTarget;
    const data = Object.fromEntries(new FormData(element));
    setStatus("loading");
    setErrors({});
    setMessage("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (response.ok) {
        element.reset();
        setStatus("success");
        return;
      }
      setErrors(result.errors ?? {});
      setMessage(result.message ?? "Something went wrong. Please try again.");
    } catch {
      setMessage("We couldn't send your enquiry. Check your connection and try again.");
    }
    setStatus("error");
  }

  const invalid = (name: keyof Errors) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const errorText = (name: keyof Errors) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-[#b42318]">
        {errors[name][0]}
      </p>
    );

  return (
    <form ref={form} onSubmit={onSubmit} onInput={() => status === "success" && setStatus("idle")} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="font-medium">
          Name
        </label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} className={fieldClass} {...invalid("name")} />
        {errorText("name")}
      </div>
      <div>
        <label htmlFor="audience" className="font-medium">
          I am a
        </label>
        <select id="audience" name="audience" required defaultValue="" className={fieldClass} {...invalid("audience")}>
          <option value="" disabled>
            Choose one
          </option>
          {audiences.map((audience) => (
            <option key={audience}>{audience}</option>
          ))}
        </select>
        {errorText("audience")}
      </div>
      <div>
        <label htmlFor="contact-detail" className="font-medium">
          Phone or email
        </label>
        <input id="contact-detail" name="contact" required maxLength={200} className={fieldClass} {...invalid("contact")} />
        {errorText("contact")}
      </div>
      <button
        type="submit"
        aria-disabled={status === "loading"}
        className={`btn-ink w-full min-w-40 text-white aria-disabled:cursor-wait sm:w-auto ${
          status === "success" ? "!bg-[#15803d]" : ""
        }`}
      >
        {status === "loading" && (
          <>
            <span aria-hidden="true" className="spinner is-spinning h-4 w-4 rounded-full border-2 border-white/40 border-t-white" />
            Sending…
          </>
        )}
        {status === "success" && (
          <>
            Sent
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
              <m.path d="m5 12.5 4.5 4.5L19 7.5" initial={{ pathLength: reduced ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: duration.base }} />
            </svg>
          </>
        )}
        {(status === "idle" || status === "error") && "Send enquiry"}
      </button>
      <p role="status" className="font-medium empty:hidden">
        {status === "success" && "Thanks for writing to us. We'll get back to you."}
      </p>
      <p role="alert" className="font-medium text-[#b42318] empty:hidden">
        {message}
      </p>
    </form>
  );
}
