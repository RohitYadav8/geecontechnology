"use client";

import { useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Check,
  FileText,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Send,
  Upload,
  User,
  UserRound,
  X,
} from "lucide-react";

import { RippleButton } from "../ripple-button";
import { ResumeIllustration } from "./resume-illustration";

/* =========================================================
   RESUME VALIDATION (unchanged)
========================================================= */

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

function validateResume(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase() || "";

  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return "Only PDF, DOC and DOCX files are allowed.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Resume must be smaller than 5 MB.";
  }

  return null;
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// gx-field: animated gradient border on focus (globals.css)
const inputClass =
  "gx-field w-full rounded-xl border border-slate-200/90 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[box-shadow,border-color,background-color] duration-300 hover:border-violet-300/70 focus:outline-none focus:shadow-[0_8px_24px_-12px_rgba(124,58,237,0.45)] disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/[0.09] dark:bg-[#0d1638] dark:text-white dark:placeholder:text-slate-500 dark:hover:border-violet-400/40";

function Field({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="group">
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="relative">
        {children}
        <Icon
          aria-hidden
          size={17}
          strokeWidth={1.9}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-all duration-300 group-hover:text-violet-500 group-focus-within:scale-110 group-focus-within:text-violet-600 dark:text-slate-500 dark:group-hover:text-cyan-300 dark:group-focus-within:text-cyan-300"
        />
      </div>
    </div>
  );
}

/** "Submit Your Details" section of the careers page. */
export function ApplicationForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [justSent, setJustSent] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const sentTimer = useRef<number | undefined>(undefined);

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  const clearFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const setSelectedResume = (file: File) => {
    setSubmitError("");

    const validationError = validateResume(file);

    if (validationError) {
      setResumeFile(null);
      setFileName("");
      setSubmitError(validationError);
      clearFileInput();
      return;
    }

    setResumeFile(file);
    setFileName(file.name);
  };

  const removeResume = () => {
    setResumeFile(null);
    setFileName("");
    clearFileInput();
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedResume(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    setSelectedResume(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    setSubmitError("");

    if (!resumeFile) {
      setSubmitError("Please upload your resume.");
      return;
    }

    const validationError = validateResume(resumeFile);

    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();
      formData.append("firstName", form.firstName.trim());
      formData.append("lastName", form.lastName.trim());
      formData.append("email", form.email.trim());
      formData.append("phone", form.phone.trim());
      formData.append("resume", resumeFile);

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to submit application.");
      }

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      });
      setResumeFile(null);
      setFileName("");
      clearFileInput();

      setShowToast(true);
      setJustSent(true);
      window.clearTimeout(sentTimer.current);
      sentTimer.current = window.setTimeout(() => setJustSent(false), 2500);

      window.setTimeout(() => {
        setShowToast(false);
      }, 4000);
    } catch (error) {
      console.error("Career application error:", error);

      setSubmitError(error instanceof Error ? error.message : "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="application-form" className="relative px-4 pb-24 sm:px-6 sm:pb-28 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative mx-auto max-w-7xl"
      >
        <div className="gx-anim-border rounded-[32px] p-[1.5px] shadow-[0_40px_90px_-40px_rgba(76,29,149,0.45)] dark:shadow-[0_40px_100px_-40px_rgba(37,99,235,0.45)]">
          <div className="grid gap-3 rounded-[30.5px] bg-white/85 p-3 backdrop-blur-xl md:grid-cols-[40fr_60fr] dark:bg-[#0b1330]/90">
            {/* ---------- Illustration panel ---------- */}
            <div className="gx-panel-grad relative flex flex-col overflow-hidden rounded-[24px] p-7 text-white sm:p-9 lg:p-10">
              <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-300/35 blur-3xl" />
              <span aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />

              <h2 className="relative text-3xl font-extrabold tracking-[-0.03em] sm:text-[40px] sm:leading-tight">
                Submit Your Details
              </h2>
              <span aria-hidden className="relative mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-white via-cyan-200 to-violet-200" />

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
                className="relative my-6 flex flex-1 items-center justify-center"
              >
                <div className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-none">
                  <ResumeIllustration />
                </div>
              </motion.div>
            </div>

            {/* ---------- Form ---------- */}
            <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-5 p-3 sm:p-7 md:p-6 lg:p-10">
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <Field id="firstName" label="First name" icon={User}>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={handleChange("firstName")}
                    required
                    disabled={submitting}
                    className={inputClass}
                  />
                </Field>

                <Field id="lastName" label="Last name" icon={UserRound}>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={handleChange("lastName")}
                    required
                    disabled={submitting}
                    className={inputClass}
                  />
                </Field>

                <Field id="email" label="Your email" icon={Mail}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    required
                    disabled={submitting}
                    className={inputClass}
                  />
                </Field>

                <Field id="phone" label="Phone" icon={Phone}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    required
                    disabled={submitting}
                    className={inputClass}
                  />
                </Field>
              </div>

              {/* ---------- Resume upload ---------- */}
              <div>
                <label htmlFor="resume" className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-300">
                  Upload Resume
                </label>

                <input
                  ref={fileInputRef}
                  id="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFile}
                  disabled={submitting}
                  className="peer sr-only"
                />

                <AnimatePresence mode="wait" initial={false}>
                  {resumeFile ? (
                    <motion.div
                      key="file"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`gx-dash-border flex items-center gap-4 rounded-2xl px-4 py-4 sm:px-5 ${isDragging ? "gx-dash-active" : ""}`}
                    >
                      <motion.span
                        initial={{ scale: 0.6, rotate: -8 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 380, damping: 18 }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#06B6D4] text-white shadow-lg shadow-violet-500/25"
                      >
                        <FileText size={19} />
                      </motion.span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-semibold text-slate-900 dark:text-white">{fileName}</p>
                        <p className="mt-0.5 text-[11.5px] text-slate-500 dark:text-slate-400">
                          {resumeFile.name.split(".").pop()?.toUpperCase()} · {formatSize(resumeFile.size)}
                        </p>
                      </div>
                      <label
                        htmlFor="resume"
                        title="Replace file"
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-violet-50 hover:text-violet-600 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-cyan-300"
                      >
                        <RefreshCw size={16} />
                        <span className="sr-only">Replace file</span>
                      </label>
                      <button
                        type="button"
                        onClick={removeResume}
                        disabled={submitting}
                        title="Remove file"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-300"
                      >
                        <X size={17} />
                        <span className="sr-only">Remove file</span>
                      </button>
                    </motion.div>
                  ) : (
                    <motion.label
                      key="drop"
                      htmlFor="resume"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0, scale: isDragging ? 1.01 : 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`gx-dash-border group/drop flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl px-4 py-7 text-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-violet-500 ${
                        isDragging ? "gx-dash-active text-violet-700 dark:text-violet-200" : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      <motion.span
                        animate={isDragging ? { y: -4, scale: 1.08 } : { y: [0, -5, 0] }}
                        transition={isDragging ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#06B6D4] text-white shadow-lg shadow-violet-500/30 transition-transform group-hover/drop:scale-105"
                      >
                        <Upload size={20} />
                      </motion.span>
                      <span className="mt-3 text-[13.5px] font-semibold">Drag &amp; drop your resume, or click to browse</span>
                      <span className="mt-1 text-[11.5px] font-normal text-slate-500 dark:text-slate-400">PDF, DOC or DOCX · Maximum 5 MB</span>
                    </motion.label>
                  )}
                </AnimatePresence>
              </div>

              {/* Error */}
              <div aria-live="polite" className="empty:hidden">
                {submitError && (
                  <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                    <AlertCircle size={15} className="mt-0.5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}
              </div>

              {/* Submit */}
              <div>
                <RippleButton
                  type="submit"
                  disabled={submitting}
                  className="group rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] bg-[length:170%_100%] bg-left px-8 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(124,58,237,0.6)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-[0_16px_34px_-10px_rgba(124,58,237,0.75)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {submitting ? (
                      <motion.span key="sending" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Loader2 size={15} className="animate-spin" />
                        Submitting...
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
                        <Send size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        Submit
                      </motion.span>
                    )}
                  </AnimatePresence>
                </RippleButton>
              </div>
            </form>
          </div>
        </div>
      </motion.div>

      {/* Success toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-violet-500/30"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <motion.circle cx="12" cy="12" r="10" fill="none" stroke="#fff" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45 }} />
              <motion.path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.35 }} />
            </svg>
            Application submitted successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
