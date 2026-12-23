import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showRegion?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showRegion = false,
  className = "",
}: BrandLogoProps) {
  const textClass = variant === "light" ? "text-white" : "text-[#111110]";
  const regionClass = variant === "light" ? "text-white/60" : "text-[#6E6C66]";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-offset-4 ${className}`}
      aria-label="Magni Digitech UK — Home"
    >
      <Image
        src="/brand/logo.svg"
        alt="Magni Digitech emblem"
        width={30}
        height={30}
        className="w-[30px] h-[30px] shrink-0"
        priority
      />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-display text-[15px] font-semibold tracking-[-0.02em] ${textClass}`}
        >
          Magni Digitech
        </span>
        {showRegion && (
          <span
            className={`text-[11px] font-medium uppercase tracking-[0.12em] ${regionClass}`}
          >
            UK
          </span>
        )}
      </span>
    </Link>
  );
}
