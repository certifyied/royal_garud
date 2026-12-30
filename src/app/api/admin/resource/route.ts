import { NextResponse } from "next/server";
import { createAdminSupabase, createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const ALLOWED_TABLES = new Set([
  "courses",
  "job_notifications",
  "notifications",
  "enquiries",
  "subscribers",
  "testimonials",
  "gallery_items",
  "seo_settings",
]);

async function requireAdmin() {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase is not configured.", status: 400 as const };
  }
  const supabase = await createServerSupabase();
  if (!supabase) {
    return { error: "Supabase client unavailable.", status: 500 as const };
  }
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    return { error: "Unauthorized. Please sign in as admin.", status: 401 as const };
  }
  const admin = createAdminSupabase() ?? supabase;
  return { admin, user: data.user };
}

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table") ?? "";
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid table." }, { status: 400 });
  }

  const { data, error } = await auth.admin
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ rows: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const body = await request.json();
  const { table, record } = body ?? {};
  if (!ALLOWED_TABLES.has(table) || !record || typeof record !== "object") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const { data, error } = await auth.admin.from(table).insert(record).select().single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ row: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const body = await request.json();
  const { table, id, updates } = body ?? {};
  if (!ALLOWED_TABLES.has(table) || !id || !updates || typeof updates !== "object") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const { data, error } = await auth.admin
    .from(table)
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ row: data });
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table") ?? "";
  const id = searchParams.get("id") ?? "";
  if (!ALLOWED_TABLES.has(table) || !id) {
    return NextResponse.json({ error: "Invalid parameters." }, { status: 400 });
  }

  const { error } = await auth.admin.from(table).delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
