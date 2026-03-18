"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { api } from "@/lib/api";

type Stats = {
  total: number;
  active: number;
  inactive: number;
};

function StatCard({
  title,
  value,
  subtitle,
  tone,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  tone: "neutral" | "success" | "muted";
}) {
  const tones: Record<typeof tone, { ring: string; bg: string; dot: string }> = {
    neutral: {
      ring: "ring-zinc-900/10",
      bg: "bg-zinc-900",
      dot: "bg-white/90",
    },
    success: {
      ring: "ring-green-900/10",
      bg: "bg-green-600",
      dot: "bg-white/90",
    },
    muted: {
      ring: "ring-zinc-900/10",
      bg: "bg-zinc-500",
      dot: "bg-white/90",
    },
  };

  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-sm shadow-zinc-900/5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-zinc-600">{title}</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">
            {value}
          </div>
          <div className="mt-1 text-xs text-zinc-500">{subtitle}</div>
        </div>
        <div
          className={[
            "flex h-11 w-11 items-center justify-center rounded-2xl ring-1",
            tones[tone].ring,
            tones[tone].bg,
          ].join(" ")}
        >
          <div className={["h-2.5 w-2.5 rounded-full", tones[tone].dot].join(" ")} />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        // Expected backend: GET /volunteers/stats => { total, active, inactive }
        const res = await api.get("/volunteers/stats");
        if (!mounted) return;
        setStats(res.data);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message ?? "Failed to load stats");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    run();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-semibold tracking-tight">Dashboard</div>
        <div className="mt-1 text-sm text-zinc-600">
          Overview of volunteer counts.
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Volunteers"
          value={loading ? "—" : stats?.total ?? "—"}
          subtitle="All volunteers in the system"
          tone="neutral"
        />
        <StatCard
          title="Active"
          value={loading ? "—" : stats?.active ?? "—"}
          subtitle="Currently active volunteers"
          tone="success"
        />
        <StatCard
          title="Inactive"
          value={loading ? "—" : stats?.inactive ?? "—"}
          subtitle="Paused / inactive volunteers"
          tone="muted"
        />
      </div>

      <Card title="Quick tips">
        <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600">
          <li>Use the Volunteers page to search, filter, and edit records.</li>
          <li>Upload a profile image while adding/editing a volunteer.</li>
          <li>Use “Toggle” to quickly switch active/inactive status.</li>
        </ul>
      </Card>
    </div>
  );
}

