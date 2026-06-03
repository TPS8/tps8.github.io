/**
 * Shared React error boundary.
 *
 * The original bundle had **156 try / 62 catch blocks** with no centralised
 * error boundary.  This component catches render-time exceptions and shows
 * a user-friendly fallback.
 */

import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-[200px] items-center justify-center text-gray-400">
            <div className="text-center">
              <i className="fa-solid fa-triangle-exclamation mb-2 text-2xl text-yellow-500" />
              <p className="text-sm">页面加载失败，请刷新重试</p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
