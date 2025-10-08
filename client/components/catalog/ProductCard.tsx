import { Heart, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { Link } from "react-router-dom";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(product.id);
  return (
    <div id={`p-${product.id}`} className="group relative overflow-hidden rounded-xl border bg-white">
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] w-full overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
      <button
        aria-label="Favori"
        className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white ${fav ? "text-rose-600" : ""}`}
        onClick={() => toggle(product)}
        title={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
      >
        <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} />
      </button>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-sm text-muted-foreground">{product.category}</div>
            <Link to={`/product/${product.id}`} className="line-clamp-2 font-medium hover:underline">{product.name}</Link>
          </div>
          <div className="shrink-0 font-semibold">{product.price.toLocaleString()} FCFA</div>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
          <span>{product.stock > 0 ? `En stock (${product.stock})` : "Rupture"}</span>
          <span>{"★".repeat(Math.round(product.rating))}</span>
        </div>
        <button
          onClick={() => add(product, 1)}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> Ajouter au panier
        </button>
      </div>
    </div>
  );
}
