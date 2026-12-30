"use client";

import { useEffect, useState, type FormEvent } from "react";
import { gold, muted } from "@/lib/styles";

type TableName =
  | "courses"
  | "job_notifications"
  | "notifications"
  | "enquiries"
  | "subscribers"
  | "testimonials"
  | "gallery_items";

const TABS: { id: TableName; label: string }[] = [
  { id: "enquiries", label: "Enquiries" },
  { id: "courses", label: "Courses" },
  { id: "job_notifications", label: "Job Notifications" },
  { id: "notifications", label: "Marquee Updates" },
  { id: "subscribers", label: "Subscribers" },
  { id: "testimonials", label: "Testimonials" },
  { id: "gallery_items", label: "Gallery" },
];

export function AdminDashboardClient({ configured }: { configured: boolean }) {
  const [authState, setAuthState] = useState<{
    loading: boolean;
    authenticated: boolean;
    email?: string;
  }>({ loading: true, authenticated: false });
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<TableName>("enquiries");
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [actionMsg, setActionMsg] = useState("");

  async function checkAuth() {
    setAuthState((s) => ({ ...s, loading: true }));
    try {
      const res = await fetch("/api/admin/auth");
      const data = await res.json();
      setAuthState({
        loading: false,
        authenticated: Boolean(data.authenticated),
        email: data.user?.email,
      });
    } catch {
      setAuthState({ loading: false, authenticated: false });
    }
  }

  async function loadTable(table: TableName) {
    setLoadingRows(true);
    setActionMsg("");
    try {
      const res = await fetch(`/api/admin/resource?table=${table}`);
      const data = await res.json();
      if (!res.ok) {
        setActionMsg(data.error ?? "Failed to load records.");
        setRows([]);
      } else {
        setRows(data.rows ?? []);
      }
    } catch {
      setActionMsg("Network error loading records.");
    } finally {
      setLoadingRows(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (authState.authenticated) {
      loadTable(activeTab);
    }
  }, [authState.authenticated, activeTab]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error ?? "Sign in failed.");
      return;
    }
    setAuthState({ loading: false, authenticated: true, email: data.user?.email });
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthState({ loading: false, authenticated: false });
    setRows([]);
  }

  async function handleSeed() {
    setActionMsg("Seeding Royal Garud content...");
    const res = await fetch("/api/admin/seed", { method: "POST" });
    const data = await res.json();
    setActionMsg(data.message ?? data.error ?? "Done");
    if (res.ok) loadTable(activeTab);
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/resource?table=${activeTab}&id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setRows((prev) => prev.filter((r) => r.id !== id));
    }
  }

  if (authState.loading) {
    return <p className={`text-sm ${muted}`}>Checking admin session...</p>;
  }

  if (!authState.authenticated) {
    return (
      <div className="max-w-md rounded-[4px] border border-[#deded8] bg-white p-7">
        <p className="text-xs font-bold tracking-[0.16em] text-[#795b24] uppercase">
          Supabase Auth
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold">Admin Sign In</h2>
        <p className={`mt-2 text-sm ${muted}`}>
          {configured
            ? "Sign in with an authorised Supabase Auth admin user to manage courses, job notifications and enquiries."
            : "Configure active Supabase credentials in .env.local to sign in."}
        </p>
        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <label className="block text-sm font-bold">
            Admin Email
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="mt-1.5 block w-full rounded-[3px] border border-[#aab1bc] px-3 py-2.5 text-sm font-normal"
            />
          </label>
          <label className="block text-sm font-bold">
            Password
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="mt-1.5 block w-full rounded-[3px] border border-[#aab1bc] px-3 py-2.5 text-sm font-normal"
            />
          </label>
          {authError && <p className="text-sm font-medium text-red-700">{authError}</p>}
          <button
            type="submit"
            className="min-h-11 w-full cursor-pointer rounded-[3px] border border-gold bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-[#ebce91]"
          >
            Sign In to Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-[#deded8] bg-white p-5">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#795b24] uppercase">
            Signed in as
          </p>
          <p className="font-display text-lg font-bold">{authState.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSeed}
            className="min-h-10 cursor-pointer rounded-[3px] border border-gold bg-gold px-4 py-2 text-xs font-bold tracking-wider text-navy uppercase hover:bg-[#ebce91]"
          >
            Seed Default Royal Garud Content
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="min-h-10 cursor-pointer rounded-[3px] border border-navy px-4 py-2 text-xs font-bold tracking-wider text-navy uppercase hover:bg-ivory"
          >
            Sign Out
          </button>
        </div>
      </div>

      {actionMsg && (
        <p className="rounded-[3px] border border-gold/50 bg-ivory px-4 py-2.5 text-sm font-medium text-navy">
          <span className={gold}>●</span> {actionMsg}
        </p>
      )}

      <div className="flex flex-wrap gap-2 border-b border-[#deded8] pb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer rounded-[3px] px-4 py-2 text-sm font-bold transition-colors ${
              activeTab === tab.id
                ? "bg-navy text-white"
                : "border border-[#deded8] bg-white text-navy hover:bg-ivory"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loadingRows ? (
        <p className={`text-sm ${muted}`}>Loading {activeTab}...</p>
      ) : rows.length === 0 ? (
        <div className="rounded-[4px] border border-[#deded8] bg-white p-8 text-center">
          <p className={`text-sm ${muted}`}>
            No records found in <strong>{activeTab}</strong>. Click &ldquo;Seed Default Royal
            Garud Content&rdquo; above to populate initial records.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[4px] border border-[#deded8] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#deded8] bg-ivory text-xs uppercase">
              <tr>
                <th className="px-4 py-3 font-bold">Title / Name</th>
                <th className="px-4 py-3 font-bold">Category / Detail</th>
                <th className="px-4 py-3 font-bold">Created</th>
                <th className="px-4 py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ecece6]">
              {rows.map((row) => {
                const id = String(row.id ?? "");
                const primary = String(
                  row.title ?? row.full_name ?? row.author_name ?? row.email ?? id,
                );
                const secondary = String(
                  row.category ?? row.interest ?? row.badge ?? row.division ?? row.email ?? "",
                );
                const created = row.created_at
                  ? new Date(String(row.created_at)).toLocaleDateString()
                  : "—";
                return (
                  <tr key={id} className="hover:bg-ivory/50">
                    <td className="px-4 py-3 font-semibold text-navy">{primary}</td>
                    <td className={`px-4 py-3 ${muted}`}>{secondary}</td>
                    <td className={`px-4 py-3 ${muted}`}>{created}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(id)}
                        className="cursor-pointer text-xs font-bold text-red-700 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
