import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
  size = "default",
}: {
  className?: string;
  /** true = used on dark backgrounds → light logo variant */
  light?: boolean;
  size?: "default" | "lg" | "sm";
}) {
  const heights = { sm: 36, default: 44, lg: 58 } as const;
  const height = heights[size];
  const src = light ? "/images/logo-light.png" : "/images/logo.png";
  const maxWidths = { sm: 168, default: 200, lg: 260 } as const;

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex max-w-[62vw] items-center shrink-0 sm:max-w-none",
        className,
      )}
      aria-label="The Compass Estates, Αρχική"
    >
      <Image
        src={src}
        alt="The Compass Estates"
        width={Math.round(height * (1400 / 469))}
        height={height}
        className="h-auto w-auto max-w-full object-contain object-left"
        style={{ height, width: "auto", maxWidth: maxWidths[size] }}
        priority
      />
    </Link>
  );
}
