"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Audience } from "@/data/site";
import { button, muted } from "@/lib/styles";
import { Icon } from "./Icon";

const input =
  "mt-2 block min-h-12 w-full rounded-[3px] border border-[#aab1bc] bg-white px-3 py-2 text-base font-normal text-navy";
export function EnquiryForm({ audience }: { audience: Audience }) {
  const [preview, setPreview] = useState<{
    name: string;
    email: string;
    interest: string;
    details: string;
    organisation: string;
  } | null>(null);
  const review = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (preview) review.current?.focus();
  }, [preview]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    setPreview({
      name: get("name"),
      email: get("email"),
      interest: get("interest"),
      details: get("details"),
      organisation: get("organisation"),
    });
  }
  return (
    <div className="rounded-[4px] border border-[#deded8] bg-white p-5 sm:p-9">
      <h2 className="font-display text-3xl font-bold tracking-tight">{audience.title}</h2>
      <p className={`mt-2 text-base ${muted}`}>{audience.help}</p>
      <p
        id="preview-note"
        className="mt-4 border-l-2 border-gold bg-ivory px-4 py-3 text-sm text-navy"
      >
        Preview only. Your enquiry won’t be sent or saved.
      </p>
      <form
        className={`mt-6 grid gap-5 sm:grid-cols-2 ${preview ? "hidden" : ""}`}
        onSubmit={submit}
        aria-describedby="preview-note"
      >
        <label className="text-sm font-bold">
          Full name{" "}
          <input className={input} name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label className="text-sm font-bold">
          Email address{" "}
          <input
            className={input}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={180}
          />
        </label>
        {(audience.id === "employer" || audience.id === "institution") && (
          <label className="text-sm font-bold">
            Organisation{" "}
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
          {audience.field}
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
          Enquiry details
          <textarea
            className={`${input} min-h-28 resize-y`}
            name="details"
            required
            maxLength={2000}
          />
        </label>
        <button
          type="submit"
          className={`${button} w-fit cursor-pointer border-gold bg-gold text-navy hover:bg-[#e0bd76]`}
        >
          Preview Enquiry <Icon name="arrow" size={17} />
        </button>
      </form>
      {preview && (
        <div className="mt-6">
          <h3 tabIndex={-1} ref={review} className="font-display text-xl font-bold">
            Review your enquiry
          </h3>
          <dl className="mt-3 space-y-3 break-words">
            {[
              ["Name", preview.name],
              ["Email", preview.email],
              ...(preview.organisation ? [["Organisation", preview.organisation]] : []),
              [audience.field, preview.interest],
              ["Details", preview.details],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-bold">{label}</dt>
                <dd className="whitespace-pre-wrap">{value}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className={`${button} mt-6 cursor-pointer border-navy hover:bg-ivory`}
            onClick={() => {
              setPreview(null);
              requestAnimationFrame(() =>
                document.querySelector<HTMLInputElement>('input[name="name"]')?.focus(),
              );
            }}
          >
            Edit enquiry
          </button>
        </div>
      )}
    </div>
  );
}
