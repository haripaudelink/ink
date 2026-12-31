"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { siteContent } from "@/lib/content";

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "", website: "" };
type Field = keyof typeof emptyForm;
type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

export function useContactForm() {
  const [values, setValues] = useState(emptyForm);
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((current) => ({ ...current, [name]: e.target.value })),
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.state === "sending") return;
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setStatus({ state: "error", message: body?.error ?? "Your message could not be sent." });
        return;
      }
      setValues(emptyForm);
      setStatus({ state: "sent" });
    } catch {
      setStatus({ state: "error", message: "Your message could not be sent." });
    }
  };

  return { field, status, handleSubmit };
}

export type ContactForm = ReturnType<typeof useContactForm>;

/** Submit button, spam trap and result message shared by both contact forms. */
export function ContactFormSubmit({ form }: { form: ContactForm }) {
  const { status, field } = form;
  const { email, phones } = siteContent.contact;
  return (
    <>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this empty</label>
        <input type="text" tabIndex={-1} autoComplete="off" {...field("website")} />
      </div>
      <button
        type="submit"
        disabled={status.state === "sending"}
        className="w-full py-3 bg-gradient-to-r from-sky-700 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-60"
      >
        {status.state === "sending" ? "Sending…" : "Send Message"}
      </button>
      <div role="status">
        {status.state === "sent" && (
          <p className="p-4 bg-green-100 text-green-800 rounded-lg">Thank you! Your message has been sent.</p>
        )}
        {status.state === "error" && (
          <p className="p-4 bg-red-100 text-red-800 rounded-lg">
            {status.message} You can also reach us at{" "}
            <a href={`mailto:${email}`} className="font-semibold underline">{email}</a> or{" "}
            <a href={`tel:${phones[0].replace(/[^+\d]/g, "")}`} className="font-semibold underline">{phones[0]}</a>.
          </p>
        )}
      </div>
    </>
  );
}
