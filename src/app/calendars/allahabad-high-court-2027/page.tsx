import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CalendarChamberStrip from "@/components/CalendarChamberStrip";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Download,
  Landmark,
  ShieldCheck,
  Sun,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Allahabad High Court Calendar 2027 (AHC PDF & Holiday List)",
  description:
    "Download the High Court of Judicature at Allahabad Calendar 2027 PDF (AHC Calendar 2027). View all 21 listed holidays, June 2027 Summer Vacation, Winter Holidays, Allahabad & Lucknow local holidays.",
  keywords: [
    "AHC calendar 2027",
    "Allahabad High Court Calendar 2027",
    "Allahabad High Court Calendar 2027 PDF",
    "Allahabad High Court holiday list 2027",
    "Allahabad High Court summer vacation 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/allahabad-high-court-2027",
  },
  openGraph: {
    title: "Allahabad High Court Calendar 2027 (AHC PDF & Holiday List)",
    description:
      "Complete 2027 holiday list for High Court of Judicature at Allahabad (including Lucknow Bench local holidays), Summer & Winter Vacations, and printable A4 PDF.",
    url: "https://mychamber.me/calendars/allahabad-high-court-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const holidays = [
  { sno: 1, name: "New Year's Day", date: "January 01, 2027", day: "Friday", days: 1 },
  { sno: 2, name: "Makar Sankranti", date: "January 14, 2027", day: "Thursday", days: 1 },
  { sno: 3, name: "Republic Day", date: "January 26, 2027", day: "Tuesday", days: 1 },
  { sno: 4, name: "Basant Panchami", date: "February 11, 2027", day: "Thursday", days: 1 },
  { sno: 5, name: "Mahashivratri", date: "March 06, 2027", day: "Saturday", days: 1 },
  { sno: 6, name: "*Id-ul-Fitra", date: "March 10, 2027", day: "Wednesday", days: 1 },
  { sno: 7, name: "Holi Holidays", date: "March 20 to 23, 2027", day: "Saturday to Tuesday", days: 4 },
  { sno: 8, name: "Ambedkar Jayanti", date: "April 14, 2027", day: "Wednesday", days: 1 },
  { sno: 9, name: "Ram Navami", date: "April 15, 2027", day: "Thursday", days: 1 },
  { sno: 10, name: "*Id-ul-Zuha", date: "May 17, 2027", day: "Monday", days: 1 },
  { sno: 11, name: "Summer Vacation", date: "June 01 to 30, 2027", day: "Tuesday to Wednesday", days: 30 },
  { sno: 12, name: "*Moharram", date: "June 16, 2027", day: "Wednesday", days: 1 },
  { sno: 13, name: "Independence Day", date: "August 15, 2027", day: "Sunday", days: 1 },
  { sno: 14, name: "*Barawafat", date: "August 16, 2027", day: "Monday", days: 1 },
  { sno: 15, name: "Raksha Bandhan", date: "August 17, 2027", day: "Tuesday", days: 1 },
  { sno: 16, name: "Janmashtami", date: "August 25, 2027", day: "Wednesday", days: 1 },
  { sno: 17, name: "Gandhi Jayanti", date: "October 02, 2027", day: "Saturday", days: 1 },
  { sno: 18, name: "Dashehra Holidays", date: "October 07 to 10, 2027", day: "Thursday to Sunday", days: 4 },
  { sno: 19, name: "Deepawali Holidays", date: "October 25 to 31, 2027", day: "Monday to Sunday", days: 7 },
  { sno: 20, name: "Guru Nanak Jayanti & Kartik Purnima", date: "November 14, 2027", day: "Sunday", days: 1 },
  { sno: 21, name: "Winter Holidays", date: "December 25 to 31, 2027", day: "Saturday to Friday", days: 7 },
];

const faqs = [
  {
    question: "When is Allahabad High Court Summer Vacation 2027?",
    answer:
      "According to the official Allahabad High Court Calendar 2027, Summer Vacation runs for 30 days from Tuesday, June 01, 2027 to Wednesday, June 30, 2027.",
  },
  {
    question: "Which are the local holidays for Allahabad and Lucknow Bench in 2027?",
    answer:
      "Saturday, February 06, 2027 (Mauni Amavasya) is a local holiday only for Allahabad. Tuesday, May 25, 2027 (Mahavir-Ji-Ka-Mela) is a local holiday only for the Lucknow Bench. Fridays falling on January 15, February 12, and April 16, 2027 are holidays for both Allahabad and Lucknow.",
  },
];

export default function AllahabadHighCourtCalendar2027Page() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 pb-20 space-y-8">
        <div>
          <Link
            href="/calendars"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#526057] hover:text-[#14231C] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Court Calendars</span>
          </Link>
        </div>

        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#163826] text-xs font-bold tracking-wide uppercase">
            <Landmark className="w-4 h-4 text-[#163826]" />
            <span>Prayagraj &amp; Lucknow • AHC 2027</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            High Court of Judicature at Allahabad — Calendar 2027 (AHC PDF)
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 High Court calendar for Prayagraj &amp; Lucknow Bench with Samvat 2084 / Saka 1949 / Hijri 1449 dates, Summer &amp; Winter Vacations, local holidays, and 2028 mini-calendar in a crisp A4 landscape PDF.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/allahabad-high-court-calendar-2027.pdf"
              download="Allahabad-High-Court-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/allahabad-high-court-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="Allahabad High Court" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>Vacations &amp; Major Breaks</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-[#14231C]">Holi Holidays:</strong> March 20 – 23, 2027 (4 days)</li>
              <li><strong className="text-[#14231C]">Summer Vacation:</strong> June 01 – 30, 2027 (30 days)</li>
              <li><strong className="text-[#14231C]">Dashehra Holidays:</strong> Oct 07 – 10, 2027 (4 days)</li>
              <li><strong className="text-[#14231C]">Deepawali Holidays:</strong> Oct 25 – 31, 2027 (7 days)</li>
              <li><strong className="text-[#14231C]">Winter Holidays:</strong> Dec 25 – 31, 2027 (7 days)</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Allahabad &amp; Lucknow Local Holidays</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-purple-700">Feb 06, 2027:</strong> Mauni Amavasya (Allahabad only)</li>
              <li><strong className="text-cyan-700">May 25, 2027:</strong> Mahavir-Ji-Ka-Mela (Lucknow Bench only)</li>
              <li><strong className="text-[#14231C]">Jan 15, Feb 12 &amp; Apr 16:</strong> Holidays for both Allahabad &amp; Lucknow</li>
            </ul>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              List of Holidays During 2027
            </h2>
            <span className="text-xs font-bold text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              21 Listed Holidays
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#E7E0D5] text-[#526057] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">Sl.</th>
                  <th className="py-2.5 px-3">Name of Holiday</th>
                  <th className="py-2.5 px-3">Dates on Which They Fall</th>
                  <th className="py-2.5 px-3">Days of the Week</th>
                  <th className="py-2.5 px-3 text-center">Days</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h) => (
                  <tr key={h.sno} className="border-b border-[#F2EDE4] hover:bg-[#FAF8F5]">
                    <td className="py-2 px-3 font-mono text-[#6B7870]">{h.sno}.</td>
                    <td className="py-2 px-3 font-semibold text-[#14231C]">{h.name}</td>
                    <td className="py-2 px-3 font-bold text-[#163826]">{h.date}</td>
                    <td className="py-2 px-3 text-[#526057]">{h.day}</td>
                    <td className="py-2 px-3 text-center font-mono font-bold text-[#14231C]">{h.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <h2 className="text-xl font-extrabold text-[#14231C]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-1">
                <h3 className="font-bold text-[#14231C] text-sm">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#163826] p-8 sm:p-10 text-[#FAF7F2] text-center space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6D5B8] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Practicing at Allahabad High Court?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Claim Your Free Digital Chamber
          </h2>
          <p className="text-sm text-[#D4DFD8] max-w-xl mx-auto">
            Get your verified <span className="font-mono text-[#E6D5B8]">mychamber.me/yourname</span> profile with Bar Council badge, 1-tap phonebook vCard, and printable visiting card QR code.
          </p>
          <div className="pt-2">
            <Link
              href="/login?tab=signup"
              className="inline-flex items-center gap-2 bg-[#E6D5B8] hover:bg-[#d8c5a4] text-[#14231C] font-black text-sm px-8 py-3.5 rounded-full shadow transition-all"
            >
              <span>Claim Free Chamber</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
