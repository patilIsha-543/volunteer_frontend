"use client";

import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
  isLoading?: boolean;
};

const variants: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-zinc-900 text-white hover:bg-zinc-800 disabled:bg-zinc-400 disabled:cursor-not-allowed",
  secondary:
    "bg-white text-zinc-900 border border-zinc-200 hover:bg-zinc-50 disabled:text-zinc-400 disabled:cursor-not-allowed",
  danger:
    "bg-red-600 text-white hover:bg-red-500 disabled:bg-red-300 disabled:cursor-not-allowed",
};

export function Button({
  className = "",
  variant = "primary",
  isLoading,
  disabled,
  children,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      disabled={disabled || isLoading}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-zinc-900/20 active:scale-[0.99]",
        variants[variant],
        className,
      ].join(" ")}
    >
      {isLoading ? (
        <>
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          <span>Loading</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

