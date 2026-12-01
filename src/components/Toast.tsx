import React from 'react';
import { Check, Sparkles } from 'lucide-react';

interface ToastProps {
  message: string | null;
  subMessage?: string;
}

export const Toast: React.FC<ToastProps> = ({ message, subMessage }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-neutral-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-neutral-700 animate-in slide-in-from-bottom-5 duration-200 max-w-sm">
      <div className="w-8 h-8 bg-[#E4002B] rounded-full flex items-center justify-center text-white shrink-0 shadow-xs">
        <Check className="w-4 h-4 stroke-[3]" />
      </div>
      <div>
        <p className="font-bold text-xs sm:text-sm text-white leading-tight">{message}</p>
        {subMessage ? (
          <p className="text-[11px] text-neutral-400 mt-0.5">{subMessage}</p>
        ) : (
          <p className="text-[11px] text-neutral-400 mt-0.5">장바구니에서 확인 후 주문하실 수 있습니다.</p>
        )}
      </div>
    </div>
  );
};
