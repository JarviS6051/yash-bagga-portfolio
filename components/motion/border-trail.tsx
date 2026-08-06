import type { ReactNode } from "react";

export function BorderTrail({ children }: { children: ReactNode }) {
  return (
    <span className="border-trail">
      <span aria-hidden="true" className="border-trail__glow" />
      <span className="border-trail__content">{children}</span>
    </span>
  );
}
