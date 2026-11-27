import type { ReactNode } from "react";

interface StateMessageProps {
  icon: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "neutral" | "error";
}

/** Shared layout for empty, error and not-found states. */
export function StateMessage({ icon, title, description, action, tone = "neutral" }: StateMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"
    >
      <div
        className={`mb-4 flex size-12 items-center justify-center rounded-full ${
          tone === "error" ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-500"
        }`}
      >
        {icon}
      </div>
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {description && <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
