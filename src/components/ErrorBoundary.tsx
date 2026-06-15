import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("AAC App Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-8 text-center">
            <h1 className="mb-2 text-2xl font-bold text-slate-900">Something went wrong</h1>
            <p className="mb-6 max-w-md text-slate-600">
              {this.state.error?.message || "An unexpected error occurred in the AAC application."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
            >
              Reload Application
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
