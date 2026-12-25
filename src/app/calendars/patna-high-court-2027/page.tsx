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
  title: "Patna High Court Calendar 2027 (PDF & Holiday List)",
  description:
    "Download the Patna High Court Calendar 2027 PDF. View the complete 2027 Holiday List, Annual Vacation (May 24 – June 20), Durga Puja & Chhath holidays, Half-Day & Restricted Holidays, and Court Working Saturdays.",
  keywords: [
    "Patna High Court Calendar 2027",
    "Patna High Court Calendar 2027 PDF",
    "Patna High Court holiday list 2027",
    "Patna High Court 2027 calendar",
    "Patna High Court annual vacation 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/patna-high-court-2027",
  },
  openGraph: {
    title: "Patna High Court Calendar 2027 (PDF & Holiday List)",
    description:
      "Complete 2027 Patna High Court holiday schedule, Annual Vacation dates, Half-Day & Restricted Holidays, Court Working Saturdays, and printable A4 PDF.",
    url: "https://mychamber.me/calendars/patna-high-court-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const holidays = [
  { name: "New Year's Day", hc: "Jan. 01", sc: "Jan. 01" },
  { name: "Uttarayan Paush or Makar Sankranti", hc: "Jan. 14", sc: "Jan. 14" },
  { name: "Birthday of Guru Govind Singhjee Maharaj", hc: "Jan. 15", sc: "Jan. 15" },
  { name: "Republic Day", hc: "Jan. 26", sc: "Jan. 26" },
  { name: "Vasant Panchami", hc: "Feb. 11", sc: "—" },
  { name: "Sant Ravidas Jayanti", hc: "Feb. 12", sc: "—" },
  { name: "Maha Shivratri", hc: "Mar. 06", sc: "—" },
  { name: "Id-ul-Fitr*", hc: "Mar. 10 to 11", sc: "Mar. 10" },
  { name: "Local Holiday", hc: "Mar. 12", sc: "Mar. 11" },
  { name: "Holi", hc: "Mar. 22 to 26", sc: "Mar. 22 to Mar. 27" },
  { name: "Good Friday", hc: "Mar. 26", sc: "—" },
  { name: "Chaitra Sankranti", hc: "Apr. 14", sc: "—" },
  { name: "Birthday of Dr. B.R. Ambedkar", hc: "Apr. 14", sc: "—" },
  { name: "Sri Ram Navami", hc: "Apr. 15", sc: "Apr. 15" },
  { name: "Local Holiday", hc: "—", sc: "Apr. 16" },
  { name: "Mahavir Jayanti", hc: "—", sc: "Apr. 19" },
  { name: "Eid-Uz-Zoha*", hc: "May 17 to 18", sc: "May 17" },
  { name: "Buddha Purnima", hc: "May 20", sc: "May 20" },
  { name: "Annual Vacation", hc: "May 24 to June 20", sc: "—" },
  { name: "Partial Court Working Days", hc: "—", sc: "May 31 to July 11" },
  { name: "Muharram*", hc: "June 16", sc: "June 16" },
  { name: "Independence Day", hc: "Aug. 15", sc: "—" },
  { name: "Fatiha-Dwaz-Dahum*", hc: "Aug. 15", sc: "—" },
  { name: "Local Holiday", hc: "—", sc: "Aug. 16" },
  { name: "Raksha Bandhan", hc: "Aug. 17", sc: "Aug. 17" },
  { name: "Sri Krishna Janmashtami", hc: "Aug. 25", sc: "Aug. 25" },
  { name: "Ganesh Chaturthi", hc: "Sep. 04", sc: "—" },
  { name: "Kalash Sthapan", hc: "Oct. 01", sc: "—" },
  { name: "Birthday of Mahatma Gandhi", hc: "Oct. 02", sc: "Oct. 02" },
  { name: "Durga Puja Holidays", hc: "Oct. 04 to 11", sc: "Oct. 04 to 09" },
  { name: "Diwali, Dawat Puja & Chhath", hc: "Oct. 28 to Nov. 06", sc: "Oct. 26 to 30" },
  { name: "Birthday of Guru Nanak Devjee", hc: "Nov. 14", sc: "—" },
  { name: "Christmas Holidays", hc: "Dec. 25 to 31", sc: "Dec. 20 to 31" },
];

const workingSaturdays = [
  "January 30, 2027",
  "February 20, 2027",
  "March 20, 2027",
  "April 17, 2027",
  "May 15, 2027",
  "August 21, 2027",
  "September 18, 2027",
  "October 16, 2027",
];

const faqs = [
  {
    question: "When is Patna High Court Annual Vacation 2027?",
    answer:
      "The Patna High Court Annual (Summer) Vacation in 2027 runs from Monday, May 24 to Sunday, June 20, 2027.",
  },
  {
    question: "When are Durga Puja and Chhath Puja holidays in Patna High Court in 2027?",
    answer:
      "Durga Puja Holidays run from October 04 to October 11, 2027 (with Kalash Sthapan on October 01 and Gandhi Jayanti on October 02). Diwali, Dawat Puja & Chhath Holidays run from October 28 to November 06, 2027.",
  },
  {
    question: "Which Saturdays are Court Working Days in Patna High Court in 2027?",
    answer:
      "While 2nd and 4th Saturdays are closed, the Court Working Saturdays marked with '#' are January 30, February 20, March 20, April 17, May 15, August 21, September 18, and October 16, 2027.",
  },
];

export default function PatnaHighCourtCalendar2027Page() {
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
            <span>Patna, Bihar • 2027 Calendar</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            Patna High Court — Calendar 2027 (PDF &amp; Holiday List)
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 Patna High Court holiday list (alongside Supreme Court dates), Annual Vacation, Durga Puja &amp; Chhath breaks, Half-Day &amp; Restricted Holidays, and Court Working Saturdays in a single-page A4 landscape PDF.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/patna-high-court-calendar-2027.pdf"
              download="Patna-High-Court-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/patna-high-court-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="Patna High Court" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>Major Vacations &amp; Breaks 2027</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-[#14231C]">Holi:</strong> March 22 – 26, 2027</li>
              <li><strong className="text-[#14231C]">Annual Vacation:</strong> May 24 – June 20, 2027</li>
              <li><strong className="text-[#14231C]">Durga Puja:</strong> October 04 – 11, 2027</li>
              <li><strong className="text-[#14231C]">Diwali, Dawat Puja &amp; Chhath:</strong> Oct 28 – Nov 06, 2027</li>
              <li><strong className="text-[#14231C]">Christmas Holidays:</strong> December 25 – 31, 2027</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Court Working Saturdays (#)</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {workingSaturdays.map((dt) => (
                <span
                  key={dt}
                  className="px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#EBE4D8] text-xs font-semibold text-[#14231C]"
                >
                  {dt}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              List of Holidays for 2027
            </h2>
            <span className="text-xs font-bold text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              High Court &amp; Supreme Court Dates
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#E7E0D5] text-[#526057] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">Holidays</th>
                  <th className="py-2.5 px-3">Patna High Court</th>
                  <th className="py-2.5 px-3">Supreme Court</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h, i) => (
                  <tr key={`${h.name}-${i}`} className="border-b border-[#F2EDE4] hover:bg-[#FAF8F5]">
                    <td className="py-2 px-3 font-semibold text-[#14231C]">{h.name}</td>
                    <td className="py-2 px-3 font-bold text-[#163826]">{h.hc}</td>
                    <td className="py-2 px-3 text-[#526057]">{h.sc}</td>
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
            <span>Practicing at Patna High Court?</span>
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
