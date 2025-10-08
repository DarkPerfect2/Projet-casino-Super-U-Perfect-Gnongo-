import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Product } from "@/data/products";

export type Favorite = Product["id"];

type FavoritesContextValue = {
  favorites: Favorite[];
  isFavorite: (id: Favorite) => boolean;
  toggle: (product: Product) => void;
  remove: (id: Favorite) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id: Favorite) => favorites.includes(id);

  const toggle = (product: Product) => {
    setFavorites((prev) =>
      prev.includes(product.id)
        ? prev.filter((f) => f !== product.id)
        : [...prev, product.id],
    );
  };

  const remove = (id: Favorite) => setFavorites((prev) => prev.filter((f) => f !== id));

  const value = useMemo(() => ({ favorites, isFavorite, toggle, remove }), [favorites]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
};
