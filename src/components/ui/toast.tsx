import * as React from "react";

// simple types that match what the hook expects
export type ToastActionElement = React.ReactNode;

export interface ToastProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

// minimal component, can be styled/expanded later
export function Toast({
  title,
  description,
  action,
  open = true,
  onOpenChange,
}: ToastProps) {
  // render nothing when closed
  if (!open) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 right-4 max-w-sm rounded-md bg-white p-4 shadow-lg dark:bg-gray-800"
      onClick={() => onOpenChange?.(false)}
    >
      {title && <div className="font-semibold">{title}</div>}
      {description && <div className="mt-1 text-sm">{description}</div>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
