import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { BoltMark } from "./icons";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "font-display inline-flex items-center gap-2 text-sm font-semibold tracking-[0.26em] text-volt uppercase",
          align === "center" && "justify-center"
        )}
      >
        <BoltMark className="size-4 text-bolt" />
        {eyebrow}
      </p>
      <h2 className="text-stroke-night mt-4 text-[clamp(2.1rem,5.4vw,3.6rem)] tracking-tight text-ink uppercase">{title}</h2>
      {description ? (
        <p className={cn("mt-5 text-base leading-relaxed text-ink-soft sm:text-lg", align === "center" && "mx-auto")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
