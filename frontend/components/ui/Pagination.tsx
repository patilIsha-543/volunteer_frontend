"use client";

import { Button } from "@/components/ui/Button";

export function Pagination({
  page,
  lastPage,
  onPage,
}: {
  page: number;
  lastPage: number;
  onPage: (page: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm text-zinc-600">
        Page <span className="font-medium text-zinc-900">{page}</span> of{" "}
        <span className="font-medium text-zinc-900">{lastPage}</span>
      </div>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        >
          Prev
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={page >= lastPage}
          onClick={() => onPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

