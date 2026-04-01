"use client";

import { useState, useRef, useCallback, FormEvent, useEffect } from "react";
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import { submitLead } from "@/lib/api/endpoints";

/* ──────────────────── Types ──────────────────── */
interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

/* ──────────────────── Sanitization ──────────────────── */
const MALICIOUS_PATTERNS = [
  /<script[\s>]/i,
  /javascript\s*:/i,
  /on\w+\s*=/i,
  /<iframe/i,
  /<object/i,
  /<embed/i,
  /<link/i,
  /<img[^>]+onerror/i,
  /eval\s*\(/i,
  /document\.(cookie|write|location)/i,
  /window\.(location|open)/i,
  /\balert\s*\(/i,
  /\bprompt\s*\(/i,
  /\bconfirm\s*\(/i,
  /data\s*:\s*text\/html/i,
  /&#x?[0-9a-f]+;/i,
  /%3[Cc]script/i,
  /union\s+(all\s+)?select/i,
  /insert\s+into/i,
  /drop\s+table/i,
  /delete\s+from/i,
  /update\s+.*set/i,
  /--\s/,
  /\/\*.*\*\//,
  /;\s*(drop|delete|update|insert|alter|create)\b/i,
];

function containsMalicious(text: string): boolean {
  return MALICIOUS_PATTERNS.some((pattern) => pattern.test(text));
}

function sanitizeText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim();
}

/* ──────────────────── Slide Captcha ──────────────────── */
const TRACK_WIDTH = 280;
const THUMB_SIZE = 44;
const THRESHOLD = TRACK_WIDTH - THUMB_SIZE - 4;

function SlideCaptcha({
  verified,
  onVerify,
  onReset,
}: {
  verified: boolean;
  onVerify: () => void;
  onReset?: () => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const startXRef = useRef(0);

  // reset external trigger
  useEffect(() => {
    if (!verified) setOffsetX(0);
  }, [verified]);

  const clamp = (v: number) => Math.max(0, Math.min(v, TRACK_WIDTH - THUMB_SIZE));

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (verified) return;
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setDragging(true);
      startXRef.current = e.clientX - offsetX;
    },
    [verified, offsetX]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging || verified) return;
      setOffsetX(clamp(e.clientX - startXRef.current));
    },
    [dragging, verified]
  );

  const onPointerUp = useCallback(() => {
    if (!dragging) return;
    setDragging(false);
    if (offsetX >= THRESHOLD) {
      setOffsetX(TRACK_WIDTH - THUMB_SIZE);
      onVerify();
    } else {
      setOffsetX(0);
    }
  }, [dragging, offsetX, onVerify]);

  return (
    <div className="select-none">
      <div
        ref={trackRef}
        className="relative mx-auto rounded-xl overflow-hidden transition-colors duration-500"
        style={{
          width: TRACK_WIDTH,
          height: THUMB_SIZE,
          backgroundColor: verified ? "#d4edda" : "#faf5eb",
          border: verified ? "1px solid #a3d9a5" : "1px solid #e8dcc8",
        }}
      >
        {/* filled track */}
        <div
          className="absolute inset-y-0 left-0 rounded-xl transition-colors duration-500"
          style={{
            width: verified ? TRACK_WIDTH : offsetX + THUMB_SIZE / 2,
            backgroundColor: verified ? "#a3d9a5" : "#F5C300",
            opacity: verified ? 0.4 : 0.25,
          }}
        />

        {/* label */}
        <span
          className="absolute inset-0 flex items-center justify-center text-xs font-medium tracking-wide pointer-events-none transition-opacity duration-500"
          style={{
            color: verified ? "#2d6a2e" : "#8a7a5a",
            opacity: dragging ? 0.3 : 1,
          }}
        >
          {verified ? (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Verified
            </span>
          ) : (
            "Slide to verify"
          )}
        </span>

        {/* thumb */}
        {!verified && (
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="absolute top-0.5 rounded-lg shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing transition-shadow duration-300 hover:shadow-lg"
            style={{
              left: offsetX,
              width: THUMB_SIZE - 4,
              height: THUMB_SIZE - 4,
              backgroundColor: "#fff",
              border: "1px solid #e8dcc8",
              touchAction: "none",
            }}
          >
            <svg className="w-5 h-5 text-[#4a0404]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

/* ──────────────────── Success Popup ──────────────────── */
function SuccessPopup({ show, onClose }: { show: boolean; onClose: () => void }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`.animate-in { animation: popIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards; } @keyframes popIn { from { opacity:0; transform:scale(0.9) translateY(10px); } to { opacity:1; transform:scale(1) translateY(0); } }`}</style>
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Your message has been sent successfully. We will get back to you soon.</p>
        <button
          onClick={onClose}
          className="mt-6 px-6 py-2.5 bg-[#4a0404] text-white text-sm font-medium rounded-xl transition-all duration-300 hover:bg-[#360303] cursor-pointer"
        >
          OK
        </button>
      </div>
    </div>
  );
}

/* ──────────────────── Security Alert Popup ──────────────────── */
function SecurityPopup({ show, onClose }: { show: boolean; onClose: () => void }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`.animate-in { animation: popIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards; } @keyframes popIn { from { opacity:0; transform:scale(0.9) translateY(10px); } to { opacity:1; transform:scale(1) translateY(0); } }`}</style>
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">Submission Blocked</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Your message contains content that is not allowed. Please remove any special characters or code and try again.</p>
        <button
          onClick={onClose}
          className="mt-6 px-6 py-2.5 bg-[#4a0404] text-white text-sm font-medium rounded-xl transition-all duration-300 hover:bg-[#360303] cursor-pointer"
        >
          OK
        </button>
      </div>
    </div>
  );
}

/* ──────────────────── Main Form ──────────────────── */
const INITIAL_FORM: FormData = { name: "", phone: "", email: "", message: "" };
const PHONE_PLACEHOLDER = `${Math.floor(7000000000 + Math.random() * 2999999999)}`;

export default function ContactForm() {
  const { t } = useTranslation();
  const ref = useReveal();

  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);

  // honeypot
  const [honeypot, setHoneypot] = useState("");

  function validate(): boolean {
    const errs: FormErrors = {};

    // Name: no numbers, max 150
    const nameTrimmed = form.name.trim();
    if (!nameTrimmed) {
      errs.name = t("contactPage.formRequired");
    } else if (/\d/.test(nameTrimmed)) {
      errs.name = "Name should not contain numbers";
    } else if (nameTrimmed.length > 150) {
      errs.name = "Name must be 150 characters or less";
    }

    // Phone: only digits, exactly 10
    const phoneTrimmed = form.phone.trim();
    if (!phoneTrimmed) {
      errs.phone = t("contactPage.formRequired");
    } else if (!/^\d+$/.test(phoneTrimmed)) {
      errs.phone = "Phone number should only contain digits";
    } else if (phoneTrimmed.length !== 10) {
      errs.phone = "Phone number must be exactly 10 digits";
    }

    // Email
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      errs.email = t("contactPage.formRequired");
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailTrimmed)) {
      errs.email = t("contactPage.formInvalidEmail");
    }

    // Message: max 400
    const msgTrimmed = form.message.trim();
    if (!msgTrimmed) {
      errs.message = t("contactPage.formRequired");
    } else if (msgTrimmed.length > 400) {
      errs.message = "Message must be 400 characters or less";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function resetAll() {
    setForm(INITIAL_FORM);
    setErrors({});
    setCaptchaVerified(false);
    setStatus("idle");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot check — bots fill hidden fields
    if (honeypot) {
      // Silently pretend success to fool the bot
      setShowSuccess(true);
      resetAll();
      return;
    }

    // Malicious content check
    const allText = `${form.name} ${form.phone} ${form.email} ${form.message}`;
    if (containsMalicious(allText)) {
      setShowSecurity(true);
      setCaptchaVerified(false);
      return;
    }

    // Sanitize
    const sanitized = {
      name: sanitizeText(form.name),
      phone: sanitizeText(form.phone),
      email: sanitizeText(form.email),
      message: sanitizeText(form.message),
    };

    setStatus("sending");
    try {
      await submitLead(sanitized);

      // EmailJS (secondary notification)
      try {
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
          sanitized,
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
        );
      } catch {
        // EmailJS failure is non-critical
      }

      setShowSuccess(true);
      resetAll();
    } catch {
      setStatus("error");
    }
  }

  function handleChange(field: keyof FormData, value: string) {
    // Enforce input restrictions
    if (field === "name") {
      value = value.replace(/[0-9]/g, "");
      if (value.length > 150) return;
    }
    if (field === "phone") {
      value = value.replace(/\D/g, "");
      if (value.length > 10) return;
    }
    if (field === "message" && value.length > 400) return;

    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") setStatus("idle");
  }

  const isSubmitDisabled = status === "sending" || !captchaVerified;

  return (
    <>
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden" ref={ref}>
        <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-amber-50/40 rounded-full blur-[150px] pointer-events-none" />
        <Container className="relative z-10">
          <div className="reveal text-center mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F5C300] mb-3">{t("contactPage.formPreTitle")}</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">{t("contactPage.formTitle")}</h2>
            <div className="temple-divider mt-5"><span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]" /></div>
          </div>
          <form onSubmit={handleSubmit} className="reveal max-w-2xl mx-auto" noValidate>
            {/* Honeypot — invisible to real users */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "-9999px", opacity: 0, height: 0, width: 0, overflow: "hidden", tabIndex: -1 } as React.CSSProperties}>
              <label htmlFor="website_url">Website</label>
              <input
                type="text"
                id="website_url"
                name="website_url"
                autoComplete="off"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 tracking-wide">{t("contactPage.formName")}</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Eg: Rajesh Kumar"
                  maxLength={150}
                  className={`w-full px-5 py-3.5 bg-[#faf5eb] border rounded-xl text-gray-900 text-sm transition-all duration-500 outline-none placeholder:text-gray-400/40 focus:ring-2 focus:ring-[#F5C300]/30 focus:border-[#F5C300]/50 ${errors.name ? "border-red-300" : "border-transparent"}`}
                />
                <div className="flex justify-between mt-1.5">
                  {errors.name ? <p className="text-xs text-red-500">{errors.name}</p> : <span />}
                  <span className="text-xs text-gray-400">{form.name.length}/150</span>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 tracking-wide">{t("contactPage.formPhone")}</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder={PHONE_PLACEHOLDER}
                  maxLength={10}
                  className={`w-full px-5 py-3.5 bg-[#faf5eb] border rounded-xl text-gray-900 text-sm transition-all duration-500 outline-none placeholder:text-gray-400/40 focus:ring-2 focus:ring-[#F5C300]/30 focus:border-[#F5C300]/50 ${errors.phone ? "border-red-300" : "border-transparent"}`}
                />
                <div className="flex justify-between mt-1.5">
                  {errors.phone ? <p className="text-xs text-red-500">{errors.phone}</p> : <span />}
                  <span className="text-xs text-gray-400">{form.phone.length}/10</span>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 tracking-wide">{t("contactPage.formEmail")}</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="Eg: name@example.com"
                  className={`w-full px-5 py-3.5 bg-[#faf5eb] border rounded-xl text-gray-900 text-sm transition-all duration-500 outline-none placeholder:text-gray-400/40 focus:ring-2 focus:ring-[#F5C300]/30 focus:border-[#F5C300]/50 ${errors.email ? "border-red-300" : "border-transparent"}`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 tracking-wide">{t("contactPage.formMessage")}</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Write your message here..."
                  maxLength={400}
                  className={`w-full px-5 py-3.5 bg-[#faf5eb] border rounded-xl text-gray-900 text-sm transition-all duration-500 outline-none resize-none placeholder:text-gray-400/40 focus:ring-2 focus:ring-[#F5C300]/30 focus:border-[#F5C300]/50 ${errors.message ? "border-red-300" : "border-transparent"}`}
                />
                <div className="flex justify-between mt-1.5">
                  {errors.message ? <p className="text-xs text-red-500">{errors.message}</p> : <span />}
                  <span className="text-xs text-gray-400">{form.message.length}/400</span>
                </div>
              </div>
            </div>

            {/* Captcha + Submit — same row */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <SlideCaptcha verified={captchaVerified} onVerify={() => setCaptchaVerified(true)} onReset={() => setCaptchaVerified(false)} />
              <button
                type="submit"
                disabled={isSubmitDisabled}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#4a0404] text-white font-medium tracking-wide rounded-xl transition-all duration-700 ease-out hover:bg-[#360303] hover:shadow-[0_15px_35px_-5px_rgba(74,4,4,0.4)] hover:-translate-y-1 active:scale-95 active:translate-y-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none shrink-0"
              >
                {status === "sending" ? t("contactPage.formSending") : t("contactPage.formSubmit")}
              </button>
            </div>

            {status === "error" && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-sm text-red-600 font-medium">{t("contactPage.formError")}</p>
              </div>
            )}
          </form>
        </Container>
      </section>

      {/* Popups */}
      <SuccessPopup show={showSuccess} onClose={() => setShowSuccess(false)} />
      <SecurityPopup show={showSecurity} onClose={() => setShowSecurity(false)} />
    </>
  );
}
