"use client";

import { useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  User,
} from "lucide-react";

import { RippleButton } from "../ripple-button";
import { EnvelopeIllustration } from "./envelope-illustration";

const sourceOptions = [
  "Search Engine",
  "Social Media",
  "Referral",
  "Advertisement",
  "Other",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  source: "",
  requirements: "",
};

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// gx-field: animated gradient border on focus (globals.css)
const fieldClass =
  "gx-field w-full rounded-2xl border border-slate-200/90 bg-slate-100/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-500 transition-[box-shadow,border-color,background-color] duration-300 hover:border-violet-300/70 hover:bg-white focus:outline-none focus:shadow-[0_8px_24px_-12px_rgba(124,58,237,0.45)] disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/[0.09] dark:bg-[#0f1a40]/60 dark:text-white dark:placeholder:text-slate-400 dark:hover:border-violet-400/40 dark:hover:bg-[#0f1a40]/80";

function Field({
  id,
  label,
  icon: Icon,
  className = "",
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`group relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {children}
      <Icon
        aria-hidden
        size={18}
        strokeWidth={1.9}
        className="pointer-events-none absolute left-4 top-[15px] text-slate-400 transition-all duration-300 group-hover:text-violet-500 group-focus-within:scale-110 group-focus-within:text-violet-600 dark:text-slate-500 dark:group-hover:text-cyan-300 dark:group-focus-within:text-cyan-300"
      />
    </div>
  );
}

/** Contact form with the animated envelope panel (contact page). */
export function ContactFormSection() {
  const [form, setForm] = useState(initialForm);
  const [showToast, setShowToast] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [justSent, setJustSent] = useState(false);
  const sentTimer = useRef<number | undefined>(undefined);

  const handleChange =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement
      >
    ) => {
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

      if (errorMessage) {
        setErrorMessage("");
      }
    };

  const handleClear = () => {
    setForm(initialForm);
    setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");
    setShowToast(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          source: form.source,
          requirements: form.requirements,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit the form.");
      }

      setForm(initialForm);
      setShowToast(true);

      // Success check on the button, only after a successful submission
      setJustSent(true);
      window.clearTimeout(sentTimer.current);
      sentTimer.current = window.setTimeout(() => setJustSent(false), 2500);

      window.setTimeout(() => {
        setShowToast(false);
      }, 4000);
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-10">
      {/* decorative waves around the container */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
      >
        <path className="gx-flow-line" d="M0 170 C260 100 540 220 840 150 S1280 80 1440 130" fill="none" stroke="#7c3aed" strokeOpacity="0.22" strokeWidth="1.5" />
        <path d="M0 210 C300 150 620 250 920 190 S1300 130 1440 170" fill="none" stroke="#06b6d4" strokeOpacity="0.2" strokeWidth="1.2" />
        <path className="gx-flow-line" d="M0 690 C320 630 640 740 960 670 S1320 620 1440 650" fill="none" stroke="#2563eb" strokeOpacity="0.2" strokeWidth="1.4" />
      </svg>
      <span aria-hidden className="pointer-events-none absolute left-[8%] top-1/3 h-72 w-72 rounded-full bg-[#2563EB]/15 blur-3xl dark:bg-[#2563EB]/20" />
      <span aria-hidden className="pointer-events-none absolute bottom-10 right-[6%] h-72 w-72 rounded-full bg-[#7C3AED]/15 blur-3xl dark:bg-[#7C3AED]/25" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative mx-auto max-w-7xl"
      >
        {/* animated gradient border */}
        <div className="gx-anim-border rounded-[32px] p-[1.5px] shadow-[0_40px_90px_-40px_rgba(76,29,149,0.45)] dark:shadow-[0_40px_100px_-40px_rgba(37,99,235,0.45)]">
          <div className="grid gap-3 rounded-[30.5px] bg-white/85 p-3 backdrop-blur-xl md:grid-cols-[42fr_58fr] dark:bg-[#0b1330]/90">
            {/* ---------- Left illustration panel ---------- */}
            <div className="gx-panel-grad relative flex flex-col overflow-hidden rounded-[24px] p-7 text-white sm:p-9 lg:p-10">
              <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-300/35 blur-3xl" />
              <span aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />

              <h2 className="relative text-[26px] font-extrabold leading-[1.2] tracking-[-0.025em] sm:text-[30px] lg:text-[32px]">
                If you&apos;d like us to contact you, please fill out the form.
              </h2>
              <span aria-hidden className="relative mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-white via-cyan-200 to-violet-200" />

              <div className="relative my-6 flex flex-1 items-center justify-center sm:my-8">
                <div className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-none">
                  <EnvelopeIllustration />
                </div>
              </div>

              <div className="relative flex items-start gap-4 rounded-2xl border border-white/30 bg-white/[0.13] p-5 backdrop-blur-xl">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/30">
                  <Clock size={20} strokeWidth={2} />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold">We usually reply within 24 hours</h2>
                  <p className="mt-1.5 text-[14px] leading-6 text-indigo-50/90">
                    Whether it&apos;s a quick question or a full project brief, our team is ready to help.
                  </p>
                </div>
              </div>
            </div>

            {/* ---------- Form ---------- */}
            <form
              onSubmit={handleSubmit}
              className="grid content-center gap-4 p-3 sm:grid-cols-2 sm:gap-5 sm:p-7 md:grid-cols-1 md:p-6 lg:grid-cols-[1fr_1.2fr] lg:p-8 xl:p-10"
            >
              <Field id="contact-name" label="Name" icon={User}>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="*Name"
                  value={form.name}
                  onChange={handleChange("name")}
                  disabled={isSubmitting}
                  className={fieldClass}
                />
              </Field>

              <Field id="contact-email" label="Email" icon={Mail}>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="*Email"
                  value={form.email}
                  onChange={handleChange("email")}
                  disabled={isSubmitting}
                  className={fieldClass}
                />
              </Field>

              <Field id="contact-phone" label="Phone" icon={Phone}>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="*Phone"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  disabled={isSubmitting}
                  className={fieldClass}
                />
              </Field>

              <Field id="contact-source" label="How Did You Come To Know About Us?" icon={Layers}>
                <select
                  id="contact-source"
                  value={form.source}
                  onChange={handleChange("source")}
                  disabled={isSubmitting}
                  className={`${fieldClass} cursor-pointer appearance-none truncate pr-10 max-sm:pl-10 max-sm:pr-8 max-sm:text-[12px] ${form.source ? "" : "text-slate-500 dark:text-slate-400"} [&>option]:text-slate-900 dark:[&>option]:bg-[#0b1330] dark:[&>option]:text-white`}
                >
                  <option value="">How Did You Come To Know About Us?</option>

                  {sourceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  size={17}
                  className="pointer-events-none absolute right-4 top-[16px] text-slate-400 transition-transform duration-300 group-focus-within:rotate-180 group-focus-within:text-violet-600 dark:text-slate-500 dark:group-focus-within:text-cyan-300"
                />
              </Field>

              <Field id="contact-address" label="Address" icon={MapPin} className="sm:col-span-2 md:col-span-1 lg:col-span-2">
                <textarea
                  id="contact-address"
                  required
                  autoComplete="street-address"
                  placeholder="*Address"
                  value={form.address}
                  onChange={handleChange("address")}
                  disabled={isSubmitting}
                  rows={3}
                  className={`${fieldClass} resize-y`}
                />
              </Field>

              <Field id="contact-requirements" label="Requirements" icon={FileText} className="sm:col-span-2 md:col-span-1 lg:col-span-2">
                <textarea
                  id="contact-requirements"
                  placeholder="Requirements"
                  value={form.requirements}
                  onChange={handleChange("requirements")}
                  disabled={isSubmitting}
                  rows={4}
                  className={`${fieldClass} resize-y`}
                />
              </Field>

              {/* Error */}
              <div aria-live="polite" className="empty:hidden sm:col-span-2 md:col-span-1 lg:col-span-2">
                {errorMessage && (
                  <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2 md:col-span-1 lg:col-span-2">
                <RippleButton
                  type="submit"
                  disabled={isSubmitting}
                  className="group rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] bg-[length:170%_100%] bg-left px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(124,58,237,0.6)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-[0_16px_34px_-10px_rgba(124,58,237,0.75)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isSubmitting ? (
                      <motion.span key="sending" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.span
                          className="flex"
                          animate={{ x: [0, 5, 0], y: [0, -4, 0], rotate: [0, -10, 0] }}
                          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <Send size={15} />
                        </motion.span>
                        Sending...
                        <Loader2 size={14} className="animate-spin opacity-80" />
                      </motion.span>
                    ) : justSent ? (
                      <motion.span key="sent" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }} className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-white text-violet-600">
                          <Check size={12} strokeWidth={3.2} />
                        </motion.span>
                        Submit
                      </motion.span>
                    ) : (
                      <motion.span key="idle" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Send size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        Submit
                      </motion.span>
                    )}
                  </AnimatePresence>
                </RippleButton>

                <RippleButton
                  type="button"
                  onClick={handleClear}
                  disabled={isSubmitting}
                  className="gx-outline-grad group rounded-xl px-7 py-3.5 text-sm font-bold text-slate-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:text-violet-700 active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-200 dark:hover:text-white"
                >
                  <RotateCcw size={15} className="transition-transform duration-500 group-hover:-rotate-180" />
                  Clear
                </RippleButton>
              </div>
            </form>
          </div>
        </div>
      </motion.div>

      {/* Success toast (only after a successful submission) */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] px-4 py-3 text-[13px] font-semibold text-white shadow-xl shadow-violet-500/30"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <motion.circle cx="12" cy="12" r="10" fill="none" stroke="#fff" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45 }} />
              <motion.path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.35 }} />
            </svg>
            Message sent successfully! We&apos;ll get back to you soon.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
