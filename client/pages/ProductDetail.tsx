import { useParams } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { add } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container py-10">
        <div className="rounded-md border bg-white p-6">Produit introuvable.</div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img src={product.image} alt={product.name} className="w-full rounded-xl border object-cover" />
        </div>
        <div>
          <div className="text-sm text-muted-foreground">{product.category}</div>
          <h1 className="mt-1 text-2xl font-bold">{product.name}</h1>
          <div className="mt-2 text-2xl font-extrabold">{product.price.toLocaleString()} FCFA</div>
          <div className="mt-2 text-sm text-muted-foreground">
            {product.stock > 0 ? `En stock (${product.stock})` : "Rupture"} · {product.perishable ? "Périssable" : "Non périssable"} · {"★".repeat(Math.round(product.rating))}
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-sm">Quantité</label>
              <div className="mt-2 flex items-center gap-2">
                <button className="h-9 w-9 rounded-md border" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <div className="min-w-10 text-center">{qty}</div>
                <button className="h-9 w-9 rounded-md border" onClick={() => setQty(qty + 1)}>+</button>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground" onClick={() => add(product, qty)}>Ajouter au panier</button>
              <button
                aria-label="Favori"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-md border ${isFavorite(product.id) ? "bg-rose-50 text-rose-600 border-rose-200" : "bg-white"}`}
                onClick={() => toggle(product)}
                title={isFavorite(product.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
              >
                <Heart className={`h-5 w-5 ${isFavorite(product.id) ? "fill-current" : ""}`} />
              </button>
            </div>
            <div className="rounded-md border bg-white p-4 text-sm text-muted-foreground">
              Retrait en magasin entre 10h et 19h. Paiement sécurisé (Mobile Money, Carte Bancaire).
            </div>
          </div>
          <div className="mt-8">
            <h2 className="font-semibold">Description</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Un produit de qualité sélectionné par Super U, idéal pour vos courses du quotidien. Fraîcheur garantie et prix transparents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
