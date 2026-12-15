import { CheckCircle2, Info } from 'lucide-react';

export interface ToastState {
  message: string;
  tone: 'info' | 'success';
  visible: boolean;
}

interface ToastProps {
  toast: ToastState;
}

export function Toast({ toast }: ToastProps) {
  if (!toast.visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-18 md:bottom-6 left-4 right-4 md:left-auto md:right-6 z-50 bg-[#2d3133] text-[#eff1f3] px-4 py-3 rounded-xl shadow-lg text-[13px] sm:text-[14px] leading-[20px] flex items-center gap-2.5 no-print"
    >
      {toast.tone === 'success' ? (
        <CheckCircle2 className="w-4.5 h-4.5 text-[#4edea3] shrink-0" aria-hidden="true" />
      ) : (
        <Info className="w-4.5 h-4.5 text-[#6ffbbe] shrink-0" aria-hidden="true" />
      )}
      <span className="min-w-0">{toast.message}</span>
    </div>
  );
}
