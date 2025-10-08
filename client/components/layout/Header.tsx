import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, User, Heart, LogOut } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import CartDrawer from "@/components/cart/CartDrawer";
import FavoritesDrawer from "@/components/favorites/FavoritesDrawer";
import SearchBar from "@/components/catalog/SearchBar";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const [openCart, setOpenCart] = useState(false);
  const [openFav, setOpenFav] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-xl">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">U</span>
            <span>Super U Xpress</span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/categories" className="hover:text-foreground">Catégories</Link>
            <Link to="/promotions" className="hover:text-foreground">Promotions</Link>
            <Link to="/catalog" className="hover:text-foreground">Catalogue</Link>
          </nav>
        </div>

        <div className="flex-1 max-w-xl mx-6 hidden md:block">
          <SearchBar onPick={(p) => navigate(`/product/${p.id}`)} />
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Favoris"
            className="relative hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent"
            title="Favoris"
            onClick={() => setOpenFav(true)}
          >
            <Heart className="h-5 w-5" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 h-5 min-w-[1.25rem] rounded-full bg-rose-600 px-1 text-center text-xs font-semibold text-white">
                {favorites.length}
              </span>
            )}
          </button>
          {user ? (
            <div className="relative group">
              <button
                aria-label="Compte"
                className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-accent"
                title="Mon compte"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-semibold">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden sm:inline text-sm">{user.name}</span>
              </button>
              <div className="invisible absolute right-0 z-40 mt-2 w-48 rounded-md border bg-white p-2 shadow-xl group-hover:visible">
                <Link to="/" className="block rounded px-2 py-1.5 text-sm hover:bg-accent">Mes commandes</Link>
                <button onClick={logout} className="mt-1 flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-accent">
                  <LogOut className="h-4 w-4" /> Se déconnecter
                </button>
              </div>
            </div>
          ) : (
            <Link
              aria-label="Compte"
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 hover:bg-accent"
              to={`/auth/login?next=${encodeURIComponent(location.pathname + location.search + location.hash)}`}
              title="Se connecter"
            >
              <User className="h-5 w-5" />
              <span className="hidden sm:inline text-sm">Se connecter</span>
            </Link>
          )}
          <button
            aria-label="Panier"
            className="relative h-10 w-10 inline-flex items-center justify-center rounded-md hover:bg-accent"
            onClick={() => setOpenCart(true)}
            title="Panier"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 h-5 min-w-[1.25rem] rounded-full bg-primary px-1 text-center text-xs font-semibold text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="md:hidden border-t">
        <div className="container py-2">
          <div className="flex items-center gap-2 rounded-md border px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <SearchBar onPick={(p) => navigate(`/product/${p.id}`)} compact />
          </div>
        </div>
      </div>

      {openCart && <CartDrawer onClose={() => setOpenCart(false)} />}
      {openFav && <FavoritesDrawer onClose={() => setOpenFav(false)} />}
    </header>
  );
}
