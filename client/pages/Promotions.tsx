import { products } from "@/data/products";
import ProductCard from "@/components/catalog/ProductCard";

export default function Promotions() {
  const featured = products.slice(0, 8);
  return (
    <div className="container py-10">
      <div className="mb-6">
        <img src="https://images.unsplash.com/photo-1543164577-0e4a31b2cdde?q=80&w=1600&auto=format&fit=crop" alt="Promotions" className="w-full rounded-xl border object-cover" />
      </div>
      <h1 className="text-2xl font-bold">Promotions</h1>
      <p className="mt-1 text-muted-foreground">Profitez de nos meilleures offres du moment.</p>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
