import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  Landmark,
  MapPin,
  QrCode,
  Scale,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How to Get a Chamber in District Court & High Court in India",
  description:
    "Complete guide on how to get an advocate chamber in District Court, High Court, and Supreme Court in India: Bar Association eligibility, Vakalatnama proof, allotment process, and free digital chamber setup.",
  keywords: [
    "how to get chamber in district court",
    "how to get chamber in court",
    "advocate chamber allotment",
    "advocate chamber",
    "high court chamber allotment",
    "bar association chamber application",
    "digital advocate chamber",
  ],
  alternates: {
    canonical: "https://mychamber.me/guides/how-to-get-chamber-in-court",
  },
  openGraph: {
    title: "How to Get a Chamber in District Court & High Court in India",
    description:
      "Eligibility, documents, Bar Association allotment rules, and how to set up a verified digital advocate chamber immediately.",
    url: "https://mychamber.me/guides/how-to-get-chamber-in-court",
    type: "article",
    siteName: "My Chamber",
  },
};

const faqs = [
  {
    question: "How do I apply for a chamber in a District Court in India?",
    answer:
      "First, become a regular member of that District Court's Bar Association. When the Chamber Allotment Committee invites applications, submit the prescribed form along with your State Bar Council enrollment certificate, Certificate of Practice (AIBE), Bar Association membership receipt, proof of active court appearances (Vakalatnamas or order sheets), and a non-allotment affidavit.",
  },
  {
    question: "Can a newly enrolled advocate get an individual chamber in court?",
    answer:
      "In most District Courts and High Courts, individual chambers are allotted strictly by seniority and years of active practice (often 3 to 7+ years depending on the Bar). Newly enrolled advocates usually join a senior's chamber, apply for a shared/half chamber, or use Bar Library / Bar Room seating until their seniority matures.",
  },
  {
    question: "How is High Court or Supreme Court chamber allotment different?",
    answer:
      "High Courts follow their respective High Court Bar Association or Registry Chamber Allotment Rules, requiring sustained High Court appearances. In the Supreme Court of India, Lawyers' Chambers are allotted primarily to Advocates-on-Record (AoRs) and Senior Advocates under the Supreme Court Lawyers' Chambers Allotment Rules.",
  },
  {
    question: "What can I use for client meetings and visiting cards while waiting for a court chamber?",
    answer:
      "While waiting on a physical chamber waitlist, you can create a free verified Digital Chamber at mychamber.me/yourname. It displays your Bar Council credentials, courts of practice, home/office consultation address with Google Maps directions, 1-tap phonebook vCard, and a printable QR code for your visiting cards.",
  },
];

export default function HowToGetChamberInCourtPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Get a Chamber in District Court & High Court in India",
    description:
      "Step-by-step guide on advocate chamber allotment in Indian District Courts, High Courts, and the Supreme Court, including required documents and digital chamber setup.",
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
    mainEntityOfPage: "https://mychamber.me/guides/how-to-get-chamber-in-court",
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
            Bar Practice &amp; Infrastructure Guide
          </span>
        </div>

        {/* Hero Card */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#163826] text-xs font-bold tracking-wide uppercase">
            <Building2 className="w-4 h-4 text-[#163826]" />
            <span>Chamber Allotment Guide</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            How to Get a Chamber in District Court &amp; High Court in India
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Getting an allotted advocate chamber inside a District Court or High Court complex requires Bar Association membership, proof of active practice, and seniority. Here is the complete step-by-step process—plus how to establish a verified{" "}
            <strong className="text-[#14231C]">digital advocate chamber</strong> while you practice or wait on the allotment list.
          </p>
        </header>

        {/* Article Body */}
        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-9 text-sm sm:text-base text-[#3F4D45] leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#163826] text-[#FAF7F2] text-xs font-extrabold flex items-center justify-center shrink-0">
                1
              </span>
              <span>District Court Chamber Allotment Process</span>
            </h2>
            <p>
              In India, physical chambers in District &amp; Sessions Court complexes are managed jointly by the{" "}
              <strong className="text-[#14231C]">District Bar Association</strong> and the{" "}
              <strong className="text-[#14231C]">District Judge / Chamber Allotment Committee</strong>. While exact rules vary by state and court complex, almost every District Court follows these stages:
            </p>
            <ul className="space-y-2.5 pl-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#163826] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#14231C]">Enroll with the State Bar Council &amp; Clear AIBE:</strong> You must hold a valid State Bar Council enrollment number and a Certificate of Practice (CoP).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#163826] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#14231C]">Join the Local District Bar Association:</strong> Become a regular, dues-paid member of the Bar Association where you seek a chamber. Most committees require a minimum period of continuous membership (often 2–5 years) before allotment.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#163826] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#14231C]">Watch for the Allotment Notice:</strong> Chambers are allotted when new blocks are constructed or when existing chambers fall vacant due to retirement, elevation, or non-use. Applications open via official Bar Association circulars.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#163826] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#14231C]">Seniority &amp; Sharing Options:</strong> Because physical space is limited, committees prioritize senior regular practitioners. Many Bar Associations allot{" "}
                  <strong className="text-[#14231C]">half-chambers / shared chambers</strong> (2 to 4 advocates per room) to accommodate more members.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#163826] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#14231C]">License Fee &amp; Security Deposit:</strong> Once allotted, the advocate pays a refundable security deposit and a nominal monthly license/maintenance fee. Chambers are non-transferable and cannot be sublet.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#163826] text-[#FAF7F2] text-xs font-extrabold flex items-center justify-center shrink-0">
                2
              </span>
              <span>Documents Required for Court Chamber Application</span>
            </h2>
            <p>
              Keep a verified folder of these documents ready before applying to your Bar Association&apos;s Chamber Allotment Committee:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "State Bar Council Enrollment Certificate & ID Card",
                "AIBE Certificate of Practice (CoP)",
                "Bar Association Membership ID & No-Dues Receipt",
                "Proof of Active Practice (Vakalatnamas, Cause Lists, or Certified Orders from the past 2–5 years)",
                "Notarized Affidavit confirming you (and your spouse, under some Bar rules) hold no other chamber in that court complex",
                "Passport-size photographs & Aadhaar / Address Proof",
              ].map((doc) => (
                <div
                  key={doc}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] text-xs sm:text-sm font-medium text-[#14231C]"
                >
                  <FileText className="w-4 h-4 text-[#163826] mt-0.5 shrink-0" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-3 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#163826] text-[#FAF7F2] text-xs font-extrabold flex items-center justify-center shrink-0">
                3
              </span>
              <span>High Court &amp; Supreme Court Chamber Rules</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#14231C]">
                  <Landmark className="w-4 h-4 text-[#163826]" />
                  <span>State High Courts</span>
                </div>
                <p className="text-xs sm:text-sm text-[#526057]">
                  High Court Bar Associations (such as Delhi, Bombay, Punjab &amp; Haryana, Allahabad, or Madras) maintain separate chamber blocks governed by the High Court Registry and Bar Executive Committee. Applicants typically need regular High Court appearances and must not hold a chamber elsewhere in the same complex.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#14231C]">
                  <Scale className="w-4 h-4 text-[#163826]" />
                  <span>Supreme Court of India</span>
                </div>
                <p className="text-xs sm:text-sm text-[#526057]">
                  Under the Supreme Court Lawyers&apos; Chambers Allotment Rules, chambers in the Supreme Court premises are primarily allotted to practicing{" "}
                  <strong className="text-[#14231C]">Advocates-on-Record (AoR)</strong> and{" "}
                  <strong className="text-[#14231C]">Senior Advocates</strong> based on seniority and minimum annual filings.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Digital Chamber */}
          <section className="space-y-3 pt-4 border-t border-[#F0ECE4]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#163826] text-[#FAF7F2] text-xs font-extrabold flex items-center justify-center shrink-0">
                4
              </span>
              <span>While Waiting for Allotment: Set Up Your Digital Advocate Chamber</span>
            </h2>
            <p>
              Physical chamber waitlists in busy District and High Courts often take years. Even if you currently work from a shared seat, a home office, or a private office near the court, clients and instructing counsel still need a{" "}
              <strong className="text-[#14231C]">single, credible chamber address</strong> to verify your credentials, save your number, and find your meeting location.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-[#EBF3ED]/60 border border-[#D5E5DA] space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-[#163826]" />
                <div className="font-bold text-[#14231C] text-sm">Verified Credentials</div>
                <p className="text-xs text-[#526057]">
                  Display your Bar Council enrollment, courts of practice, and Bar Association memberships cleanly.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#EBF3ED]/60 border border-[#D5E5DA] space-y-1.5">
                <MapPin className="w-5 h-5 text-[#163826]" />
                <div className="font-bold text-[#14231C] text-sm">Office &amp; Court Maps</div>
                <p className="text-xs text-[#526057]">
                  Update your chamber room number or private office Google Maps pin in seconds whenever you move.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#EBF3ED]/60 border border-[#D5E5DA] space-y-1.5">
                <QrCode className="w-5 h-5 text-[#163826]" />
                <div className="font-bold text-[#14231C] text-sm">Free Visiting Card QR</div>
                <p className="text-xs text-[#526057]">
                  Download a 1000×1200 print-ready QR code for your physical cards and acrylic desk stand—100% free.
                </p>
              </div>
            </div>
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
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Claim Your Free Digital Advocate Chamber Today
          </h2>
          <p className="text-sm text-[#D4DFD8] max-w-xl mx-auto">
            Create your permanent <span className="font-mono text-[#E6D5B8]">mychamber.me/yourname</span> profile in 2 minutes—free forever for practicing Indian advocates.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/login?tab=signup"
              className="inline-flex items-center gap-2 bg-[#E6D5B8] hover:bg-[#d8c5a4] text-[#14231C] font-black text-sm px-8 py-3.5 rounded-full shadow transition-all"
            >
              <span>Claim Your Chamber Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/rajavikrant"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-bold text-sm px-6 py-3.5 rounded-full border border-white/20 transition-colors"
            >
              <span>View Sample Chamber</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
