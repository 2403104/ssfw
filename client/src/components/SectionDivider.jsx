// Hairline divider styled like a dimension line on a technical drawing.
// Used between major sections instead of soft shadows/spacing alone.
export default function SectionDivider({ index, label }) {
  return (
    <div className="flex items-center gap-4 px-6 md:px-10 max-w-6xl mx-auto w-full">
      <span className="tick-label whitespace-nowrap">{index}</span>
      <span className="h-px flex-1 bg-steel-200 dark:bg-steel-700" />
      {label && <span className="tick-label whitespace-nowrap">{label}</span>}
    </div>
  );
}
