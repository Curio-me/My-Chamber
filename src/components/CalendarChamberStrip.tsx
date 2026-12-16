import Link from "next/link";
import { ArrowRight, QrCode, ShieldCheck } from "lucide-react";

interface CalendarChamberStripProps {
  courtLabel?: string;
}

export default function CalendarChamberStrip({
  courtLabel = "Indian Courts",
}: CalendarChamberStripProps) {
  return (
    <div className="rounded-2xl bg-[#163826] border border-[#D4AF37]/60 px-4 py-3.5 sm:px-6 sm:py-4 text-[#FAF7F2] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#E6D5B8] shrink-0 mt-0.5 sm:mt-0">
          <QrCode className="w-4 h-4" />
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#E6D5B8]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Practicing at {courtLabel}? • 100% Free</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
            Claim your verified{" "}
            <span className="font-mono text-[#E6D5B8]">mychamber.me/yourname</span>{" "}
            digital visiting card, 1-tap vCard &amp; desk QR.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          href="/login?tab=signup"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#E6D5B8] hover:bg-[#d8c5a4] text-[#14231C] font-black text-xs sm:text-sm px-5 py-2.5 rounded-full shadow transition-all active:scale-95 whitespace-nowrap"
        >
          <span>Claim Free Chamber</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
