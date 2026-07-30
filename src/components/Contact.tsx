import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  Send,
  XCircle,
} from "lucide-react";
import { SITE } from "../data/content";
import { Button } from "./ui/Button";
import { SectionHeader } from "./ui/SectionHeader";
import { cn } from "../utils/cn";
import Resume from "./assets/Kishore_Kumar_Master_Resume_SDE.pdf";

// ─── EmailJS credentials ──────────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Add a service (Gmail / Outlook) → copy the Service ID below
// 3. Create an email template → copy the Template ID below
//    Template variables used: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
// 4. Copy your Public Key from Account → API Keys
const EMAILJS_SERVICE_ID: string  = "service_hvig6br";
const EMAILJS_TEMPLATE_ID: string = "template_kkzsydp";
const EMAILJS_PUBLIC_KEY: string  = "ss7ZM5x3d8rgxtisa";
// ─────────────────────────────────────────────────────────────────────────────

type SendState = "idle" | "sending" | "success" | "error";

const socials = [
  { label: "GitHub",    href: SITE.socials.github   },
  { label: "LinkedIn",  href: SITE.socials.linkedin  },
  ...(SITE.socials.twitter
    ? [{ label: "Twitter / X", href: SITE.socials.twitter }]
    : []),
] as const;

function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  multiline,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const base =
    "w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] outline-none transition-all duration-200 focus:border-[var(--color-border-default)] focus:ring-2 focus:ring-[var(--color-text-muted)]/20";

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-text-muted)]"
      >
        {label}
        {required && <span className="ml-0.5 text-rose-400">*</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          rows={5}
          className={cn(base, "resize-none")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={base}
        />
      )}
    </div>
  );
}

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status,  setStatus]  = useState<SendState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDemoSuccess, setIsDemoSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const isConfigured =
    EMAILJS_SERVICE_ID  !== "YOUR_SERVICE_ID" &&
    EMAILJS_TEMPLATE_ID !== "YOUR_TEMPLATE_ID" &&
    EMAILJS_PUBLIC_KEY  !== "YOUR_PUBLIC_KEY";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(SITE.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConfigured) {
      // Instead of mailto redirecting, copy email to clipboard and show success message
      navigator.clipboard.writeText(SITE.email);
      setIsDemoSuccess(true);
      setName(""); setEmail(""); setSubject(""); setMessage("");
      return;
    }

    setStatus("sending");
    setErrorMessage("");
    try {
      // Initialize the SDK with your Public Key before sending
      emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY,
      });

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, subject, message },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setStatus("success");
      setName(""); setEmail(""); setSubject(""); setMessage("");
    } catch (err: any) {
      console.error("EmailJS Error:", err);
      const text = err?.text || err?.message || "Please check your credentials or console.";
      setErrorMessage(text);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="contact-title"
          label="Connect"
          title="Let's build something refined"
          description="Open to collaborations, full-time roles, and thoughtfully scoped freelance work."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">

          {/* ── Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="surface overflow-hidden rounded-3xl p-8 md:p-10"
          >
            <p className="section-label mb-6">Send a message</p>

            <AnimatePresence mode="wait">
              {isDemoSuccess ? (
                <motion.div
                  key="demo-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center gap-4 py-12 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-emerald-400" strokeWidth={1.5} />
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    Email Copied!
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] max-w-sm leading-relaxed">
                    Since direct message submission is in demo mode, my email address <strong>{SITE.email}</strong> was copied to your clipboard so you can contact me directly.
                  </p>
                  <button
                    onClick={() => setIsDemoSuccess(false)}
                    className="mt-2 rounded-full border border-[var(--color-border-default)] px-5 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    Go back
                  </button>
                </motion.div>
              ) : status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center gap-4 py-12 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-emerald-400" strokeWidth={1.5} />
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    Message sent!
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 rounded-full border border-[var(--color-border-default)] px-5 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                  noValidate
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField
                      id="contact-name"
                      label="Name"
                      value={name}
                      onChange={setName}
                      placeholder="Your name"
                      required
                    />
                    <InputField
                      id="contact-email"
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <InputField
                    id="contact-subject"
                    label="Subject"
                    value={subject}
                    onChange={setSubject}
                    placeholder="What's this about?"
                  />
                  <InputField
                    id="contact-message"
                    label="Message"
                    value={message}
                    onChange={setMessage}
                    placeholder="Tell me about your project, role, or idea…"
                    required
                    multiline
                  />

                  {status === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-1 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-400 text-left"
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <XCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                        Something went wrong.
                      </span>
                      <span className="text-xs opacity-85 pl-6">
                        Reason: {errorMessage}
                      </span>
                    </motion.p>
                  )}

                  {!isConfigured && (
                    <p className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-xs text-amber-400">
                      ℹ️ EmailJS is not configured. Submitting this form will copy my contact email to your clipboard.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-text-primary)] px-6 text-[0.9375rem] font-medium text-[var(--color-bg-primary)] transition-all duration-300 hover:opacity-90 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" strokeWidth={1.75} />
                        Send message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── Info Panel ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Email card */}
            <div className="surface rounded-2xl p-6">
              <p className="section-label mb-4">Email directly</p>
              <button
                onClick={handleCopyEmail}
                className="group inline-flex w-full items-center gap-2 break-all text-left text-base font-semibold tracking-tight text-[var(--color-text-primary)] transition-opacity hover:opacity-80"
              >
                <Mail className="h-4 w-4 shrink-0 opacity-60 group-hover:text-[var(--color-text-primary)]" strokeWidth={1.5} />
                <span>{SITE.email}</span>
              </button>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[var(--color-text-primary)] px-4 text-xs font-semibold text-[var(--color-bg-primary)] transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
                >
                  {copied ? "Copied!" : "Copy email"}
                </button>
                <Button
                  href={Resume}
                  variant="secondary"
                  size="md"
                  download="Kishore_Kumar_Resume.pdf"
                  icon={<FileText className="h-4 w-4" strokeWidth={1.75} />}
                >
                  Download resume
                </Button>
              </div>
            </div>

            {/* Social links card */}
            <div className="surface rounded-2xl p-6">
              <p className="section-label mb-4">Social</p>
              <ul className="space-y-1">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl px-3 py-3 transition-colors hover:bg-[var(--color-bg-elevated)]"
                    >
                      <span className="text-sm font-medium text-[var(--color-text-secondary)] transition-colors group-hover:text-[var(--color-text-primary)]">
                        {s.label}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--color-text-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-text-primary)]"
                        strokeWidth={1.5}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location */}
            <p className="px-1 text-sm text-[var(--color-text-muted)]">
              Based in {SITE.location}
              <br />
              Prefer async communication.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
