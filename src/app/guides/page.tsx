import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  QrCode,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Advocate Guides & Chamber Resources | My Chamber",
  description:
    "Practical guides for Indian advocates on District Court & High Court chamber allotment, Bar Council Rule 36 compliance, and digital visiting card QR codes.",
  alternates: {
    canonical: "https://mychamber.me/guides",
  },
  openGraph: {
    title: "Advocate Guides & Chamber Resources | My Chamber",
    description:
      "Practical guides for Indian advocates on court chamber allotment, Bar Council Rule 36 compliance, and digital chamber setup.",
    url: "https://mychamber.me/guides",
    type: "website",
    siteName: "My Chamber",
  },
};

const guides = [
  {
    href: "/guides/how-to-create-a-digital-chamber",
    badge: "2-Min Setup Guide",
    icon: Sparkles,
    title: "How to Create a Digital Chamber for Advocates in India",
    description:
      "Step-by-step walkthrough to claim your mychamber.me/yourname handle, verify or hide your Bar Council number, and download your 1000×1200 QR code.",
    readTime: "3 min read",
  },
  {
    href: "/guides/how-to-get-chamber-in-court",
    badge: "Court Chamber Allotment",
    icon: Building2,
    title: "How to Get a Chamber in District Court & High Court in India",
    description:
      "Step-by-step guide to Bar Association chamber allotment rules, eligibility, required documents (Vakalatnamas, CoP, affidavits), and setting up a digital advocate chamber.",
    readTime: "5 min read",
  },
  {
    href: "/guides/advocate-chamber-digital-visiting-card",
    badge: "Rule 36 & QR Guide",
    icon: QrCode,
    title: "Advocate Digital Chamber & Bar Council Rule 36 Visiting Card Guide",
    description:
      "How practicing advocates create a Rule 36 compliant digital chamber link with a 1-tap phonebook vCard and print-ready QR code for acrylic desk stands.",
    readTime: "4 min read",
  },
];

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#14231C] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 pb-20 space-y-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#526057] hover:text-[#14231C] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Header */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#163826] text-xs font-bold tracking-wide uppercase">
            <BookOpen className="w-4 h-4 text-[#163826]" />
            <span>Advocate Knowledge Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight">
            Practical Guides for Indian Advocates &amp; Chambers
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed max-w-2xl">
            Clear, actionable resources on physical court chamber allotment, Bar Council of India Rule 36 compliance, and building a verified digital presence for your legal practice.
          </p>
        </section>

        {/* Guide Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link
                key={guide.href}
                href={guide.href}
                className="group bg-white rounded-3xl p-7 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#EBF3ED] flex items-center justify-center text-[#163826]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#163826] bg-[#EBF3ED] px-2.5 py-1 rounded-full">
                      {guide.badge}
                    </span>
                  </div>

                  <h2 className="text-xl font-extrabold text-[#14231C] group-hover:text-[#163826] transition-colors leading-snug">
                    {guide.title}
                  </h2>

                  <p className="text-sm text-[#526057] leading-relaxed">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F2EDE4] flex items-center justify-between text-xs font-bold text-[#163826]">
                  <span>{guide.readTime}</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Read Guide <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* CTA Banner */}
        <section className="rounded-3xl bg-[#163826] p-8 sm:p-10 text-[#FAF7F2] flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6D5B8] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Free For Practicing Advocates</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight">
              Need an official advocate chamber link today?
            </h3>
            <p className="text-sm text-[#D4DFD8] max-w-xl">
              Claim your verified <span className="font-mono text-[#E6D5B8]">mychamber.me/yourname</span> address with 1-tap vCard and printable desk QR code in 2 minutes.
            </p>
          </div>
          <Link
            href="/login?tab=signup"
            className="shrink-0 inline-flex items-center gap-2 bg-[#E6D5B8] hover:bg-[#d8c5a4] text-[#14231C] font-black text-sm px-7 py-3.5 rounded-full shadow transition-all"
          >
            <span>Claim Free Chamber</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <footer className="border-t border-[#EAE3D6] py-8 px-4 sm:px-6 bg-[#F4EFEA] text-center text-xs text-[#6B7870]">
        <div className="flex items-center justify-center gap-2 font-bold text-[#14231C] mb-2">
          <Scale className="w-4 h-4 text-[#163826]" />
          <span>My Chamber</span>
        </div>
        <div className="flex items-center justify-center gap-3 font-semibold text-[#163826]">
          <Link href="/" className="hover:underline">Home</Link>
          <span>•</span>
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <span>•</span>
          <Link href="/login" className="hover:underline">Advocate Portal</Link>
        </div>
      </footer>
    </div>
  );
}
