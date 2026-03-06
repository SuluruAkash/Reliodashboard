export default function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] mb-4 ${
        light ? "text-orange-200" : "text-orange-500"
      }`}
    >
      <span
        className={`inline-block w-4 h-px ${light ? "bg-orange-300" : "bg-orange-400"}`}
      />
      {children}
    </p>
  );
}
