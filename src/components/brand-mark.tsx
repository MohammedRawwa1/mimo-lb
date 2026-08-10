import Link from "next/link";

type BrandMarkProps = {
  href?: string;
  showName?: boolean;
  className?: string;
};

export function BrandMark({
  href = "/",
  showName = true,
  className = "",
}: BrandMarkProps) {
  return (
    <Link
      href={href}
      aria-label="Mimo lb home"
      className={`brand-lockup ${className}`}
    >
      <svg
        className="brand-icon"
        viewBox="0 0 64 64"
        role="img"
        aria-label="Mimo lb lightning M mark"
      >
        <path
          d="M9 48 16 12l14 19 12-19-3 22c-.8 6.8 2.1 10.1 8.5 7.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 12 30 31 42 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showName && <span className="brand-name">Mimo lb</span>}
    </Link>
  );
}
