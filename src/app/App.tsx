import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/routes';
import { RouteErrorBoundary } from '@/shared/components/feedback/RouteErrorBoundary';

export function App() {
  return (
    <AppProviders>
      <RouteErrorBoundary>
        <AppRoutes />
      </RouteErrorBoundary>
    </AppProviders>
  );
}
