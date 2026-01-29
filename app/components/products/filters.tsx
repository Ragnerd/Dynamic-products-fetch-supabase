"use client";

import * as Select from "@radix-ui/react-select";
import { ChevronDown, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition, useEffect, useState } from "react";

const categoryLabels: Record<string, string> = {
  all: "All Categories",
  tshirt: "T-shirt",
  hoodie: "Hoodie",
  jogger: "Jogger",
};

const sortLabels: Record<string, string> = {
  newest: "Newest First",
  price_asc: "Price: Low → High",
  price_desc: "Price: High → Low",
};

export default function ProductFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const searchParam = params.get("search") ?? "";
  const catParam = params.get("cat") ?? "all";
  const sortParam = params.get("sort") ?? "newest";

  /* keep input fully local */
  const [input, setInput] = useState(searchParam);

  /* debounce search → update URL */
  useEffect(() => {
    const id = setTimeout(() => {
      if (input !== searchParam) {
        updateParam("search", input);
      }
    }, 300);

    return () => clearTimeout(id);
  }, [input]);

  function updateParam(key: string, value: string) {
    const sp = new URLSearchParams(params.toString());

    if (!value || value === "all") sp.delete(key);
    else sp.set(key, value);

    sp.delete("page"); // reset pagination on filter change

    startTransition(() => {
      router.push(`/products?${sp.toString()}`);
    });
  }

  function clearAll() {
    setInput("");
    startTransition(() => {
      router.push("/products");
    });
  }

  const triggerClass =
    "border rounded-md px-4 py-2 flex items-center justify-between gap-2 min-w-[180px] bg-white text-sm font-medium hover:bg-gray-50";

  const contentClass =
    "z-50 bg-white border rounded-md shadow-lg overflow-hidden";

  const itemClass =
    "px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 focus:bg-gray-100 outline-none";

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 bg-white p-4 rounded-xl border shadow-sm">
      {/* Search */}
      <div className="relative flex-1">
        <input
          value={input}
          placeholder="Search products..."
          className="w-full border rounded-md px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-black/10"
          onChange={(e) => setInput(e.target.value)}
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>
      </div>

      {/* Category */}
      <Select.Root
        value={catParam}
        onValueChange={(v) => updateParam("cat", v)}
      >
        <Select.Trigger className={triggerClass}>
          <span>{categoryLabels[catParam]}</span>
          <ChevronDown size={16} className="opacity-60" />
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            className={contentClass}
            position="popper"
            sideOffset={6}
            align="start"
          >
            <Select.Viewport>
              <Select.Item value="all" className={itemClass}>
                All Categories
              </Select.Item>
              <Select.Item value="tshirt" className={itemClass}>
                T-shirt
              </Select.Item>
              <Select.Item value="hoodie" className={itemClass}>
                Hoodie
              </Select.Item>
              <Select.Item value="jogger" className={itemClass}>
                Jogger
              </Select.Item>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {/* Sort */}
      <Select.Root
        value={sortParam}
        onValueChange={(v) => updateParam("sort", v)}
      >
        <Select.Trigger className={triggerClass}>
          <span>{sortLabels[sortParam]}</span>
          <ChevronDown size={16} className="opacity-60" />
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            className={contentClass}
            position="popper"
            sideOffset={6}
            align="start"
          >
            <Select.Viewport>
              <Select.Item value="newest" className={itemClass}>
                Newest First
              </Select.Item>
              <Select.Item value="price_asc" className={itemClass}>
                Price: Low → High
              </Select.Item>
              <Select.Item value="price_desc" className={itemClass}>
                Price: High → Low
              </Select.Item>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {/* Clear */}
      {(searchParam || catParam !== "all" || sortParam !== "newest") && (
        <button
          onClick={clearAll}
          className="flex items-center gap-1 text-sm px-3 py-2 border rounded-md hover:bg-gray-100 transition"
        >
          <X size={14} />
          Clear
        </button>
      )}

      {isPending && <span className="text-sm text-gray-500">Loading…</span>}
    </div>
  );
}
