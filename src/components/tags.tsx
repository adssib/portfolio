/** Post tags as one quiet line of text. */
export function Tags({ tags, className }: { tags: string[]; className?: string }) {
  if (tags.length === 0) return null;
  return <p className={`text-[0.84375rem] text-muted ${className ?? ""}`}>{tags.join(", ")}</p>;
}
