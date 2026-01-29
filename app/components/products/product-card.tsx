import Link from "next/link";

type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="
        block rounded-xl border bg-gray-200 p-5
        hover:bg-white hover:shadow-sm hover:-translate-y-0.5
        transition-all
      "
    >
      <h3 className="font-semibold text-base text-gray-900">{product.title}</h3>

      <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700 capitalize">
        {product.category}
      </span>

      <p className="mt-4 font-semibold text-gray-900">৳ {product.price}</p>
    </Link>
  );
}
