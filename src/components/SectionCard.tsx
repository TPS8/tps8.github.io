/**
 * Reusable section card with title and icon.
 *
 * Multiple pages used the same "dark card with rounded corners, title row
 * with icon, and padded body" layout.  This extracts that pattern.
 */

import type { ReactNode } from "react";

interface SectionCardProps {
  icon?: string;
  title: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

export function SectionCard({
  icon,
  title,
  children,
  className = "",
  action,
}: SectionCardProps) {
  return (
    <div
      className={`rounded-xl bg-gray-800/80 backdrop-blur-sm p-6 shadow-lg ${className}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white">
          {icon && <i className={icon} />}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </div>
  );
}
