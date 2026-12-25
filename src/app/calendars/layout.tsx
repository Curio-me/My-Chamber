import WinterSnow from "@/components/WinterSnow";

export default function CalendarsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <WinterSnow />
      {children}
    </>
  );
}
