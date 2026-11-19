export interface ProfileFormProps<T> {
  initial: { name: string; email: string };
  onSubmit: (values: T) => Promise<void>;
  onCancel: () => void;
}
