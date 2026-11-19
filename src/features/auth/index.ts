// Pintu masuk publik fitur auth (SOP 4B: barrel export).
export { LoginForm } from './components/LoginForm';
export { RegisterForm } from './components/RegisterForm';
export { VerifyEmailForm } from './components/VerifyEmailForm';
export { useCurrentUser } from './hooks/useCurrentUser';
export { useLogin, useLogout, useRegister } from './hooks/useAuthMutations';
export { dashboardPathFor } from './utils/role-redirect';
export type { LoginPayload, RegisterPayload, RegisterRole } from './types/auth.type';
