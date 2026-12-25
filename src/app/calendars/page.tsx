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
  Scale,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Indian Court Calendars & Holiday Lists (2027) | My Chamber",
  description:
    "Download official-format Indian High Court and Supreme Court calendars, gazetted holiday lists, summer vacation dates, and court working Saturdays in printable PDF.",
  keywords: [
    "High Court calendar 2027",
    "Punjab and Haryana High Court calendar 2027",
    "court holiday list 2027 India",
    "advocate court calendar PDF",
  ],
  alternates: {
    canonical: "https://mychamber.me/calendars",
  },
  openGraph: {
    title: "Indian Court Calendars & Holiday Lists (2027) | My Chamber",
    description:
      "Printable 2027 High Court calendars, holiday lists, summer vacation schedules, and working Saturdays for Indian advocates.",
    url: "https://mychamber.me/calendars",
    type: "website",
    siteName: "My Chamber",
  },
};

export default function CourtCalendarsHubPage() {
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
            <Calendar className="w-4 h-4 text-[#163826]" />
            <span>Court Calendars</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#14231C] tracking-tight">
            Indian Court Calendars &amp; Holiday Lists
          </h1>

          <p className="text-sm sm:text-base text-[#526057] leading-relaxed max-w-2xl">
            Clean, single-page A4 printable calendars, gazetted holiday tables, summer vacation dates, and court working Saturdays compiled for practicing advocates across India.
          </p>
        </section>

        <CalendarChamberStrip courtLabel="Indian Courts" />

        {/* Calendar Cards */}
        <section className="space-y-4">
          {/* Supreme Court of India 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Scale className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  Full &amp; Partial Working Days • Holidays • A4 Landscape PDF
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                Supreme Court of India — Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Official 2027 Supreme Court calendar showing Full Court Working Days, Partial Court Working Days (31 May – 10 July), festival breaks, and Registry closure dates.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/supreme-court-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/supreme-court-of-india-calendar-2027.pdf"
                download="Supreme-Court-of-India-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Delhi High Court 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  37 Holidays • High Court &amp; Distt. Courts • 2-Page PDF
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                High Court of Delhi — Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Complete 2027 calendar with red/green common holidays, exclusive High Court local holidays, Summer &amp; Winter Vacations, Court sitting Saturdays, and all 37 listed holidays.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/delhi-high-court-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/delhi-high-court-calendar-2027.pdf"
                download="Delhi-High-Court-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Allahabad High Court 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  21 Holidays • Allahabad &amp; Lucknow Bench • 2028 Grid
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                High Court of Judicature at Allahabad — Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Complete AHC 2027 calendar with Samvat/Saka/Hijri dates, June Summer Vacation, Winter Holidays, Allahabad &amp; Lucknow local holidays, and 2028 reference calendar.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/allahabad-high-court-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/allahabad-high-court-calendar-2027.pdf"
                download="Allahabad-High-Court-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Patna High Court 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  Annual Vacation • Durga Puja &amp; Chhath • Restricted Holidays
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                Patna High Court — Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Complete 2027 Patna High Court holiday schedule (plus Supreme Court dates), Half-Day &amp; Restricted Holidays, Annual Vacation, and Court Working Saturdays.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/patna-high-court-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/patna-high-court-calendar-2027.pdf"
                download="Patna-High-Court-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Rajasthan Civil Courts 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  Summer &amp; Winter Vacations • 24 Restricted Holidays • A4 PDF
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                Rajasthan High Court — Civil Courts Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Complete 2027 Rajasthan Civil Courts calendar with Vikram/Shaka Samvat dates, monthly holidays, Summer &amp; Winter Vacations, and all 24 Restricted Holidays.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/rajasthan-civil-courts-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/rajasthan-civil-courts-calendar-2027.pdf"
                download="Rajasthan-Civil-Courts-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Bombay High Court 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  Summer, Diwali &amp; Christmas Vacations • Aurangabad &amp; Goa • 2-Page PDF
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                High Court, Bombay — Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Complete 2027 Bombay High Court calendar with shaded Summer, Diwali &amp; Christmas Vacations, monthly closed holidays, Aurangabad &amp; Goa Bench schedules, and 2028 mini calendar.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/bombay-high-court-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/bombay-high-court-calendar-2027.pdf"
                download="Bombay-High-Court-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Punjab & Haryana High Court 2027 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm hover:border-[#163826]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3ED] text-[#163826] text-[11px] font-bold">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>2027 Calendar</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E7E0D5] text-[#526057] text-[11px] font-semibold">
                  26 Holidays • Summer Vacation • 4 Working Saturdays
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14231C]">
                High Court of Punjab &amp; Haryana at Chandigarh — Calendar 2027
              </h2>

              <p className="text-sm text-[#526057] max-w-2xl leading-relaxed">
                Complete 12-month 2027 grid with red Sundays, 2nd &amp; 4th Saturdays, June Summer Vacation box, blue Court Working Saturdays (`30 Jan`, `24 Apr`, `3 Jul`, `21 Aug`), and all 26 holidays.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/calendars/punjab-haryana-high-court-2027"
                className="inline-flex items-center justify-center gap-2 bg-[#163826] hover:bg-[#1E4A33] text-[#FAF7F2] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-all"
              >
                <span>View Holiday List</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/calendars/punjab-haryana-high-court-calendar-2027.pdf"
                download="Punjab-Haryana-High-Court-Calendar-2027.pdf"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#14231C] border border-[#DCD5C9] font-bold text-sm px-6 py-3 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-[#163826]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-[#163826] p-8 sm:p-10 text-[#FAF7F2] flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6D5B8] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Free For Practicing Advocates</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight">
              Claim your verified digital chamber today
            </h3>
            <p className="text-sm text-[#D4DFD8] max-w-xl">
              Get your permanent <span className="font-mono text-[#E6D5B8]">mychamber.me/yourname</span> link, 1-tap phonebook vCard, and printable visiting card QR code in 2 minutes.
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
        <div className="flex flex-wrap items-center justify-center gap-3 font-semibold text-[#163826]">
          <Link href="/" className="hover:underline">Home</Link>
          <span>•</span>
          <Link href="/guides" className="hover:underline">Advocate Guides</Link>
          <span>•</span>
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <span>•</span>
          <Link href="/login" className="hover:underline">Advocate Portal</Link>
        </div>
      </footer>
    </div>
  );
}
