import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { products } from "@/data/products";
import ProductCard from "@/components/catalog/ProductCard";

export default function Catalog() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const cat = params.get("category");
  const list = useMemo(() => (cat ? products.filter((p) => p.category === cat) : products), [cat]);
  return (
    <div className="container py-10">
      <div className="mb-6">
        <img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop" alt="Catalogue" className="w-full rounded-xl border object-cover" />
      </div>
      <h1 className="text-2xl font-bold">Catalogue {cat ? `· ${cat}` : ""}</h1>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
