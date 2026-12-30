import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      audience_type,
      full_name,
      email,
      phone,
      interest,
      message,
      company_website, // Honeypot anti-spam field
    } = body ?? {};

    // Anti-spam honeypot check
    if (company_website) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    if (!full_name?.trim() || !email?.trim() || !interest?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          ok: true,
          mode: "preview",
          message:
            "Enquiry captured in preview mode. Connect Supabase environment variables to persist submissions.",
        },
        { status: 200 },
      );
    }

    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Database client unavailable." }, { status: 500 });
    }

    const { error } = await supabase.from("enquiries").insert({
      audience_type: String(audience_type ?? "student").slice(0, 50),
      full_name: String(full_name).trim().slice(0, 120),
      email: String(email).trim().slice(0, 160),
      phone: phone ? String(phone).trim().slice(0, 40) : null,
      interest: String(interest).trim().slice(0, 160),
      message: String(message).trim().slice(0, 2000),
      status: "new",
    });

    if (error) {
      return NextResponse.json({ error: "Could not save enquiry." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, mode: "supabase" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
