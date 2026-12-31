"use client";

import { useState } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (response.ok) {
        window.location.assign("/content-editor");
        return;
      }
      const body = await response.json().catch(() => null);
      setError(body?.error ?? "Login failed. Please try again.");
    } catch {
      setError("Login failed. Please try again.");
    }
    setSubmitting(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Protected access</p>
        <h1 className="mt-3 text-3xl font-semibold">Admin login</h1>
        <p className="mt-3 text-sm text-slate-400">Enter the admin password to manage the website content.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="mb-2 block text-slate-300">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              placeholder="Enter password"
            />
          </label>

          {error ? <p className="text-sm text-rose-400">{error}</p> : null}

          <button type="submit" disabled={submitting} className="disabled:opacity-60 w-full rounded-full bg-cyan-600 px-4 py-2 font-semibold text-white hover:bg-cyan-500">
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
