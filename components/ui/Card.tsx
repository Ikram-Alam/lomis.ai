import { type ReactNode } from "react";

export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`clip-corner border border-border bg-surface p-6 transition-shadow hover:shadow-lg sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
