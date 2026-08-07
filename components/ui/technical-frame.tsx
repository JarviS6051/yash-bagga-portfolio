import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TechnicalFrameProps {
  children: ReactNode;
  className?: string;
  label?: string;
  index?: string;
  accent?: "mint" | "coral" | "amber";
}

export function TechnicalFrame({
  children,
  className,
  label,
  index,
  accent = "mint",
}: TechnicalFrameProps) {
  return (
    <div
      className={cn("technical-frame", `technical-frame--${accent}`, className)}
    >
      <span
        aria-hidden="true"
        className="technical-frame__corner technical-frame__corner--tl"
      />
      <span
        aria-hidden="true"
        className="technical-frame__corner technical-frame__corner--tr"
      />
      <span
        aria-hidden="true"
        className="technical-frame__corner technical-frame__corner--bl"
      />
      <span
        aria-hidden="true"
        className="technical-frame__corner technical-frame__corner--br"
      />
      {label || index ? (
        <div className="technical-frame__label">
          <span>{label}</span>
          <span>{index}</span>
        </div>
      ) : null}
      {children}
    </div>
  );
}
