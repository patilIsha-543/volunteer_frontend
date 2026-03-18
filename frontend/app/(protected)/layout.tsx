"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { clearToken, isAuthed } from "@/lib/auth";
import { Button } from "@/components/ui/Button";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthed()) router.replace("/login");
  }, [router]);

  function logout() {
    clearToken();
    router.replace("/login");
  }

  const nav = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/volunteers", label: "Volunteers" },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-zinc-900" />
            <div>
              <div className="text-sm font-semibold leading-4">
                Volunteer Management
              </div>
              <div className="text-xs text-zinc-600">Mini system</div>
            </div>
          </div>
          <nav className="flex items-center gap-2">
            {nav.map((n) => {
              const active = pathname?.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={[
                    "rounded-lg px-3 py-2 text-sm font-medium transition",
                    active ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100",
                  ].join(" ")}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <Button type="button" variant="secondary" onClick={logout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6">{children}</main>
    </div>
  );
}

