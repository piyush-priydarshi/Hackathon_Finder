import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface HackForgeLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showTag?: boolean;
  className?: string;
}

export function HackForgeLogo({
  href = "/",
  size = "md",
  showTag = false,
  className,
}: HackForgeLogoProps) {
  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-7 w-7",
    lg: "h-9 w-9",
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  };

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSizes[size], "shrink-0")}
        aria-hidden="true"
      >
        {/* Left Pillar */}
        <path
          d="M6 6H12.5V30H6V6Z"
          fill="#FFFFFF"
        />
        {/* Right Pillar */}
        <path
          d="M23.5 6H30V30H23.5V6Z"
          fill="#8F101A"
        />
        {/* Crimson Forge Bridge */}
        <path
          d="M12.5 14.5L23.5 10.5V17.5L12.5 21.5V14.5Z"
          fill="#E51B2B"
        />
        {/* Precision Spark Accent */}
        <path
          d="M26.75 6L30 6L30 11L23.5 13.5V8.5L26.75 6Z"
          fill="#E51B2B"
        />
      </svg>
      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            "font-display font-bold tracking-[-0.04em] text-white uppercase",
            textSizes[size]
          )}
        >
          HACKFORGE
        </span>
        {showTag && (
          <span className="rounded border border-[#E51B2B]/35 bg-[#E51B2B]/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#E51B2B] uppercase">
            TEAMS
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E51B2B]"
      aria-label="HACKFORGE Home"
    >
      {content}
    </Link>
  );
}
