import { useCart } from "@/context/CartContext";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, subtotal, update, remove } = useCart();
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="h-full w-full bg-black/40" onClick={onClose} />
      <aside className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h3 className="text-lg font-semibold">Mon Panier</h3>
          <button onClick={onClose} className="rounded-md p-1 hover:bg-accent">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 divide-y overflow-y-auto">
          {items.length === 0 && (
            <div className="p-6 text-sm text-muted-foreground">
              Votre panier est vide.
            </div>
          )}
          {items.map((line) => (
            <div key={line.product.id} className="flex gap-3 p-4">
              <img
                src={line.product.image}
                alt={line.product.name}
                className="h-16 w-16 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="truncate font-medium">{line.product.name}</div>
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => remove(line.product.id)}
                  >
                    Retirer
                  </button>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {line.product.price.toLocaleString()} FCFA
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    className="h-8 w-8 rounded-md border"
                    onClick={() => update(line.product.id, line.quantity - 1)}
                  >
                    −
                  </button>
                  <div className="min-w-8 text-center">{line.quantity}</div>
                  <button
                    className="h-8 w-8 rounded-md border"
                    onClick={() => update(line.product.id, line.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t p-4">
          <div className="flex items-center justify-between font-medium">
            <span>Sous-total</span>
            <span>{subtotal.toLocaleString()} FCFA</span>
          </div>
          <Link
            to="/checkout"
            onClick={onClose}
            className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-primary px-3 py-2 font-medium text-primary-foreground hover:bg-primary/90"
          >
            Valider ma commande
          </Link>
          <div className="mt-2 text-xs text-muted-foreground">
            Retrait en magasin, créneau à choisir à l'étape suivante.
          </div>
        </div>
      </aside>
    </div>
  );
}
