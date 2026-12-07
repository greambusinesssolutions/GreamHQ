type Props = { heading: string; level?: 1 | 2; size?: "display" | "section"; id?: string; className?: string };

/** An Instrument Serif section heading in one voice: no eyebrow above it, no accent words inside it,
    and no full stop at the end (question marks stay). */
export default function SectionHeading({ heading, level = 2, size = "section", id, className }: Props) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <div className={className}>
      <Tag className={`t-${size}`} id={id}>
        {heading.replace(/\.$/, "")}
      </Tag>
    </div>
  );
}
