// Blueprint monogram: a compass/drafting mark inside a rounded gradient tile.
// Pairs with the "Blueprint" wordmark so the brand reads on mobile.
export default function Mark({ size = 42 }: { size?: number }) {
  return (
    <span
      className="grid place-items-center rounded-[14px] text-white shadow-[0_16px_40px_rgba(124,92,255,0.35)]"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #7c5cff, #25c6b8)",
      }}
      aria-hidden
    >
      <svg
        width={size * 0.52}
        height={size * 0.52}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v4" />
        <path d="M7.5 19l4.5-9 4.5 9" />
        <path d="M9.2 15.4h5.6" />
        <circle cx="12" cy="6.4" r="1.4" />
      </svg>
    </span>
  );
}
