"use client";

import { useState } from "react";
import { RESUME_DATA } from "@/data/resume";
import TiltCard3D from "./TiltCard3D";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function ContactSection() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = RESUME_DATA.contact.phone.replace(/\D/g, "");
    const text = encodeURIComponent(
      `Hello Dharshani,\n\nName: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left 3D Navy Contact Card */}
      <div className="lg:col-span-5">
        <TiltCard3D variant="navy" intensity={7} className="p-5 sm:p-8 h-full">
          <div className="flex flex-col justify-between h-full gap-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono uppercase tracking-wider text-[#dbe7f5] mb-4">
                <MapPin className="w-3.5 h-3.5" />
                {RESUME_DATA.location}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f8f7f4]">
                Let&apos;s build something impactful together.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                Open to software engineering internships, full-stack projects,
                and AI/ML collaborations. Reach out directly via email, phone,
                or social channels.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white/8 border border-white/12">
                <a
                  href={`mailto:${RESUME_DATA.contact.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm text-[#f8f7f4] hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#93c5fd]" />
                  <span className="truncate">{RESUME_DATA.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.contact.email, "email")}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#f8f7f4] transition cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied === "email" ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white/8 border border-white/12">
                <a
                  href={`tel:${RESUME_DATA.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 min-w-0 text-sm text-[#f8f7f4] hover:underline"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#93c5fd]" />
                  <span>{RESUME_DATA.contact.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.contact.phone, "phone")}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#f8f7f4] transition cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copied === "phone" ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={RESUME_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-sm font-semibold text-[#f8f7f4] transition"
                >
                  <span className="flex items-center gap-2">
                    <LinkedInIcon className="w-4 h-4 text-[#93c5fd]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </a>
                <a
                  href={RESUME_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-sm font-semibold text-[#f8f7f4] transition"
                >
                  <span className="flex items-center gap-2">
                    <GitHubIcon className="w-4 h-4 text-[#93c5fd]" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </div>

      {/* Right Pearl Glass Message Form */}
      <div className="lg:col-span-7">
        <TiltCard3D variant="pearl" intensity={5} className="p-5 sm:p-8 h-full">
          <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between gap-5">
            <div>
              <h3 className="text-xl font-bold text-[#0a192f]">
                Send a Quick Message
              </h3>
              <p className="text-sm text-[#526785] mt-1">
                Fill in your details below to send a direct WhatsApp message to{" "}
                <span className="font-semibold text-[#0a192f]">
                  {RESUME_DATA.contact.phone}
                </span>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1d3557] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Johnson"
                  className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#112240]/15 text-sm text-[#0a192f] placeholder:text-[#8ea0b8] focus:outline-none focus:ring-2 focus:ring-[#1d3557]/30"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1d3557] mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#112240]/15 text-sm text-[#0a192f] placeholder:text-[#8ea0b8] focus:outline-none focus:ring-2 focus:ring-[#1d3557]/30"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[#1d3557] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, role, or collaboration idea..."
                className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#112240]/15 text-sm text-[#0a192f] placeholder:text-[#8ea0b8] focus:outline-none focus:ring-2 focus:ring-[#1d3557]/30 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl navy-3d-card text-[#f8f7f4] text-sm font-semibold hover:opacity-95 transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
              {submitted && (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                  Opening WhatsApp...
                </span>
              )}
            </div>
          </form>
        </TiltCard3D>
      </div>
    </div>
  );
}
