"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  current: number;
  total: number;
};

export default function Pagination({ current, total }: Props) {
  const router = useRouter();
  const params = useSearchParams();

  function goTo(page: number) {
    const sp = new URLSearchParams(params.toString());
    sp.set("page", String(page));
    router.push(`/products?${sp.toString()}`);
  }

  if (total <= 1) return null;

  return (
    <div className="flex justify-center gap-3 mt-6">
      <button
        disabled={current === 1}
        onClick={() => goTo(current - 1)}
        className="px-4 py-2 border rounded disabled:opacity-40 hover:bg-gray-100"
      >
        Prev
      </button>

      <span className="px-4 py-2 text-sm text-gray-600">
        Page {current} of {total}
      </span>

      <button
        disabled={current === total}
        onClick={() => goTo(current + 1)}
        className="px-4 py-2 border rounded disabled:opacity-40 hover:bg-gray-100"
      >
        Next
      </button>
    </div>
  );
}
