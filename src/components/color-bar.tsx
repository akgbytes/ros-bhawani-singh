const COLORS = [
  "bg-ros-purple",
  "bg-ros-green",
  "bg-ros-orange",
  "bg-ros-lavender",
  "bg-ros-mustard",
] as const;

/** The five-colour rule under the header and above the footer. */
export function ColorBar({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex h-[5px] ${className}`}>
      {COLORS.map((color) => (
        <span key={color} className={`flex-1 ${color}`} />
      ))}
    </div>
  );
}
