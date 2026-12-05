export function VegIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[3px] border-[1.5px] border-[#164B23] bg-[#FFFDF7] p-[2px] ${className}`}
      aria-label="Pure Vegetarian"
      title="100% Pure Veg"
    >
      <span className="block h-full w-full rounded-full bg-[#164B23]" />
    </span>
  );
}
