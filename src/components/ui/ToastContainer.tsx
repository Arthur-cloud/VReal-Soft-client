import type { Toast as ToastType } from "../../hooks/useToast";
import { Toast } from "./Toast";

interface ToastContainerProps {
  toasts: ToastType[];
  onRemove: (id: string) => void;
}

/**
 * Container for displaying multiple toast notifications
 */
export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}
