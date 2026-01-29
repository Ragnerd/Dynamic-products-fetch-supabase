import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) return notFound();

  return (
    <div className="p-6 max-w-xl mx-auto border rounded-xl bg-white space-y-3">
      <h1 className="text-2xl font-bold">{data.title}</h1>

      <span className="inline-block text-sm px-3 py-1 rounded-full bg-gray-100 capitalize text-gray-700">
        {data.category}
      </span>

      <p className="text-lg font-semibold">৳ {data.price}</p>

      <p className="text-sm text-gray-500">
        Created on
        {new Date(data.created_at).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </p>
    </div>
  );
}
