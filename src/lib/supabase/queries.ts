import {
  coursesData,
  jobNotificationsData,
  marqueeUpdatesData,
  testimonialsData,
  galleryData,
  type CourseItem,
  type JobNotificationItem,
  type MarqueeNotification,
  type TestimonialItem,
  type GalleryItem,
} from "@/data/site";
import { createServerSupabase } from "./server";

export async function getPublishedCourses(): Promise<CourseItem[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return coursesData;
  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return coursesData;
    return data as CourseItem[];
  } catch {
    return coursesData;
  }
}

export async function getActiveJobNotifications(): Promise<JobNotificationItem[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return jobNotificationsData;
  try {
    const { data, error } = await supabase
      .from("job_notifications")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return jobNotificationsData;
    return data as JobNotificationItem[];
  } catch {
    return jobNotificationsData;
  }
}

export async function getActiveNotifications(): Promise<MarqueeNotification[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return marqueeUpdatesData;
  try {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return marqueeUpdatesData;
    return data as MarqueeNotification[];
  } catch {
    return marqueeUpdatesData;
  }
}

export async function getPublishedTestimonials(): Promise<TestimonialItem[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return testimonialsData;
  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return testimonialsData;
    return data as TestimonialItem[];
  } catch {
    return testimonialsData;
  }
}

export async function getPublishedGallery(): Promise<GalleryItem[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return galleryData;
  try {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return galleryData;
    return data as GalleryItem[];
  } catch {
    return galleryData;
  }
}
