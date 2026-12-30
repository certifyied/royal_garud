import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, full_name, interest, website } = body ?? {};

    // Anti-spam honeypot
    if (website) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          ok: true,
          mode: "preview",
          message:
            "Subscription recorded in preview mode. Connect Supabase environment variables to persist subscribers.",
        },
        { status: 200 },
      );
    }

    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Database client unavailable." }, { status: 500 });
    }

    const { error } = await supabase.from("subscribers").upsert(
      {
        email: String(email).trim().toLowerCase().slice(0, 160),
        full_name: full_name ? String(full_name).trim().slice(0, 120) : null,
        interest: interest ? String(interest).trim().slice(0, 100) : "All Updates",
        is_active: true,
      },
      { onConflict: "email" },
    );

    if (error) {
      return NextResponse.json({ error: "Could not save subscription." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, mode: "supabase" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
