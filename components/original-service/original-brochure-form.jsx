"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Building2, Download, Globe2, Mail, Phone, User } from "lucide-react";

/* Brochure form for the pages in the Services menu, styled like the homepage
   (animated gradient border, gradient panel, gradient-focus fields). Same
   state, API call and validation as components/brochure-form.tsx (which
   other pages keep using), with the original Geecon website wording. */

const EMPTY = { name: "", phone: "", email: "", company: "", website: "" };

const FIELDS = [
  { key: "name", label: "Name:", type: "text", required: true, autoComplete: "name", icon: User },
  { key: "phone", label: "Phone:", type: "tel", required: true, autoComplete: "tel", icon: Phone },
  { key: "email", label: "Email:", type: "email", required: true, autoComplete: "email", icon: Mail },
  { key: "company", label: "Company Name:", type: "text", required: false, autoComplete: "organization", icon: Building2 },
  { key: "website", label: "Company Website:", type: "text", required: false, autoComplete: "url", icon: Globe2 },
];

export function OriginalBrochureForm() {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      setSuccess("");
      setError("");

      const response = await fetch("/api/brochure-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, productId: null }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to submit brochure request.");
      }

      setSuccess("Request submitted successfully. We will contact you shortly.");
      setForm(EMPTY);
    } catch (err) {
      console.error("Brochure request error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="relative w-full">
      {/* soft glow behind the card */}
      <span aria-hidden className="pointer-events-none absolute -inset-3 rounded-[34px] bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 opacity-[0.14] blur-2xl dark:opacity-[0.2]" />

      <div className="gx-anim-border relative rounded-[24px] p-[1.5px] shadow-[0_34px_70px_-34px_rgba(91,33,182,0.45)] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
        <div className="rounded-[22.5px] bg-white p-2 dark:bg-[#0c1233]">
          {/* gradient panel header */}
          <div className="gx-panel-grad relative overflow-hidden rounded-[18px] px-5 py-5 text-white">
            <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
            <span aria-hidden className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-cyan-300/25 blur-2xl" />

            <div className="relative flex items-center gap-3">
              <motion.span
                whileHover={{ rotate: -6, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur-md"
              >
                <Download size={18} strokeWidth={2.2} />
              </motion.span>
              <p className="min-w-0 flex-1 text-[15px] font-bold leading-6">Fill in your details below to download brochure.</p>
            </div>
          </div>

          {/* form */}
          <div className="px-3 pb-4 pt-5 sm:px-4">
            {success && (
              <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium leading-5 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                {success}
              </div>
            )}

            {error && (
              <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium leading-5 text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {FIELDS.map(({ key, label, type, required, autoComplete, icon: Icon }) => (
                <div key={key}>
                  <label htmlFor={`brochure-${key}`} className="mb-1.5 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
                    {required && <span className="mr-0.5 text-red-500">*</span>}
                    {label}
                  </label>

                  <div className="group relative">
                    <Icon
                      size={14}
                      className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-violet-600 dark:text-slate-500 dark:group-focus-within:text-cyan-300"
                    />
                    <input
                      id={`brochure-${key}`}
                      name={key}
                      type={type}
                      required={required}
                      value={form[key]}
                      onChange={handleChange(key)}
                      disabled={loading}
                      autoComplete={autoComplete}
                      className="gx-field h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition-all duration-200 hover:border-slate-300 focus:ring-4 focus:ring-violet-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-[#0f1838] dark:text-white dark:hover:border-white/20"
                    />
                  </div>
                </div>
              ))}

              <motion.button
                type="submit"
                disabled={loading}
                whileTap={loading ? undefined : { scale: 0.98 }}
                className="gx-cta-glow group relative mt-2 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-[length:170%_100%] bg-left text-[13px] font-extrabold tracking-[0.08em] text-white shadow-lg shadow-violet-500/30 outline-none transition-all duration-500 hover:-translate-y-0.5 hover:bg-right focus-visible:ring-4 focus-visible:ring-violet-400/40 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
              >
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-[45%] w-[32%] skew-x-[-22deg] bg-white/20 blur-sm transition-all duration-700 group-hover:left-[125%]" />
                {loading ? (
                  <span aria-label="Submitting" className="relative h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                ) : (
                  <Download size={15} strokeWidth={2.4} className="relative transition-transform duration-300 group-hover:translate-y-0.5" />
                )}
                <span className="relative">DOWNLOAD</span>
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </aside>
  );
}
