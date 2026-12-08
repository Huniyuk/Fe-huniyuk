import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Icon } from '@iconify/react';

interface RouteErrorBoundaryProps {
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<RouteErrorBoundaryProps, RouteErrorBoundaryState> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[RouteErrorBoundary] Terjadi kesalahan render halaman:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
        <div className="max-w-md rounded-2xl border border-line bg-white p-8 shadow-sm">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-danger-soft text-danger">
            <Icon icon="material-symbols:error-outline" className="size-8" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-lg font-bold text-ink">Halaman gagal dimuat</h1>
          <p className="mt-2 text-sm text-muted">
            Terjadi gangguan saat memuat komponen halaman. Silakan muat ulang untuk melanjutkan.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <Icon icon="material-symbols:refresh" className="size-4" aria-hidden="true" />
            Muat Ulang Halaman
          </button>
        </div>
      </div>
    );
  }
}
