"use client";

import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, className = "", ...rest }: Props) {
  return (
    <label className="block">
      <div className="mb-1 text-sm font-medium text-zinc-900">{label}</div>
      <input
        {...rest}
        className={[
          "w-full rounded-lg border px-3 py-2 text-sm outline-none transition",
          error ? "border-red-400 focus:border-red-500" : "border-zinc-200 focus:border-zinc-400",
          className,
        ].join(" ")}
      />
      {error ? (
        <div className="mt-1 text-xs text-red-600">{error}</div>
      ) : null}
    </label>
  );
}

