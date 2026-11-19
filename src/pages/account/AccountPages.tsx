import { ProfileView } from '@/features/account';
import { NotificationsView } from '@/features/notifications';

export function ProfilePage() {
  return <ProfileView />;
}

export function ChangePasswordPage() {
  return <ProfileView passwordOpen />;
}

export function NotificationsPage() {
  return <NotificationsView />;
}
