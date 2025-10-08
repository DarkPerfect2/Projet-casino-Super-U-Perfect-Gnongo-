import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop" alt="404" className="mx-auto mb-6 w-full max-w-md rounded-xl border object-cover shadow" />
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <p className="text-lg text-muted-foreground mb-4">Page introuvable</p>
        <a href="/" className="inline-flex rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground">Retour à l'accueil</a>
      </div>
    </div>
  );
};

export default NotFound;
