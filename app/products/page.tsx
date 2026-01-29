import ProductFilters from "../components/products/filters";
import ProductCard from "../components/products/product-card";
import Pagination from "./pagination";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type SearchParams = {
  search?: string;
  cat?: string;
  sort?: string;
  page?: string;
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const supabase = createSupabaseServerClient();

  const search = params.search ?? "";
  const cat = params.cat ?? "";
  const sort = params.sort ?? "newest";
  const page = Number(params.page ?? "1");

  const LIMIT = 6;
  const from = (page - 1) * LIMIT;
  const to = from + LIMIT - 1;

  let query = supabase
    .from("products")
    .select("*", { count: "exact" });

  if (search) query = query.ilike("title", `%${search}%`);
  if (cat) query = query.eq("category", cat);

  if (sort === "price_asc") query = query.order("price", { ascending: true });
  if (sort === "price_desc") query = query.order("price", { ascending: false });
  if (sort === "newest")
    query = query.order("created_at", { ascending: false });

  const { data, count, error } = await query.range(from, to);

  if (error) {
    console.error(error);
    return <div className="p-6">Error loading products</div>;
  }

  const totalPages = Math.ceil((count ?? 0) / LIMIT);

  return (
    <div className="p-6 space-y-6">
      <ProductFilters />

      {data.length === 0 && (
        <p className="text-center text-gray-500">No products found</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gradient-to-br from-slate-50 via-white to-sky-50 p-4 rounded-2xl">
        {data.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Pagination current={page} total={totalPages} />
    </div>
  );
}
