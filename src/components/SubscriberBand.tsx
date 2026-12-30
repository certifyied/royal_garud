"use client";

import { useState } from "react";
import { wrap, gold, muted } from "@/lib/styles";
import { Eyebrow } from "./Section";

export function SubscriberBand() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [interest, setInterest] = useState("All Updates");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name: fullName, interest, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Unable to subscribe right now.");
        return;
      }
      setStatus("success");
      setFeedback(
        data.mode === "preview"
          ? "Subscribed in preview mode — wire Supabase env variables to persist."
          : "You are subscribed to Royal Garud course & career notifications.",
      );
      setEmail("");
      setFullName("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <section className="border-t border-[#deded8] bg-ivory py-16">
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1fr_1.15fr]`}>
        <div>
          <Eyebrow>Notifications & Updates</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.04em]">
            Stay informed on new batches & aviation career alerts.
          </h2>
          <p className={`mt-3 max-w-xl text-base leading-relaxed ${muted}`}>
            Receive official updates from Royal Garud Aviation Academy, Placement Cell recruitment
            drives and institutional programmes.
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          className="grid gap-3 rounded-[4px] border border-[#deded8] bg-white p-6 sm:grid-cols-2"
        >
          {/* Anti-spam honeypot */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <div>
            <label htmlFor="sub-name" className="block text-xs font-bold tracking-wider uppercase">
              Full Name
            </label>
            <input
              id="sub-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-[3px] border border-[#cfd4dc] px-3 py-2.5 text-sm text-navy"
            />
          </div>
          <div>
            <label htmlFor="sub-email" className="block text-xs font-bold tracking-wider uppercase">
              Email Address *
            </label>
            <input
              id="sub-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-[3px] border border-[#cfd4dc] px-3 py-2.5 text-sm text-navy"
            />
          </div>
          <div>
            <label
              htmlFor="sub-interest"
              className="block text-xs font-bold tracking-wider uppercase"
            >
              Update Preference
            </label>
            <select
              id="sub-interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="mt-1.5 w-full rounded-[3px] border border-[#cfd4dc] bg-white px-3 py-2.5 text-sm text-navy"
            >
              <option value="All Updates">All Updates (Courses & Careers)</option>
              <option value="Aviation Academy">Aviation Academy Courses</option>
              <option value="Placement Cell">Job Notifications & Careers</option>
              <option value="Aviation Solutions">Institutional Partnerships</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="min-h-11 w-full cursor-pointer rounded-[3px] border border-gold bg-gold px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-[#ebce91] disabled:opacity-60"
            >
              {status === "submitting" ? "Subscribing..." : "Subscribe for Alerts"}
            </button>
          </div>
          {feedback && (
            <p
              className={`sm:col-span-2 text-sm font-medium ${status === "error" ? "text-red-700" : "text-navy"}`}
            >
              <span className={status === "success" ? gold : ""}>●</span> {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
