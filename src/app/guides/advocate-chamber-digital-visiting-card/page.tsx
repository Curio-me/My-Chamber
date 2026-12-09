import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  QrCode,
  Scale,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Advocate Digital Chamber & Rule 36 Visiting Card QR Guide",
  description:
    "Learn how Indian advocates create a Bar Council Rule 36 compliant digital chamber link with a 1-tap phonebook vCard and free printable QR code for acrylic desk stands and visiting cards.",
  keywords: [
    "advocate chamber",
    "advocates chamber",
    "digital visiting card for advocates",
    "Bar Council Rule 36 website",
    "advocate QR code",
    "lawyer vCard India",
  ],
  alternates: {
    canonical: "https://mychamber.me/guides/advocate-chamber-digital-visiting-card",
  },
  openGraph: {
    title: "Advocate Digital Chamber & Rule 36 Visiting Card QR Guide",
    description:
      "How practicing advocates build a dignified, Rule 36 compliant digital chamber with printable desk QR codes and 1-tap contact saving.",
    url: "https://mychamber.me/guides/advocate-chamber-digital-visiting-card",
    type: "article",
    siteName: "My Chamber",
  },
};

const faqs = [
  {
    question: "Is a digital advocate chamber allowed under Bar Council of India Rule 36?",
    answer:
      "Yes. Under the proviso to Rule 36 (Chapter II, Part VI of the Bar Council of India Rules), advocates are permitted to furnish factual information such as their name, Bar Council enrollment number, educational qualifications, courts of practice, chamber address, and contact details on a website. My Chamber is structured specifically around these factual particulars without solicitation or advertising.",
  },
  {
    question: "Do I get a QR code for my physical visiting card and desk stand?",
    answer:
      "Yes. Every My Chamber profile automatically generates a free, high-resolution (1000×1200) print-ready QR code in SVG and PNG formats that you can print on visiting cards or place in an acrylic desk stand.",
  },
  {
    question: "What happens when a client scans my advocate chamber QR code?",
    answer:
      "Your verified profile opens immediately on their phone browser—no app download required. They can tap 'Save Contact (.vcf)' to store your name, number, email, and chamber address directly into their phonebook, open Google Maps to your office, or start a WhatsApp consultation.",
  },
];

export default function AdvocateDigitalChamberGuidePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Advocate Digital Chamber & Rule 36 Visiting Card QR Guide",
    description:
      "Guide for Indian advocates on building a Bar Council Rule 36 compliant digital chamber with 1-tap vCard and printable visiting card QR codes.",
    author: {
      "@type": "Organization",
      name: "My Chamber",
      url: "https://mychamber.me",
    },
    publisher: {
      "@type": "Organization",
      name: "My Chamber",
      url: "https://mychamber.me",
    },
    mainEntityOfPage:
      "https://mychamber.me/guides/advocate-chamber-digital-visiting-card",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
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
            Rule 36 &amp; Digital Chamber Guide
          </span>
        </div>

        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#163826] text-xs font-bold tracking-wide uppercase">
            <Scale className="w-4 h-4 text-[#163826]" />
            <span>Bar Council Compliant</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            Advocate Digital Chamber &amp; Rule 36 Visiting Card QR Guide
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Paper visiting cards get lost, and generic link-in-bio tools are built for influencers—not officers of the court. Here is how an{" "}
            <strong className="text-[#14231C]">Advocate Digital Chamber</strong> gives your practice a dignified, Bar Council compliant online identity.
          </p>
        </header>

        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-8 text-sm sm:text-base text-[#3F4D45] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              1. What Belongs on a Rule 36 Compliant Advocate Chamber?
            </h2>
            <p>
              The Bar Council of India strictly prohibits solicitation, touting, or self-laudatory advertising, while permitting advocates to share factual professional particulars. A well-structured digital chamber includes:
            </p>
            <ul className="space-y-2 pl-1">
              {[
                "Full Name with 'Adv.' prefix & State Bar Council Enrollment verification",
                "Designated Courts of Practice (Supreme Court, High Courts, Tribunals, District Courts)",
                "Practice Areas & Educational Qualifications (LL.B., LL.M., Alma Mater)",
                "Chamber / Office Address with Google Maps Directions & Consultation Hours",
                "Reported Judgment Citations & Verified Newspaper / Media Coverage",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#163826] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              2. Printable Desk QR &amp; 1-Tap vCard Save
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#14231C]">
                  <QrCode className="w-4 h-4 text-[#163826]" />
                  <span>1000×1200 Print-Ready QR</span>
                </div>
                <p className="text-xs sm:text-sm text-[#526057]">
                  Download your personalized SVG or PNG QR plaque directly from the My Chamber dashboard for acrylic desk stands, briefing folders, and paper visiting cards.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#14231C]">
                  <UserPlus className="w-4 h-4 text-[#163826]" />
                  <span>1-Tap Phonebook vCard (.vcf)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#526057]">
                  Clients and instructing counsel save your phone number, email, and chamber location straight to iPhone or Android Contacts in one tap—without manual typing errors.
                </p>
              </div>
            </div>
          </section>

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

        <section className="rounded-3xl bg-[#163826] p-8 sm:p-10 text-[#FAF7F2] text-center space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6D5B8] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>1 Advocate = 1 Verified Profile</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Launch Your Digital Chamber in 2 Minutes
          </h2>
          <div className="pt-2 flex items-center justify-center">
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
