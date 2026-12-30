import { NextResponse } from "next/server";
import { createAdminSupabase, createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  coursesData,
  galleryData,
  jobNotificationsData,
  marqueeUpdatesData,
  testimonialsData,
} from "@/data/site";

export async function POST() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 400 });
  }
  const supabase = await createServerSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase client unavailable." }, { status: 500 });
  }
  const { data: userData, error: authErr } = await supabase.auth.getUser();
  if (authErr || !userData.user) {
    return NextResponse.json({ error: "Unauthorized. Please sign in as admin." }, { status: 401 });
  }

  const admin = createAdminSupabase() ?? supabase;

  try {
    await admin.from("courses").upsert(
      coursesData.map((c, idx) => ({
        slug: c.slug,
        title: c.title,
        division: c.division,
        category: c.category,
        duration: c.duration,
        mode: c.mode,
        fee_display: c.fee_display,
        summary: c.summary,
        highlights: c.highlights,
        is_featured: c.is_featured,
        is_published: true,
        sort_order: idx + 1,
      })),
      { onConflict: "slug" },
    );

    await admin.from("job_notifications").insert(
      jobNotificationsData.map((j) => ({
        title: j.title,
        employer_or_division: j.employer_or_division,
        location: j.location,
        employment_type: j.employment_type,
        category: j.category,
        summary: j.summary,
        requirements: j.requirements,
        is_featured: j.is_featured,
        is_active: true,
      })),
    );

    await admin.from("notifications").insert(
      marqueeUpdatesData.map((n, idx) => ({
        title: n.title,
        message: n.message,
        badge: n.badge,
        link_url: n.link_url,
        is_active: true,
        sort_order: idx + 1,
      })),
    );

    await admin.from("testimonials").insert(
      testimonialsData.map((t, idx) => ({
        author_name: t.author_name,
        role_or_batch: t.role_or_batch,
        quote: t.quote,
        division: t.division,
        is_published: true,
        sort_order: idx + 1,
      })),
    );

    await admin.from("gallery_items").insert(
      galleryData.map((g, idx) => ({
        title: g.title,
        category: g.category,
        image_url: g.image_url,
        caption: g.caption,
        is_published: true,
        sort_order: idx + 1,
      })),
    );

    return NextResponse.json({ ok: true, message: "Royal Garud data seeded successfully." });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to seed database." },
      { status: 500 },
    );
  }
}
