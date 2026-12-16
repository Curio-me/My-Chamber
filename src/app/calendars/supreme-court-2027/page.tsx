import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CalendarChamberStrip from "@/components/CalendarChamberStrip";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Download,
  Scale,
  ShieldCheck,
  Sun,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Supreme Court of India Calendar 2027 (PDF & Holiday List)",
  description:
    "Download the Supreme Court of India Calendar 2027 PDF. View all 2027 Supreme Court holidays, Partial Court Working Days (31 May – 10 July), Christmas & New Year Registry closure, and printable A4 landscape PDF.",
  keywords: [
    "Supreme Court of India Calendar 2027",
    "Supreme Court Calendar 2027 PDF",
    "Supreme Court holiday list 2027",
    "Supreme Court partial court working days 2027",
    "Supreme Court summer vacation 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/supreme-court-2027",
  },
  openGraph: {
    title: "Supreme Court of India Calendar 2027 (PDF & Holiday List)",
    description:
      "Complete 2027 Supreme Court of India holiday list, Partial Court Working Days schedule, and printable A4 landscape PDF.",
    url: "https://mychamber.me/calendars/supreme-court-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const holidays = [
  { name: "New Year Holiday", date: "January 1", day: "Friday" },
  { name: "Makar Sankranti / Magh Bihu", date: "January 14", day: "Thursday" },
  { name: "Pongal / Guru Gobind Singh’s Birthday", date: "January 15", day: "Friday" },
  { name: "Republic Day", date: "January 26", day: "Tuesday" },
  { name: "Id-ul-Fitr", date: "March 10", day: "Wednesday" },
  { name: "Local Holiday", date: "March 11", day: "Thursday" },
  { name: "Holi Holidays & Good Friday", date: "March 22 to March 27", day: "Monday to Saturday" },
  { name: "Ram Navami", date: "April 15", day: "Thursday" },
  { name: "Local Holiday", date: "April 16", day: "Friday" },
  { name: "Mahavir Jayanti", date: "April 19", day: "Monday" },
  { name: "Id-ul-Zuha (Bakrid)", date: "May 17", day: "Monday" },
  { name: "Budha Purnima", date: "May 20", day: "Thursday" },
  { name: "Muharram", date: "June 16", day: "Wednesday" },
  { name: "Local Holiday", date: "August 16", day: "Monday" },
  { name: "Raksha Bandhan", date: "August 17", day: "Tuesday" },
  { name: "Janmashtami", date: "August 25", day: "Wednesday" },
  { name: "Mahatma Gandhi’s Birthday", date: "October 2", day: "Saturday" },
  { name: "Dussehra Holidays", date: "October 4 to October 9", day: "Monday to Saturday" },
  { name: "Diwali Holidays", date: "October 26 to October 30", day: "Tuesday to Saturday" },
  { name: "Christmas & New Year Holidays", date: "December 20 to January 1, 2028", day: "Monday to Saturday" },
];

const faqs = [
  {
    question: "When are Partial Court Working Days in the Supreme Court of India in 2027?",
    answer:
      "Partial Court working days commence on Monday, 31st May 2027, and Full Court working days resume from Monday, 12th July 2027. The Registry functions throughout partial Court working days except Saturdays, Sundays, and Holidays, and will remain open on the last Saturday (10th July 2027).",
  },
  {
    question: "When is the Supreme Court Registry closed for Christmas & New Year 2027–28?",
    answer:
      "Christmas & New Year Holidays run from Monday, 20th December 2027 to Saturday, 1st January 2028, and the Registry remains closed from Saturday, 25th December 2027 to Saturday, 1st January 2028 (both days inclusive).",
  },
];

export default function SupremeCourtCalendar2027Page() {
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
            <Scale className="w-4 h-4 text-[#163826]" />
            <span>New Delhi • 2027 Calendar</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            Supreme Court of India — Calendar 2027 (PDF &amp; Holiday List)
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 Supreme Court of India calendar with Full Court Working Days, Partial Court Working Days (May 31 – July 10), major festival breaks, and Registry closure dates in a single-page A4 landscape PDF.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/supreme-court-of-india-calendar-2027.pdf"
              download="Supreme-Court-of-India-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/supreme-court-of-india-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="the Supreme Court" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>Partial Court Working Days</span>
            </div>
            <h2 className="text-lg font-extrabold text-[#14231C]">
              31 May – 10 July 2027
            </h2>
            <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">
              Full Court working days resume on Monday, 12th July 2027. Registry remains open on Saturday, 10th July 2027.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Major Court Breaks 2027</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-[#14231C]">Holi &amp; Good Friday:</strong> 22 – 27 March</li>
              <li><strong className="text-[#14231C]">Dussehra:</strong> 4 – 9 October</li>
              <li><strong className="text-[#14231C]">Diwali:</strong> 26 – 30 October</li>
              <li><strong className="text-[#14231C]">Christmas &amp; New Year:</strong> 20 Dec – 1 Jan 2028</li>
            </ul>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              Supreme Court Holidays (2027)
            </h2>
            <span className="text-xs font-bold text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              Official Schedule
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#E7E0D5] text-[#526057] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">Name of Holiday</th>
                  <th className="py-2.5 px-3">Month &amp; Date</th>
                  <th className="py-2.5 px-3">Days of the Week</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h) => (
                  <tr key={h.name} className="border-b border-[#F2EDE4] hover:bg-[#FAF8F5]">
                    <td className="py-2.5 px-3 font-semibold text-[#14231C]">{h.name}</td>
                    <td className="py-2.5 px-3 font-bold text-[#163826]">{h.date}</td>
                    <td className="py-2.5 px-3 text-[#526057]">{h.day}</td>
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
            <span>Practicing at the Supreme Court of India?</span>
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
