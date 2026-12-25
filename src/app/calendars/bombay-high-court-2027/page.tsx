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
  title: "Bombay High Court Calendar 2027 (Mumbai HC PDF & Holiday List)",
  description:
    "Download the Bombay High Court Calendar 2027 PDF (Mumbai, Aurangabad & Goa Benches). View Summer Vacation (May 10 – June 06), Diwali Vacation (Oct 25 – Nov 07), Christmas Vacation, and monthly holidays.",
  keywords: [
    "Bombay High Court Calendar 2027",
    "Bombay High Court Holidays 2027",
    "Mumbai High Court Calendar 2027 PDF",
    "Bombay High Court summer vacation 2027",
    "Bombay High Court Diwali vacation 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/bombay-high-court-2027",
  },
  openGraph: {
    title: "Bombay High Court Calendar 2027 (Mumbai HC PDF & Holiday List)",
    description:
      "Complete 2027 Bombay High Court holiday schedule, Summer, Diwali & Christmas Vacations, Aurangabad & Goa Bench notes, and printable 2-page A4 PDF.",
    url: "https://mychamber.me/calendars/bombay-high-court-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const monthlyHolidays = [
  { month: "January", items: ["25. Holiday", "26. Republic Day"] },
  { month: "February", items: ["19. Chhatrapati Shivaji Maharaj Jayanti"] },
  { month: "March", items: ["10. Ramzan Id", "22. Holi (2nd day)", "23. Holiday", "26. Good Friday"] },
  { month: "April", items: ["07. Gudi Padwa", "14. Dr. Babasaheb Ambedkar Jayanti", "18. Mahavir Jayanti (Sunday)"] },
  { month: "May", items: ["01. Maharashtra Day", "10–31. Summer Vacation", "17. Bakri-Id", "20. Buddha Pournima"] },
  { month: "June", items: ["01–06. Summer Vacation", "16. Moharrum"] },
  { month: "July", items: ["2nd & 4th Saturdays & Sundays closed"] },
  { month: "August", items: ["15. Independence Day, Parsi New Year & Id-E-Milad (Sunday)"] },
  { month: "September", items: ["04. Ganesh Chaturthi", "06. Holiday", "07. Holiday", "08. Mahalaxmi / Gauri Pujan", "14. Anant Chaturdashi"] },
  { month: "October", items: ["02. Mahatma Gandhi Jayanti", "09. Dasara (2nd Saturday)", "25–31. Diwali Holidays / Vacation"] },
  { month: "November", items: ["01–07. Diwali Vacation", "14. Guru Nanak Jayanti (Sunday)"] },
  { month: "December", items: ["24–31. Christmas Vacation", "25. Christmas (4th Saturday)"] },
];

const faqs = [
  {
    question: "When is Bombay High Court Summer Vacation 2027?",
    answer:
      "Summer Vacation runs from Monday, 10 May 2027 to Sunday, 06 June 2027 (both days inclusive).",
  },
  {
    question: "When are Diwali and Christmas Vacations in Bombay High Court in 2027?",
    answer:
      "Diwali Vacation runs from Monday, 25 October 2027 to Sunday, 07 November 2027 (including Diwali Holidays from 25 to 31 October). Christmas Vacation runs from Friday, 24 December 2027 to Sunday, 02 January 2028 (both days inclusive).",
  },
  {
    question: "Are there separate working/holiday adjustments for Aurangabad and Goa Benches?",
    answer:
      "Yes. For Aurangabad Bench, the court will work on Monday, 06 September 2027 and observe a holiday on Friday, 17 September 2027 (Marathwada Mukti Sangram Din). For Goa Bench (Porvorim-Goa), working Saturdays on 21 Aug & 17 Jul and Tue 14 Sep are swapped for Haritalika (03 Sep), Feast of St. Francis Xavier (03 Dec), and Holiday (23 Dec), plus Christmas Eve on 24 Dec.",
  },
];

export default function BombayHighCourtCalendar2027Page() {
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
            <span>Mumbai, Aurangabad, Nagpur &amp; Goa • 2027</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            High Court, Bombay — Calendar for the Year 2027 (PDF &amp; Holidays)
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 Bombay High Court calendar including Summer, Diwali &amp; Christmas Vacations, monthly closed holidays, Aurangabad &amp; Goa Bench schedules, and Jan–Apr 2028 mini calendar in a 2-page A4 PDF.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/bombay-high-court-calendar-2027.pdf"
              download="Bombay-High-Court-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/bombay-high-court-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="Bombay High Court" />

        {/* Vacations */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>2027 Vacations</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-[#14231C]">Summer Vacation:</strong> Mon, 10 May – Sun, 06 June 2027</li>
              <li><strong className="text-[#14231C]">Diwali Vacation:</strong> Mon, 25 Oct – Sun, 07 Nov 2027</li>
              <li><strong className="text-[#14231C]">Christmas Vacation:</strong> Fri, 24 Dec 2027 – Sun, 02 Jan 2028</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Aurangabad &amp; Goa Bench Swaps</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-[#14231C]">Aurangabad:</strong> Works 06 Sep; Holiday 17 Sep (Marathwada Mukti Sangram Din)</li>
              <li><strong className="text-[#14231C]">Goa:</strong> Works 21 Aug, 17 Jul, 14 Sep; Holidays 03 Sep, 03 Dec, 23 Dec &amp; 24 Dec (office)</li>
            </ul>
          </div>
        </section>

        {/* Monthly Holidays */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
            Monthly Closed Holidays (2027)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {monthlyHolidays.map((m) => (
              <div key={m.month} className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] space-y-2">
                <h3 className="font-extrabold text-[#163826] text-sm uppercase tracking-wider border-b border-[#E5DFD3] pb-1">
                  {m.month}
                </h3>
                <ul className="space-y-1 text-xs text-[#3F4D45] font-medium">
                  {m.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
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
            <span>Practicing at Bombay High Court?</span>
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
