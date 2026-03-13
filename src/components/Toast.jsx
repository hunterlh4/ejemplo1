import { useEffect, useRef } from "react";
import { cn } from "../lib/utils";

export default function Toast({ toast }) {
  const timerRef = useRef(null);

  if (!toast) return null;

  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2 transition-all duration-300",
        toast ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <i className={`fa-solid ${toast.icon} ${toast.iconClass}`} />
      <span>{toast.msg}</span>
    </div>
  );
}
