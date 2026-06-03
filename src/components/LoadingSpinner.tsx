/**
 * Shared loading indicator.
 *
 * The text "加载中..." appeared 3+ times with ad-hoc markup.
 */

interface LoadingSpinnerProps {
  text?: string;
  className?: string;
}

export function LoadingSpinner({
  text = "加载中...",
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-2 py-8 text-gray-400 ${className}`}
    >
      <i className="fa-solid fa-spinner animate-spin" />
      <span className="text-sm">{text}</span>
    </div>
  );
}
