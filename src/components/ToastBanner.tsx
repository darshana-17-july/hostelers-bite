"use client";

import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 sm:bottom-6">
      <div className="flex items-center gap-2 rounded-full bg-[#1e4631] px-5 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-white/20">
        <CheckCircle2 className="h-4 w-4 text-[#d49b35]" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
