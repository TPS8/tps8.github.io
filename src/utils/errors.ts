/**
 * Shared error-handling utilities.
 *
 * The original bundle contained **62 catch blocks** with ad-hoc error
 * handling.  These helpers standardise logging and user-facing messages.
 */

import { toast } from "sonner";

export function handleError(error: unknown, context?: string): void {
  const message = extractMessage(error);
  const prefix = context ? `[${context}] ` : "";
  console.error(`${prefix}${message}`, error);
  toast.error(`${prefix}${message}`);
}

export function extractMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "未知错误";
}

export function withErrorHandling<T extends (...args: never[]) => Promise<unknown>>(
  fn: T,
  context?: string,
): (...args: Parameters<T>) => Promise<ReturnType<T> | undefined> {
  return async (...args: Parameters<T>) => {
    try {
      return (await fn(...args)) as ReturnType<T>;
    } catch (error) {
      handleError(error, context);
      return undefined;
    }
  };
}
