import WinterSnow from "@/components/WinterSnow";

export default function GuidesLayout({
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
