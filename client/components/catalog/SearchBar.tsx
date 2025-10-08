import { useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/data/products";

export default function SearchBar({
  onPick,
  compact,
}: {
  onPick: (p: Product) => void;
  compact?: boolean;
}) {
  const { products } = useCart();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [] as Product[];
    return products
      .filter((p) =>
        [p.name, p.category].join(" ").toLowerCase().includes(query),
      )
      .slice(0, 6);
  }, [q, products]);

  return (
    <div className="relative">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        placeholder="Rechercher un produit..."
        className={`w-full bg-white placeholder:text-muted-foreground focus:outline-none ${
          compact
            ? "h-9 text-sm"
            : "h-11 text-[15px]"
        } rounded-md border px-3 pr-10 shadow-sm focus:ring-2 focus:ring-primary/40`}
      />
      {focused && results.length > 0 && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-md border bg-white shadow-xl">
          {results.map((r) => (
            <button
              key={r.id}
              className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-accent"
              onClick={() => onPick(r)}
            >
              <img src={r.image} alt={r.name} className="h-9 w-9 shrink-0 rounded object-cover" />
              <div>
                <div className="text-sm font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.category}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
