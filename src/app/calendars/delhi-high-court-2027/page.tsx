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
  title: "Delhi High Court & District Courts Calendar 2027 (PDF & Holiday List)",
  description:
    "Download the High Court of Delhi Calendar 2027 PDF. View all 37 holidays for Delhi High Court and Subordinate District Courts, Summer & Winter Vacation dates, and Court sitting Saturdays.",
  keywords: [
    "Delhi High Court Calendar 2027",
    "Delhi High Court Calendar 2027 PDF",
    "Delhi High Court holiday list 2027",
    "Delhi High Court summer vacation 2027",
    "Delhi District Court holiday list 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/delhi-high-court-2027",
  },
  openGraph: {
    title: "Delhi High Court Calendar 2027 (PDF & Holiday List)",
    description:
      "Complete 2027 holiday list for High Court of Delhi and Subordinate Courts, Summer & Winter Vacations, Court sitting Saturdays, and printable 2-page A4 PDF.",
    url: "https://mychamber.me/calendars/delhi-high-court-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const holidays = [
  { sno: 1, name: "New Year’s Day", date: "01.01.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 2, name: "Guru Gobind Singh’s Birthday", date: "15.01.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 3, name: "Republic Day", date: "26.01.27", day: "Tuesday", hc: "1", dc: "1" },
  { sno: 4, name: "Maha Shivaratri", date: "06.03.27", day: "Saturday", hc: "1", dc: "1" },
  { sno: 5, name: "Id-Ul-Fitr", date: "10.03.27", day: "Wednesday", hc: "1", dc: "1" },
  { sno: 6, name: "Holi", date: "23.03.27", day: "Tuesday", hc: "1", dc: "1" },
  { sno: 7, name: "Local Holiday", date: "24.03.27", day: "Wednesday", hc: "1", dc: "1" },
  { sno: 8, name: "Local Holiday", date: "25.03.27", day: "Thursday", hc: "1", dc: "-" },
  { sno: 9, name: "Good Friday", date: "26.03.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 10, name: "Ram Navami", date: "15.04.27", day: "Thursday", hc: "1", dc: "1" },
  { sno: 11, name: "Local Holiday", date: "16.04.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 12, name: "Local Holiday", date: "17.04.27", day: "Saturday", hc: "1", dc: "1" },
  { sno: 13, name: "Mahavir Jayanti", date: "19.04.27", day: "Monday", hc: "1", dc: "1" },
  { sno: 14, name: "Id-ul-Zuha (Bakrid)", date: "17.05.27", day: "Monday", hc: "1", dc: "1" },
  { sno: 15, name: "Budha Purnima", date: "20.05.27", day: "Thursday", hc: "1", dc: "1" },
  { sno: 16, name: "Muharram", date: "16.06.27", day: "Wednesday", hc: "-", dc: "-" },
  { sno: 17, name: "Independence Day", date: "15.08.27", day: "Sunday", hc: "-", dc: "-" },
  { sno: 18, name: "Milad-Un-Nabi Or Id-e-Milad (Prophet Mohammad’s Birthday)", date: "15.08.27", day: "Sunday", hc: "-", dc: "-" },
  { sno: 19, name: "Local Holiday", date: "16.08.27", day: "Monday", hc: "1", dc: "1" },
  { sno: 20, name: "Raksha Bandhan", date: "17.08.27", day: "Tuesday", hc: "1", dc: "1" },
  { sno: 21, name: "Janmashtami", date: "25.08.27", day: "Wednesday", hc: "1", dc: "1" },
  { sno: 22, name: "Mahatma Gandhi’s Birthday", date: "02.10.27", day: "Saturday", hc: "1", dc: "1" },
  { sno: 23, name: "Local Holiday", date: "05.10.27", day: "Tuesday", hc: "1", dc: "-" },
  { sno: 24, name: "Local Holiday", date: "06.10.27", day: "Wednesday", hc: "1", dc: "1" },
  { sno: 25, name: "Mahashtami", date: "07.10.27", day: "Thursday", hc: "1", dc: "1" },
  { sno: 26, name: "Mahanavmi", date: "08.10.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 27, name: "Dussehra (Vijay Dashami)", date: "09.10.27", day: "Saturday", hc: "-", dc: "-" },
  { sno: 28, name: "Maharishi Valmiki’s Birthday", date: "15.10.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 29, name: "Local Holiday", date: "25.10.27", day: "Monday", hc: "1", dc: "-" },
  { sno: 30, name: "Local Holiday", date: "26.10.27", day: "Tuesday", hc: "1", dc: "-" },
  { sno: 31, name: "Local Holiday", date: "27.10.27", day: "Wednesday", hc: "1", dc: "-" },
  { sno: 32, name: "Local Holiday", date: "28.10.27", day: "Thursday", hc: "1", dc: "1" },
  { sno: 33, name: "Diwali (Deepavali)", date: "29.10.27", day: "Friday", hc: "1", dc: "1" },
  { sno: 34, name: "Govardhan Puja", date: "30.10.27", day: "Saturday", hc: "1", dc: "1" },
  { sno: 35, name: "Bhai Duj", date: "31.10.27", day: "Sunday", hc: "-", dc: "-" },
  { sno: 36, name: "Guru Nanak’s Birthday", date: "14.11.27", day: "Sunday", hc: "-", dc: "-" },
  { sno: 37, name: "Christmas Day", date: "25.12.27", day: "Saturday", hc: "1", dc: "1" },
];

const faqs = [
  {
    question: "When is Delhi High Court Summer Vacation 2027?",
    answer:
      "The High Court of Delhi will remain closed for Summer Vacation from Monday, 31st May to Tuesday, 29th June 2027 (both days inclusive). Subordinate Courts in Delhi (except Courts of Judicial Magistrates First Class) will remain closed from Monday, 14th June to Tuesday, 29th June 2027.",
  },
  {
    question: "When is Delhi High Court Winter Vacation 2027?",
    answer:
      "Both the High Court of Delhi and Subordinate Courts will remain closed for Winter Vacation from Monday, 27th December to Friday, 31st December 2027 (both days inclusive).",
  },
  {
    question: "Which Saturdays are Court sitting days in Delhi High Court in 2027?",
    answer:
      "Saturdays falling on 3rd April and 22nd May 2027 shall be Court sitting days. Additionally, 3rd July and 4th December 2027 are kept as alternative Court sitting days in case of any unforeseen holiday declaration.",
  },
];

export default function DelhiHighCourtCalendar2027Page() {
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
            <span>New Delhi • 2027 Calendar</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            High Court of Delhi — Calendar &amp; Holiday List for 2027
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 calendar and holiday schedule for the High Court of Delhi and Courts Subordinate to it, including Summer &amp; Winter Vacations, exclusive High Court local holidays, and Court sitting Saturdays.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/delhi-high-court-calendar-2027.pdf"
              download="Delhi-High-Court-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/delhi-high-court-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="Delhi High Court or District Courts" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>Vacations 2027</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#526057]">
              <li>
                <strong className="text-[#14231C]">High Court Summer Vacation:</strong> 31 May – 29 June 2027
              </li>
              <li>
                <strong className="text-[#14231C]">District Courts Summer Vacation:</strong> 14 June – 29 June 2027 *(excl. JMFCs)*
              </li>
              <li>
                <strong className="text-[#14231C]">Winter Vacation (Both):</strong> 27 Dec – 31 Dec 2027
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Court Sitting Saturdays</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#526057]">
              <li>
                <strong className="text-[#14231C]">03 April &amp; 22 May 2027 (*):</strong> Court sitting days
              </li>
              <li>
                <strong className="text-[#14231C]">03 July &amp; 04 Dec 2027 (**):</strong> Alternative sitting days for unforeseen holidays
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              List of Holidays (2027)
            </h2>
            <span className="text-xs font-bold text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              37 Listed Holidays
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#E7E0D5] text-[#526057] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">Sr.</th>
                  <th className="py-2.5 px-3">Holiday</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Day</th>
                  <th className="py-2.5 px-3 text-center">High Court</th>
                  <th className="py-2.5 px-3 text-center">Distt. Court</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h) => (
                  <tr key={h.sno} className="border-b border-[#F2EDE4] hover:bg-[#FAF8F5]">
                    <td className="py-2 px-3 font-mono text-[#6B7870]">{h.sno}</td>
                    <td className="py-2 px-3 font-semibold text-[#14231C]">{h.name}</td>
                    <td className="py-2 px-3 font-mono font-bold text-[#14231C]">{h.date}</td>
                    <td className="py-2 px-3 text-[#526057]">{h.day}</td>
                    <td className="py-2 px-3 text-center font-bold text-[#163826]">{h.hc}</td>
                    <td className="py-2 px-3 text-center font-bold text-[#526057]">{h.dc}</td>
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
            <span>Practicing at Delhi High Court or District Courts?</span>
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
