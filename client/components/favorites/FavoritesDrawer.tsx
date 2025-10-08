import { useFavorites } from "@/context/FavoritesContext";
import { useCart } from "@/context/CartContext";
import { X } from "lucide-react";
import { products } from "@/data/products";

export default function FavoritesDrawer({ onClose }: { onClose: () => void }) {
  const { favorites, remove } = useFavorites();
  const { add } = useCart();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="h-full w-full bg-black/40" onClick={onClose} />
      <aside className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h3 className="text-lg font-semibold">Mes Favoris</h3>
          <button onClick={onClose} className="rounded-md p-1 hover:bg-accent">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 divide-y overflow-y-auto">
          {favProducts.length === 0 && (
            <div className="p-6 text-sm text-muted-foreground">Aucun favori pour l'instant.</div>
          )}
          {favProducts.map((p) => (
            <div key={p.id} className="flex gap-3 p-4">
              <img src={p.image} alt={p.name} className="h-16 w-16 rounded-md object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate font-medium">{p.name}</div>
                  <button className="text-xs text-muted-foreground hover:text-foreground" onClick={() => remove(p.id)}>Retirer</button>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{p.price.toLocaleString()} FCFA</div>
                <div className="mt-2 flex items-center gap-2">
                  <button className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground" onClick={() => add(p, 1)}>
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
