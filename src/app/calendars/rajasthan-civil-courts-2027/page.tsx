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
  title: "Rajasthan Civil Courts Calendar 2027 (High Court PDF & Holidays)",
  description:
    "Download the Rajasthan High Court Civil Courts Calendar 2027 PDF. View monthly court holidays, 24 Restricted Holidays, Summer Vacation (May 31 – June 27), Winter Holidays (Dec 25 – 31), and 2nd & 4th Saturdays.",
  keywords: [
    "Rajasthan High Court Civil Courts Calendar 2027",
    "Rajasthan Civil Court Calendar 2027 PDF",
    "Rajasthan High Court Calendar 2027",
    "Rajasthan court holiday list 2027",
    "Civil court calendar 2027",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars/rajasthan-civil-courts-2027",
  },
  openGraph: {
    title: "Rajasthan Civil Courts Calendar 2027 (High Court PDF & Holidays)",
    description:
      "Complete 2027 Rajasthan Civil Courts holiday schedule, Summer & Winter Vacations, 24 Restricted Holidays, and printable A4 PDF.",
    url: "https://mychamber.me/calendars/rajasthan-civil-courts-2027",
    type: "article",
    siteName: "My Chamber",
  },
};

const monthlyHolidays = [
  { month: "January", items: ["01. New Year's Day", "09. Second Saturday", "23. Fourth Saturday", "26. Republic Day"] },
  { month: "February", items: ["13. Second Saturday", "27. Fourth Saturday"] },
  { month: "March", items: ["06. Maha Shivratri", "*10. Idul-Fitar", "13. Second Saturday", "21-22. Holi", "26. Good Friday", "27. Fourth Saturday"] },
  { month: "April", items: ["08. Chetichand", "10. Second Saturday", "14. Ambedkar Jayanti", "15. Ram Navmi", "19. Mahaveer Jayanti", "24. Fourth Saturday"] },
  { month: "May", items: ["08. Second Saturday", "*17. Idul-Azha", "22. Fourth Saturday", "31. Summer Vacation Starts"] },
  { month: "June", items: ["01-27. Summer Vacation", "07. Pratap Jayanti", "12. Second Saturday", "*16. Moharram", "26. Fourth Saturday"] },
  { month: "July", items: ["10. Second Saturday", "24. Fourth Saturday"] },
  { month: "August", items: ["09. World Tribal Day", "14. Second Saturday", "15. Independence Day", "*16. Barawafat (Id-Miladun Nabi)", "17. Raksha Bandhan", "25. Janmashtami (Kota: 26 Aug)", "28. Fourth Saturday"] },
  { month: "September", items: ["10. Baba Ramdev Jayanti", "11. Second Saturday", "25. Fourth Saturday", "30. Sthapna Navratra"] },
  { month: "October", items: ["02. Birthday of Mahatma Gandhi", "07-09. Dashera Holidays", "09. Second Saturday", "23. Fourth Saturday", "27-31. Deepawali Holidays"] },
  { month: "November", items: ["13. Second Saturday", "14. Guru Nanak Deo Jayanti", "27. Fourth Saturday"] },
  { month: "December", items: ["11. Second Saturday", "25. Christmas Day", "25. Fourth Saturday", "25-31. Winter Holidays"] },
];

const restrictedHolidays = [
  ["01", "Bhagwan Parshvanath Jayanti", "02.01.2027"],
  ["02", "Guru Govind Singh Jayanti", "15.01.2027"],
  ["03", "*Shab-E-Barat", "23.01.2027"],
  ["04", "Devnarayan Jayanti", "13.02.2027"],
  ["05", "Vishwakarma Jayanti", "19.02.2027"],
  ["06", "Swami Ramcharan Jayanti", "20.02.2027"],
  ["07", "Guru Ravidas Jayanti", "20.02.2027"],
  ["08", "Gadge Maharaj Jayanti", "23.02.2027"],
  ["09", "Maharshi Dayanand Saraswati Jayanti", "02.03.2027"],
  ["10", "*Jumatul Vida", "05.03.2027"],
  ["11", "Easter Saturday", "27.03.2027"],
  ["12", "Mahatma Jyotiba Phule Jayanti", "11.04.2027"],
  ["13", "Vaishakhi", "14.04.2027"],
  ["14", "Sain Jayanti", "03.05.2027"],
  ["15", "Parshuram Jayanti", "08.05.2027"],
  ["16", "Akha Teej", "09.05.2027"],
  ["17", "Budh Poornima", "20.05.2027"],
  ["18", "Guru Poornima", "18.07.2027"],
  ["19", "Thadri", "24.08.2027"],
  ["20", "Ganesh Chaturthi", "04.09.2027"],
  ["21", "Samvatsari", "04.09.2027"],
  ["22", "Anant Chaturdashi", "14.09.2027"],
  ["23", "Karwa Chouth", "18.10.2027"],
  ["24", "Bhagwan Parshvanath Jayanti", "22.12.2027"],
];

const faqs = [
  {
    question: "When is Summer Vacation 2027 for Rajasthan Civil Courts?",
    answer:
      "Summer Vacation runs from Monday, 31st May 2027 to Sunday, 27th June 2027 (both days inclusive), subject to General or Specific Order of the Rajasthan High Court.",
  },
  {
    question: "When are Winter Holidays 2027 in Rajasthan Civil Courts?",
    answer:
      "Winter Holidays run from Saturday, 25th December 2027 to Friday, 31st December 2027 (both days inclusive), subject to General or Specific Order of the High Court.",
  },
  {
    question: "Which Saturdays are closed in Rajasthan Civil Courts in 2027?",
    answer:
      "All Sundays, Second Saturdays, and Fourth Saturdays are closed across Rajasthan Civil Courts, along with gazetted and declared festival holidays.",
  },
];

export default function RajasthanCivilCourtsCalendar2027Page() {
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
            <span>Jodhpur &amp; Jaipur • 2027 Calendar</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight leading-tight">
            Rajasthan High Court — Civil Courts Calendar 2027 (PDF &amp; Holidays)
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed">
            Complete 2027 Civil Courts Calendar issued by the Rajasthan High Court (Vikram Samvat 2083–2084 / Shaka Samvat 1948–1949), covering monthly holidays, Summer &amp; Winter Vacations, and all 24 Restricted Holidays in a printable A4 PDF.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/calendars/rajasthan-civil-courts-calendar-2027.pdf"
              download="Rajasthan-Civil-Courts-Calendar-2027.pdf"
              className="inline-flex items-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#E6D5B8]" />
              <span>Download Printable 2027 PDF</span>
            </a>
            <a
              href="/calendars/rajasthan-civil-courts-calendar-2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#163826]" />
              <span>Open PDF in Browser</span>
            </a>
          </div>
        </header>

        <CalendarChamberStrip courtLabel="Rajasthan High Court & Civil Courts" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
              <Sun className="w-3.5 h-3.5" />
              <span>Summer &amp; Winter Vacations 2027</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#526057]">
              <li><strong className="text-[#14231C]">Summer Vacation:</strong> Mon, 31 May – Sun, 27 June 2027</li>
              <li><strong className="text-[#14231C]">Dashera Holidays:</strong> 07 – 09 October 2027</li>
              <li><strong className="text-[#14231C]">Deepawali Holidays:</strong> 27 – 31 October 2027</li>
              <li><strong className="text-[#14231C]">Winter Holidays:</strong> Sat, 25 Dec – Fri, 31 Dec 2027</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E7E0D5] shadow-sm space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              <span>Special Notes</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#526057]">
              <li>All Sundays, Second Saturdays, and Fourth Saturdays are closed.</li>
              <li><strong className="text-[#14231C]">Kota District:</strong> The day following Janmashtami (26 Aug) is observed as holiday instead of Janmashtami itself.</li>
            </ul>
          </div>
        </section>

        {/* Monthly Holidays */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
            Monthly Court Holidays (2027)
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

        {/* 24 Restricted Holidays */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
              Restricted Holidays (2027)
            </h2>
            <span className="text-xs font-bold text-[#163826] bg-[#EBF3ED] px-3 py-1 rounded-full">
              24 Listed Restricted Holidays
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            {restrictedHolidays.map(([no, name, dt]) => (
              <div
                key={`${no}-${name}`}
                className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#EBE4D8]"
              >
                <span className="font-medium text-[#14231C]">
                  <span className="font-mono text-[#6B7870] mr-2">{no}.</span>
                  {name}
                </span>
                <span className="font-mono font-bold text-[#163826] shrink-0">{dt}</span>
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
            <span>Practicing in Rajasthan Courts?</span>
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
