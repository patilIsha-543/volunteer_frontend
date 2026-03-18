"use client";

import type { SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
};

export function Select({ label, error, className = "", children, ...rest }: Props) {
  return (
    <label className="block">
      <div className="mb-1 text-sm font-medium text-zinc-900">{label}</div>
      <select
        {...rest}
        className={[
          "w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none transition",
          error ? "border-red-400 focus:border-red-500" : "border-zinc-200 focus:border-zinc-400",
          className,
        ].join(" ")}
      >
        {children}
      </select>
      {error ? (
        <div className="mt-1 text-xs text-red-600">{error}</div>
      ) : null}
    </label>
  );
}

