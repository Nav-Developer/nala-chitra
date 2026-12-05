export function OrnamentalDivider({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const lineClass =
    tone === "light" ? "bg-[#D9A73E]/45" : "bg-[#C48F28]/45";
  const accentColor = tone === "light" ? "#F3CA6B" : "#164B23";
  const goldColor = tone === "light" ? "#D9A73E" : "#C48F28";

  return (
    <div
      aria-hidden="true"
      className="mx-auto my-3 flex max-w-[200px] items-center justify-center gap-2.5"
    >
      <span className={`h-[1.5px] flex-1 rounded-full ${lineClass}`} />
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 2C11.5 6 7 8 2 8C7 8 11.5 10 14 14C16.5 10 21 8 26 8C21 8 16.5 6 14 2Z"
          fill={goldColor}
          fillOpacity="0.25"
          stroke={goldColor}
          strokeWidth="1.2"
        />
        <circle cx="14" cy="8" r="2.2" fill={accentColor} />
      </svg>
      <span className={`h-[1.5px] flex-1 rounded-full ${lineClass}`} />
    </div>
  );
}
