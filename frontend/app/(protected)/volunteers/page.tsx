"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Pagination } from "@/components/ui/Pagination";
import { Select } from "@/components/ui/Select";
import { api } from "@/lib/api";
import type { Paginated, Volunteer, VolunteerStatus } from "@/lib/types";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("");
}

export default function VolunteersPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"" | VolunteerStatus>("");
  const [page, setPage] = useState(1);

  const [data, setData] = useState<Paginated<Volunteer> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const query = useMemo(() => ({ q, status, page }), [q, status, page]);

  useEffect(() => {
    let mounted = true;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        // Expected backend: GET /volunteers?q=&status=&page=
        const res = await api.get("/volunteers", { params: query });
        if (!mounted) return;
        setData(res.data);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message ?? "Failed to load volunteers");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    run();
    return () => {
      mounted = false;
    };
  }, [query]);

  async function toggleStatus(v: Volunteer) {
    try {
      // backend supports both /toggle-status and /status
      await api.patch(`/volunteers/${v.id}/status`);
      // re-fetch current page
      const res = await api.get("/volunteers", { params: query });
      setData(res.data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to toggle status");
    }
  }

  const rows = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-semibold">Volunteers</div>
          <div className="mt-1 text-sm text-zinc-600">
            Search, filter, and manage volunteer records.
          </div>
        </div>
        <Link href="/volunteers/new">
          <Button>Add Volunteer</Button>
        </Link>
      </div>

      <Card
        title="Filters"
        right={
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setQ("");
              setStatus("");
              setPage(1);
            }}
          >
            Reset
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="Search"
            placeholder="name / email / mobile"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
          />
          <Select
            label="Status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as any);
              setPage(1);
            }}
          >
            <option value="">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </div>
      </Card>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <Card title="Volunteer List">
        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-zinc-500">
              <tr className="border-b border-zinc-200">
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Mobile</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="py-6 text-zinc-600" colSpan={5}>
                    Loading...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td className="py-6 text-zinc-600" colSpan={5}>
                    No volunteers found.
                  </td>
                </tr>
              ) : (
                rows.map((v) => (
                  <tr key={v.id} className="border-b border-zinc-100">
                    <td className="py-3 pr-4 font-medium text-zinc-900">
                      <div className="flex items-center gap-3">
                        {v.profile_image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            alt={v.name}
                            src={v.profile_image}
                            className="h-9 w-9 rounded-full object-cover ring-1 ring-zinc-200"
                          />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                            {initials(v.name)}
                          </div>
                        )}
                        <div>{v.name}</div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-zinc-700">{v.email}</td>
                    <td className="py-3 pr-4 text-zinc-700">
                      {v.country_code} {v.mobile}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={[
                          "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                          v.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-zinc-100 text-zinc-700",
                        ].join(" ")}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 pr-2">
                      <div className="flex justify-end gap-2">
                        <Link href={`/volunteers/${v.id}/edit`}>
                          <Button variant="secondary" type="button">
                            Edit
                          </Button>
                        </Link>
                        <Button
                          variant="secondary"
                          type="button"
                          onClick={() => toggleStatus(v)}
                        >
                          Toggle
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="space-y-3 md:hidden">
          {loading ? (
            <div className="py-6 text-sm text-zinc-600">Loading...</div>
          ) : rows.length === 0 ? (
            <div className="py-6 text-sm text-zinc-600">No volunteers found.</div>
          ) : (
            rows.map((v) => (
              <div
                key={v.id}
                className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {v.profile_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt={v.name}
                        src={v.profile_image}
                        className="h-11 w-11 rounded-full object-cover ring-1 ring-zinc-200"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                        {initials(v.name)}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">
                        {v.name}
                      </div>
                      <div className="text-xs text-zinc-600">{v.email}</div>
                      <div className="text-xs text-zinc-600">
                        {v.country_code} {v.mobile}
                      </div>
                    </div>
                  </div>
                  <span
                    className={[
                      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                      v.status === "active"
                        ? "bg-green-50 text-green-700"
                        : "bg-zinc-100 text-zinc-700",
                    ].join(" ")}
                  >
                    {v.status}
                  </span>
                </div>

                <div className="mt-3 flex gap-2">
                  <Link className="flex-1" href={`/volunteers/${v.id}/edit`}>
                    <Button className="w-full" variant="secondary" type="button">
                      Edit
                    </Button>
                  </Link>
                  <Button
                    className="flex-1"
                    variant="secondary"
                    type="button"
                    onClick={() => toggleStatus(v)}
                  >
                    Toggle
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {meta ? (
          <div className="mt-4">
            <Pagination
              page={meta.current_page}
              lastPage={meta.last_page}
              onPage={setPage}
            />
          </div>
        ) : null}
      </Card>
    </div>
  );
}

