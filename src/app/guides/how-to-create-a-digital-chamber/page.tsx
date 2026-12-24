import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  EyeOff,
  MapPin,
  Newspaper,
  QrCode,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How to Create a Digital Chamber for Advocates in India (Step-by-Step)",
  description:
    "Step-by-step guide to creating a free, Bar Council Rule 36 compliant Digital Chamber on My Chamber (mychamber.me/yourname) with 1-tap phonebook vCard, Google Maps pin, and printable 1000×1200 QR code.",
  keywords: [
    "how to create a digital chamber",
    "online chamber for advocates",
    "virtual chamber India",
    "digital chamber for lawyers",
    "mychamber.me signup guide",
    "advocate visiting card QR code",
  ],
  alternates: {
    canonical: "https://mychamber.me/guides/how-to-create-a-digital-chamber",
  },
  openGraph: {
    title: "How to Create a Digital Chamber for Advocates in India",
    description:
      "Set up your verified advocate chamber link (mychamber.me/yourname), Bar Council privacy settings, and printable desk QR code in under 2 minutes.",
    url: "https://mychamber.me/guides/how-to-create-a-digital-chamber",
    type: "article",
    siteName: "My Chamber",
  },
};

const steps = [
  {
    num: 1,
    title: "Claim Your Permanent Chamber URL",
    body: "Visit mychamber.me and enter your preferred handle in the Claim Chamber box (4 to 20 characters using lowercase letters, numbers, hyphens, or underscores—for example, mychamber.me/yourname).",
  },
  {
    num: 2,
    title: "Sign In & Verify Your Bar Council Enrollment Number",
    body: "Sign in with 1-Tap Google Sign-In, Email Magic Link, or Email & Password. Enter your State Bar Council Enrollment Number (e.g. D/1234/2020 or MAH/567/2019). Each enrollment number is strictly unique so no one can impersonate your practice.",
  },
  {
    num: 3,
    title: "Add Your Courts, Office Location & Work Highlights",
    body: "In your Advocate Studio (/dashboard), select your Courts of Practice, practice areas, chamber office address with Google Maps directions, WhatsApp consultation number, and optionally highlight reported judgments or newspaper press coverage.",
  },
  {
    num: 4,
    title: "Save, Publish & Download Your Printable QR Code",
    body: "Click Save & Publish Chamber. Your public chamber link goes live immediately, and you can download a high-resolution (1000×1200) print-ready QR code in SVG or PNG format for physical visiting cards and acrylic desk stands.",
  },
];

const faqs = [
  {
    question: "Can I hide my Bar Council Enrollment Number from public visitors?",
    answer:
      "Yes. Inside your Advocate Studio (/dashboard), check 'Hide enrollment number from public visitors (Keep private)'. Your enrollment number remains securely verified in My Chamber records, while public visitors on your profile link will only see your Verified Advocate Badge.",
  },
  {
    question: "How long does it take to set up a digital chamber?",
    answer:
      "Under 2 minutes. No coding, web developer, or hosting setup is required, and it is 100% free forever for practicing Indian advocates.",
  },
  {
    question: "What can I put in my chamber handle (mychamber.me/yourname)?",
    answer:
      "Handles must be 4 to 20 characters long and can include lowercase letters (a–z), numbers (0–9), hyphens (-), and underscores (_).",
  },
  {
    question: "What happens when a client scans my Digital Chamber QR code?",
    answer:
      "Your verified chamber opens directly in their mobile browser with no app required. Clients can tap 'Save Contact to Phone (.vcf)' to add your number and chamber address straight into their phonebook, open Google Maps directions, or start a WhatsApp consultation.",
  },
];

export default function HowToCreateDigitalChamberPage() {
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Create a Digital Chamber for Advocates on My Chamber",
    description:
      "Step-by-step guide to creating a verified digital chamber link, 1-tap phonebook vCard, and printable QR code for Indian advocates.",
    totalTime: "PT2M",
    step: steps.map((s) => ({
      "@type": "HowToStep",
      position: s.num,
      name: s.title,
      text: s.body,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#14231C] flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 pb-20 space-y-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#526057] hover:text-[#14231C] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Advocate Guides</span>
          </Link>
          <span className="text-xs font-medium text-[#6B7870]">
            2-Minute Setup Walkthrough
          </span>
        </div>

        {/* Hero */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#163826] text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-4 h-4 text-[#163826]" />
            <span>Step-by-Step Setup Guide</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            How to Create a Digital Chamber for Your Legal Practice
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Whether you practice in the Supreme Court, a High Court, or a District Court, setting up your verified{" "}
            <strong className="text-[#14231C]">Digital Chamber</strong> on My Chamber takes under 2 minutes and is 100% free forever. Follow these 4 steps to publish your chamber link and download your printable QR code.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              href="/login?tab=signup"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <span>Create Your Chamber Now</span>
              <ArrowRight className="w-4 h-4 text-[#E6D5B8]" />
            </Link>
            <Link
              href="/rajavikrant"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <span>View Live Sample Chamber</span>
            </Link>
          </div>
        </header>

        {/* 4 Steps */}
        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-8 text-sm sm:text-base text-[#3F4D45] leading-relaxed">
          <section className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              4 Steps to Launch Your Digital Chamber
            </h2>

            <div className="space-y-4">
              {steps.map((step) => (
                <div
                  key={step.num}
                  className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-[#163826] text-[#FAF7F2] text-sm font-black flex items-center justify-center shrink-0 mt-0.5">
                    {step.num}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-[#14231C] text-base">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Privacy & Anti-Impersonation Highlight */}
          <section className="space-y-3 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              Bar Council Verification &amp; Enrollment Privacy
            </h2>
            <p className="text-xs sm:text-sm text-[#526057]">
              Every advocate chamber enforces a strict <strong className="text-[#14231C]">1 Advocate = 1 Profile</strong> policy backed by your State Bar Council Enrollment Number. Prefer not to display your exact enrollment number publicly?
            </p>
            <div className="p-4 rounded-2xl bg-[#EBF3ED]/70 border border-[#D5E5DA] flex items-start gap-3">
              <EyeOff className="w-5 h-5 text-[#163826] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#14231C]">
                <strong>Keep Enrollment Number Private:</strong> Enable{" "}
                <em>&ldquo;Hide enrollment number from public visitors&rdquo;</em> in your dashboard. Your enrollment remains verified in My Chamber records, while public visitors only see your{" "}
                <span className="inline-flex items-center gap-1 font-bold text-[#163826]">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified Advocate Badge
                </span>
                .
              </div>
            </div>
          </section>

          {/* What to Include */}
          <section className="space-y-3 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              What You Can Showcase Inside Your Chamber
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: UserPlus, text: "1-Tap Phonebook Save (.vcf) for iPhone & Android" },
                { icon: QrCode, text: "1000×1200 Print-Ready QR Code (SVG & PNG)" },
                { icon: MapPin, text: "Chamber Office Address & Google Maps Pin" },
                { icon: Newspaper, text: "Reported Judgment Citations & Press Coverage" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] text-xs sm:text-sm font-semibold text-[#14231C]"
                  >
                    <Icon className="w-4 h-4 text-[#163826] shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[#6B7870] pt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#163826]" />
              <span>Designed for factual particulars in compliance with Bar Council of India Rule 36.</span>
            </p>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-1.5"
                >
                  <h3 className="font-bold text-[#14231C] text-sm sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-[#163826] p-8 sm:p-10 text-[#FAF7F2] text-center space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6D5B8] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Ready in Under 2 Minutes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Claim Your Free Digital Chamber Today
          </h2>
          <p className="text-sm text-[#D4DFD8] max-w-xl mx-auto">
            Reserve <span className="font-mono text-[#E6D5B8]">mychamber.me/yourname</span> and download your visiting card QR code for free.
          </p>
          <div className="pt-2">
            <Link
              href="/login?tab=signup"
              className="inline-flex items-center gap-2 bg-[#E6D5B8] hover:bg-[#d8c5a4] text-[#14231C] font-black text-sm px-8 py-3.5 rounded-full shadow transition-all"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
