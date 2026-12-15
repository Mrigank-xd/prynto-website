"use client";

import { useEffect, useRef, useState } from "react";
import { audiences } from "@/lib/audiences";

type Errors = Partial<Record<"name" | "audience" | "contact", string[]>>;
type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "mt-2 block h-12 w-full rounded-btn border border-[#75839a] bg-white px-4 text-base text-navy aria-[invalid=true]:border-2 aria-[invalid=true]:border-[#b42318]";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);

  // Move focus to the outcome so keyboard and screen reader users notice it.
  useEffect(() => {
    if (status === "success") success.current?.focus();
    if (status === "error") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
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

  if (status === "success") {
    return (
      <div ref={success} tabIndex={-1} role="status" className="self-center rounded-card bg-white p-8">
        <p className="font-heading text-2xl font-bold">Enquiry sent</p>
        <p className="mt-2 text-muted">Thanks for writing to us. We&apos;ll get back to you.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">
          Send another
        </button>
      </div>
    );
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
    <form ref={form} onSubmit={onSubmit} noValidate className="space-y-5">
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
        className="btn w-full bg-navy text-white hover:bg-navy-card aria-disabled:cursor-wait sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Send enquiry"}
      </button>
      <p role="alert" className="font-medium text-[#b42318] empty:hidden">
        {message}
      </p>
    </form>
  );
}
