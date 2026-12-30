import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { wrap, muted, heading } from "@/lib/styles";
import { PageHero } from "@/components/Section";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default function AdminPage() {
  const configured = isSupabaseConfigured();

  return (
    <>
      <PageHero
        label="Admin Dashboard"
        title="Content & Operations Control."
        intro="Manage courses, job notifications, live marquee announcements, testimonials, gallery media, subscribers and incoming enquiries."
      />
      <section className={`${wrap} py-16 sm:py-20`}>
        <div
          className={`mb-10 rounded-[4px] border p-6 ${configured ? "border-emerald-300 bg-emerald-50" : "border-gold/60 bg-ivory"}`}
        >
          <p className="text-xs font-bold tracking-[0.16em] text-[#795b24] uppercase">
            Supabase Connection Status
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold">
            {configured
              ? "Supabase Environment Configured"
              : "Awaiting Active Supabase Environment Variables"}
          </h2>
          <p className={`mt-2 max-w-3xl text-sm leading-relaxed ${muted}`}>
            {configured
              ? "Credentials are wired in .env.local. Ensure your Supabase project is active and schema.sql has been executed in the SQL Editor."
              : "Wire NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env.local and run supabase/schema.sql in your Supabase SQL Editor."}
          </p>
        </div>

        <h2 className={`${heading} mb-6`}>CMS & Operations</h2>
        <AdminDashboardClient configured={configured} />
      </section>
    </>
  );
}
