import { useMemo, useState } from "react";
import { categories } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/catalog/ProductCard";

export default function Index() {
  const { products } = useCart();
  const [activeCat, setActiveCat] = useState<string>("Tous");
  const filtered = useMemo(
    () =>
      products.filter((p) =>
        activeCat === "Tous" ? true : p.category === activeCat,
      ),
    [products, activeCat],
  );

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="container grid gap-6 py-14 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Fini la file d'attente à Super U.
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Faites vos courses en ligne, on vous les prépare. Simple, rapide
              et sécurisé.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border bg-white p-3 shadow-sm">
                Retrait en magasin
              </div>
              <div className="rounded-lg border bg-white p-3 shadow-sm">
                Paiement sécurisé
              </div>
              <div className="rounded-lg border bg-white p-3 shadow-sm">
                Créneau 10h - 19h
              </div>
              <div className="rounded-lg border bg-white p-3 shadow-sm">
                Code de retrait unique
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#catalogue" className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground">Commencer mes courses</a>
              <a href="#categories" className="rounded-md border px-4 py-2 font-medium hover:bg-accent">Explorer le catalogue</a>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1584907797075-c5309f62b210?q=80&w=1200&auto=format&fit=crop"
              alt="Courses préparées"
              className="mx-auto w-full max-w-md rounded-xl border shadow-md"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section id="categories" className="container py-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Catégories</h2>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {(["Tous", ...categories] as string[]).map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
                activeCat === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-white hover:bg-accent"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section id="promos" className="container pb-6">
        <div className="rounded-xl border bg-gradient-to-r from-primary/10 via-white to-primary/10 p-5">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-semibold uppercase tracking-wide text-primary">Promo</div>
              <div className="text-lg font-medium">-10% sur les Fruits & Légumes ce week-end</div>
            </div>
            <a href="#catalogue" className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">J'en profite</a>
          </div>
        </div>
      </section>

      <section id="catalogue" className="container pb-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Catalogue</h2>
          <a href="#catalogue" className="text-sm text-primary underline-offset-4 hover:underline">
            Voir toutes les promotions
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
