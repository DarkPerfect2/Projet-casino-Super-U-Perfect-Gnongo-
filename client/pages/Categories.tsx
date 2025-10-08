import { categories, products } from "@/data/products";
import { Link } from "react-router-dom";

export default function Categories() {
  const coverFor = (cat: string) =>
    products.find((p) => p.category === cat)?.image ||
    "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=1200&auto=format&fit=crop";
  return (
    <div className="container py-10">
      <div className="mb-6">
        <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop" alt="Catégories" className="w-full rounded-xl border object-cover" />
      </div>
      <h1 className="text-2xl font-bold">Catégories</h1>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <Link key={c} to={`/catalog?category=${encodeURIComponent(c)}`} className="group overflow-hidden rounded-xl border bg-white">
            <div className="relative aspect-[4/3]">
              <img src={coverFor(c)} alt={c} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-3 font-medium">{c}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
