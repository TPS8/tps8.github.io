/**
 * Reusable icon + label button.
 *
 * The original bundle had **39 inline `<i className="fa-solid …"/>` elements**
 * scattered across pages with nearly identical wrapper markup.  This component
 * consolidates that into a single, parameterised element.
 */

import type { ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string;
  variant?: "primary" | "ghost" | "outline";
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl",
  ghost:
    "bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm",
  outline:
    "border border-gray-500 hover:border-gray-300 text-gray-200 hover:text-white",
};

export function IconButton({
  icon,
  label,
  variant = "ghost",
  className = "",
  ...rest
}: IconButtonProps) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      <i className={icon} />
      <span>{label}</span>
    </button>
  );
}
