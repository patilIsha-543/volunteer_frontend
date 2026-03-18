import type { ReactNode } from "react";

export function Card({
  title,
  children,
  right,
}: {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white shadow-sm shadow-zinc-900/5">
      {title ? (
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200/70 px-5 py-4">
          <div className="text-base font-semibold text-zinc-900 tracking-tight">
            {title}
          </div>
          {right}
        </div>
      ) : null}
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

