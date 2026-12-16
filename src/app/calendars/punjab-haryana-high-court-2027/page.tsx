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
  title: "Punjab & Haryana High Court Calendar 2027 (PDF & Holiday List)",
  description:
    "Download the High Court of Punjab & Haryana at Chandigarh Calendar 2027 PDF. View all 26 gazetted & local holidays, June 2027 Summer Vacation dates, and Court working Saturdays.",
  keywords: [
    "Punjab and Haryana High Court Calendar 2027",
    "Punjab and Haryana High Court Calendar 2027 PDF",
    "PHHC holiday list 2027",
    "Punjab and Haryana High Court summer vacation 2027",
    "Punjab and Haryana High Court working Saturdays 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/punjab-haryana-high-court-2027",
  },
  openGraph: {
    title: "Punjab & Haryana High Court Calendar 2027 (PDF & Holiday List)",
    description:
      "Complete 2027 holiday list, summer vacation dates, court working Saturdays, and printable A4 PDF for the High Court of Punjab & Haryana at Chandigarh.",
    url: "https://mychamber.me/calendars/punjab-haryana-high-court-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const holidays = [
  { sno: 1, name: "Birthday of Sri Guru Gobind Singh Ji", month: "January", date: "15", day: "Friday", red: false },
  { sno: 2, name: "Republic Day", month: "January", date: "26", day: "Tuesday", red: false },
  { sno: 3, name: "Birthday of Sri Guru Ravi Dass Ji", month: "February", date: "20", day: "Saturday", red: true },
  { sno: 4, name: "Maha Shivratri", month: "March", date: "06", day: "Saturday", red: true },
  { sno: 5, name: "Id-u'l-Fitr", month: "March", date: "10", day: "Wednesday", red: false },
  { sno: 6, name: "Holi", month: "March", date: "22", day: "Monday", red: false },
  { sno: 7, name: "Hola", month: "March", date: "23", day: "Tuesday", red: false },
  { sno: 8, name: "Good Friday", month: "March", date: "26", day: "Friday", red: false },
  { sno: 9, name: "Baisakhi / Dr. Ambedkar's Jayanti", month: "April", date: "14", day: "Wednesday", red: false },
  { sno: 10, name: "Ram Navami", month: "April", date: "15", day: "Thursday", red: false },
  { sno: 11, name: "Mahavir Jayanti", month: "April", date: "19", day: "Monday", red: false },
  { sno: 12, name: "Id-ul-Zuha (Bakrid)", month: "May", date: "17", day: "Monday", red: false },
  { sno: 13, name: "Martyrdom Day of Sri Guru Arjan Dev Ji", month: "June", date: "08", day: "Tuesday", red: false },
  { sno: 14, name: "Independence Day", month: "August", date: "15", day: "Sunday", red: true },
  { sno: 15, name: "Raksha Bandhan", month: "August", date: "17", day: "Tuesday", red: false },
  { sno: 16, name: "Sri Krishan Janmashtami", month: "August", date: "25", day: "Wednesday", red: false },
  { sno: 17, name: "Mahatma Gandhi's Jayanti", month: "October", date: "02", day: "Saturday", red: true },
  { sno: 18, name: "Dussehra", month: "October", date: "09", day: "Saturday", red: true },
  { sno: 19, name: "Maharishi Valmiki Jayanti", month: "October", date: "15", day: "Friday", red: false },
  { sno: 20, name: "Diwali", month: "October", date: "29", day: "Friday", red: false },
  { sno: 21, name: "Birthday of Sri Guru Nanak Dev Ji", month: "November", date: "14", day: "Sunday", red: true },
  { sno: 22, name: "Martyrdom Day of Sri Guru Teg Bahadur Ji", month: "December", date: "03", day: "Friday", red: false },
  { sno: 23, name: "Christmas", month: "December", date: "25", day: "Saturday", red: true },
  { sno: 24, name: "Jor Mela Fatehgarh Sahib", month: "December", date: "26", day: "Sunday", red: true },
  { sno: 25, name: "Jor Mela Fatehgarh Sahib", month: "December", date: "27", day: "Monday", red: false },
  { sno: 26, name: "Jor Mela Fatehgarh Sahib", month: "December", date: "28", day: "Tuesday", red: false },
];

const workingSaturdays = [
  { date: "January 30, 2027", note: "Court Working Saturday" },
  { date: "April 24, 2027", note: "Court Working Saturday (4th Saturday exception)" },
  { date: "July 03, 2027", note: "Court Working Saturday" },
  { date: "August 21, 2027", note: "Court Working Saturday" },
];

const faqs = [
  {
    question: "When is Summer Vacation 2027 in Punjab and Haryana High Court?",
    answer:
      "According to the High Court of Punjab & Haryana Calendar 2027, Summer Vacation runs across June 2027 (June 1 to June 30, 2027).",
  },
  {
    question: "Which Saturdays are Court Working Saturdays in 2027?",
    answer:
      "The four Court Working Saturdays marked in 2027 are January 30, April 24 (an exception to the 4th Saturday holiday rule), July 03, and August 21, 2027.",
  },
  {
    question: "Can I download a printable A4 PDF of the 2027 Calendar?",
    answer:
      "Yes. Click the 'Download Printable 2027 PDF' button on this page to download a single-page A4 PDF containing the full 12-month grid, all 26 holidays, Summer Vacation box, and Working Saturday markers.",
  },
];

export default function PhhcCalendar2027Page() {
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

        {/* Header */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E0D5] shadow-sm space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#163826] text-xs font-bold tracking-wide uppercase">
            <Landmark className="w-4 h-4 text-[#163826]" />
            <span>Chandigarh • 2027 Calendar</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            High Court of Punjab &amp; Haryana at Chandigarh — Calendar 2027
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 holiday list, June Summer Vacation schedule, and Court Working Saturdays, formatted into a crisp single-page A4 PDF for chambers and WhatsApp sharing.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/punjab-haryana-high-court-calendar-2027.pdf"
              download="Punjab-Haryana-High-Court-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/punjab-haryana-high-court-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="Punjab & Haryana High Court" />

        {/* Key Highlights: Summer Vacation & Working Saturdays */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>Summer Vacation 2027</span>
            </div>
            <h2 className="text-lg font-extrabold text-[#14231C]">
              June 01 – June 30, 2027
            </h2>
            <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">
              Marked in the Red Colour Box on the 2027 calendar. Additional court break weeks shown in red on the official grid include{" "}
              <strong className="text-[#14231C]">March 21–28</strong>,{" "}
              <strong className="text-[#14231C]">October 23–31 (Diwali Break)</strong>, and{" "}
              <strong className="text-[#14231C]">December 25–31 (Winter Break)</strong>.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Court Working Saturdays</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#14231C] font-semibold">
              {workingSaturdays.map((ws) => (
                <li key={ws.date} className="flex items-center justify-between gap-2 border-b border-[#F2EDE4] pb-1 last:border-0 last:pb-0">
                  <span>{ws.date}</span>
                  <span className="text-[11px] font-medium text-[#526057]">{ws.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Holiday Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              List of Holidays (2027)
            </h2>
            <span className="text-xs font-bold text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              26 Listed Holidays
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#E7E0D5] text-[#526057] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">S.No.</th>
                  <th className="py-2.5 px-3">Name of the Holiday</th>
                  <th className="py-2.5 px-3">Month</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Day</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h) => (
                  <tr key={h.sno} className="border-b border-[#F2EDE4] hover:bg-[#FAF8F5]">
                    <td className="py-2.5 px-3 font-mono text-[#6B7870]">{h.sno}.</td>
                    <td className="py-2.5 px-3 font-semibold text-[#14231C]">{h.name}</td>
                    <td className="py-2.5 px-3 text-[#526057]">{h.month}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-[#14231C]">{h.date}</td>
                    <td className={`py-2.5 px-3 font-semibold ${h.red ? "text-rose-700" : "text-[#526057]"}`}>
                      {h.day}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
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

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-[#163826] p-8 sm:p-10 text-[#FAF7F2] text-center space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6D5B8] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Practicing at Punjab &amp; Haryana High Court?</span>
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
