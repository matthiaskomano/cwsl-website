"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { companyConfig } from "@/config/company";
import { Button } from "@/components/ui/Button";

const inquirySubjects = [
  "Employer Workforce Inquiry",
  "Manpower Supply Request",
  "Career & Talent Registration",
  "Community Partnership Inquiry",
  "General Corporate Inquiry",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || inquirySubjects[0];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(
    inquirySubjects.includes(initialSubject)
      ? initialSubject
      : inquirySubjects[0]
  );
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "fallback" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  function buildMailtoHref() {
    const mailSubject = encodeURIComponent(`[CWSL Inquiry] ${subject}`);
    const mailBody = encodeURIComponent(
      `Full Name: ${fullName}\nEmail: ${email}\nTelephone: ${phone}\n\nMessage:\n${message}`
    );
    return `mailto:${companyConfig.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  }

  function buildWhatsAppHref() {
    const text = encodeURIComponent(
      `Hello CWSL, my name is ${fullName || "a visitor"} (${phone || "no phone"}). Inquiry: ${subject}. ${message}`
    );
    return `https://wa.me/${companyConfig.contact.whatsappNumber}?text=${text}`;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, subject, message }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        fallback?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok && !data.fallback) {
        setStatus("error");
        setFeedback(
          data.error || "Please check all required fields and try again."
        );
        return;
      }

      if (data.fallback) {
        setStatus("fallback");
        setFeedback(
          data.message ||
            "Use the pre-filled email or WhatsApp button below to send your inquiry directly to CWSL."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your inquiry has been received by Community Workforce Solutions Liberia Inc."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("fallback");
      setFeedback(
        "Unable to reach the form server right now. Use the direct email or WhatsApp button below to send your message."
      );
    }
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate-blue">
          Send an Inquiry
        </p>
        <h2 className="mt-1.5 font-heading text-2xl font-bold text-navy">
          Contact Our Team Directly
        </h2>
        <p className="mt-2 text-sm text-muted-text">
          Fill out the form below for manpower requests, partnership proposals,
          or general workforce inquiries.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-sm font-medium text-navy"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., John Kollie"
              className="w-full rounded-md border border-border-subtle bg-light-gray/40 px-3.5 py-2.5 text-sm text-dark-text placeholder:text-muted-text/60 focus:border-corporate-blue focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-navy"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-md border border-border-subtle bg-light-gray/40 px-3.5 py-2.5 text-sm text-dark-text placeholder:text-muted-text/60 focus:border-corporate-blue focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-medium text-navy"
            >
              Telephone <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 0776 000 000"
              className="w-full rounded-md border border-border-subtle bg-light-gray/40 px-3.5 py-2.5 text-sm text-dark-text placeholder:text-muted-text/60 focus:border-corporate-blue focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-1.5 block text-sm font-medium text-navy"
            >
              Inquiry Subject <span className="text-red-600">*</span>
            </label>
            <select
              id="subject"
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-md border border-border-subtle bg-light-gray/40 px-3.5 py-2.5 text-sm text-dark-text focus:border-corporate-blue focus:bg-white focus:outline-none"
            >
              {inquirySubjects.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-navy"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your staffing requirements, project timeline, or inquiry..."
            className="w-full rounded-md border border-border-subtle bg-light-gray/40 px-3.5 py-2.5 text-sm text-dark-text placeholder:text-muted-text/60 focus:border-corporate-blue focus:bg-white focus:outline-none"
          />
        </div>

        {/* Status Messages */}
        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{feedback}</span>
          </div>
        )}

        {status === "fallback" && (
          <div
            role="status"
            className="space-y-3 rounded-lg border border-gold/50 bg-light-gray p-4 text-sm text-dark-text"
          >
            <p>{feedback}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-corporate-blue"
              >
                <Mail className="h-3.5 w-3.5 text-gold" />
                Open Pre-Filled Email
              </a>
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-corporate-blue px-4 py-2 text-xs font-semibold text-white hover:bg-navy"
              >
                <MessageSquare className="h-3.5 w-3.5 text-gold" />
                Send via WhatsApp
              </a>
            </div>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "submitting" ? "Sending Inquiry..." : "Submit Inquiry"}
        </Button>
      </form>
    </div>
  );
}