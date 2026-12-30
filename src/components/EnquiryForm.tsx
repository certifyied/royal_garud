"use client";

import { useState, type FormEvent } from "react";
import type { Audience } from "@/data/site";
import { button, muted } from "@/lib/styles";
import { Icon } from "./Icon";

const input =
  "mt-2 block min-h-12 w-full rounded-[3px] border border-[#aab1bc] bg-white px-3 py-2 text-base font-normal text-navy";

export function EnquiryForm({ audience }: { audience: Audience }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    phone: string;
    interest: string;
    details: string;
    organisation: string;
    mode: string;
  } | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const organisation = get("organisation");
    const details = get("details");
    const fullMessage = organisation ? `Organisation: ${organisation}\n\n${details}` : details;

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audience_type: audience.id,
          full_name: get("name"),
          email: get("email"),
          phone: get("phone"),
          interest: get("interest"),
          message: fullMessage,
          company_website: get("company_website"),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.error ?? "Unable to submit enquiry.");
        return;
      }
      setStatus("success");
      setSubmitted({
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        interest: get("interest"),
        details,
        organisation,
        mode: json.mode ?? "supabase",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <div className="rounded-[4px] border border-[#deded8] bg-white p-5 sm:p-9">
      <h2 className="font-display text-3xl font-bold tracking-tight">{audience.title}</h2>
      <p className={`mt-2 text-base ${muted}`}>{audience.help}</p>

      {!submitted ? (
        <form className="mt-6 grid gap-5 sm:grid-cols-2" onSubmit={submit}>
          {/* Anti-spam honeypot */}
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <label className="text-sm font-bold">
            Full name *
            <input className={input} name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label className="text-sm font-bold">
            Email address *
            <input
              className={input}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
            />
          </label>
          <label className="text-sm font-bold">
            Phone number
            <input className={input} name="phone" type="tel" autoComplete="tel" maxLength={40} />
          </label>
          {(audience.id === "employer" || audience.id === "institution") && (
            <label className="text-sm font-bold">
              Organisation *
              <input
                className={input}
                name="organisation"
                autoComplete="organization"
                required
                maxLength={150}
              />
            </label>
          )}
          <label className="text-sm font-bold">
            {audience.field} *
            <select className={input} name="interest" defaultValue="" required>
              <option value="" disabled>
                Select an option
              </option>
              {audience.choices.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-bold sm:col-span-2">
            Enquiry details *
            <textarea
              className={`${input} min-h-28 resize-y`}
              name="details"
              required
              maxLength={2000}
            />
          </label>
          {feedback && <p className="text-sm font-medium text-red-700 sm:col-span-2">{feedback}</p>}
          <button
            type="submit"
            disabled={status === "submitting"}
            className={`${button} w-fit cursor-pointer border-gold bg-gold text-navy hover:bg-[#e0bd76] disabled:opacity-60`}
          >
            {status === "submitting" ? "Submitting..." : "Submit Enquiry"}{" "}
            <Icon name="arrow" size={17} />
          </button>
        </form>
      ) : (
        <div className="mt-6 rounded-[4px] border border-gold/50 bg-ivory p-6">
          <h3 className="font-display text-xl font-bold text-navy">
            Thank you, {submitted.name}. Your enquiry has been recorded.
          </h3>
          <p className={`mt-2 text-sm ${muted}`}>
            {submitted.mode === "preview"
              ? "Preview mode active: connect Supabase environment variables in .env.local to persist enquiries to the database."
              : "Our team at Royal Garud Aviation Ventures Pvt. Ltd. will review your details and respond shortly."}
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            <div>
              <dt className="inline font-bold">Email: </dt>
              <dd className="inline">{submitted.email}</dd>
            </div>
            <div>
              <dt className="inline font-bold">{audience.field}: </dt>
              <dd className="inline">{submitted.interest}</dd>
            </div>
          </dl>
          <button
            type="button"
            className={`${button} mt-5 cursor-pointer border-navy hover:bg-white`}
            onClick={() => {
              setSubmitted(null);
              setStatus("idle");
            }}
          >
            Submit another enquiry
          </button>
        </div>
      )}
    </div>
  );
}
