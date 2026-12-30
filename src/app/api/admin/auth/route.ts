import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ authenticated: false, configured: false });
  }
  const supabase = await createServerSupabase();
  if (!supabase) {
    return NextResponse.json({ authenticated: false, configured: false });
  }
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      return NextResponse.json({ authenticated: false, configured: true });
    }
    return NextResponse.json({
      authenticated: true,
      configured: true,
      user: { id: data.user.id, email: data.user.email },
    });
  } catch {
    return NextResponse.json({ authenticated: false, configured: true });
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 400 });
  }
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase client unavailable." }, { status: 500 });
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      return NextResponse.json(
        { error: error?.message ?? "Invalid credentials." },
        { status: 401 },
      );
    }
    return NextResponse.json({
      ok: true,
      user: { id: data.user.id, email: data.user.email },
    });
  } catch {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}

export async function DELETE() {
  const supabase = await createServerSupabase();
  if (supabase) {
    await supabase.auth.signOut();
  }
  return NextResponse.json({ ok: true });
}
