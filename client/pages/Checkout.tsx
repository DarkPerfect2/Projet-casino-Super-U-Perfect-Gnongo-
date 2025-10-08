import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

type Step = "form" | "confirm";

type OrderResult = {
  reference: string;
  pickupCode: string; // temporary code
  expiresInHours: number;
};

function generateCode(len = 6) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < len; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState<Step>("form");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState<OrderResult | null>(null);

  const hasPerishable = useMemo(() => items.some((l) => l.product.perishable), [items]);
  const slots = useMemo(() => {
    const arr: string[] = [];
    for (let h = 10; h <= 19; h++) arr.push(`${h}h - ${h + 1}h`);
    return arr;
  }, []);

  const disabled = items.length === 0 || !slot || !name || !phone || !user;

  useEffect(() => {
    if (!user) {
      const next = location.pathname + location.search + location.hash;
      navigate(`/auth/login?next=${encodeURIComponent(next)}`);
    }
  }, [user, navigate, location]);

  const pay = async (method: "mobile" | "card") => {
    if (disabled) return;
    // Simulate payment success via aggregator
    await new Promise((r) => setTimeout(r, 700));
    const confirmation: OrderResult = {
      reference: `SU-${Date.now().toString().slice(-6)}`,
      pickupCode: generateCode(6),
      expiresInHours: hasPerishable ? 24 : 48,
    };
    setResult(confirmation);
    setStep("confirm");
    clear();
    console.log("Confirmation envoyée par Email/SMS", { method, confirmation });
  };

  return (
    <div className="container py-10">
      <h1 className="text-2xl font-bold">Valider ma commande</h1>

      {user && step === "form" && (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <section className="rounded-lg border bg-white p-4">
              <h2 className="font-semibold">Coordonnées</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm">Nom et Prénom</label>
                  <input className="mt-1 w-full rounded-md border px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm">Téléphone</label>
                  <input className="mt-1 w-full rounded-md border px-3 py-2" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>
            </section>

            <section className="rounded-lg border bg-white p-4">
              <h2 className="font-semibold">Choix du créneau (Retrait en magasin)</h2>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {slots.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSlot(s)}
                    className={`rounded-md border px-3 py-2 text-sm ${slot === s ? "bg-primary text-primary-foreground" : "bg-white hover:bg-accent"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-lg border bg-white p-4">
              <h2 className="font-semibold">Paiement sécurisé</h2>
              <p className="mt-1 text-sm text-muted-foreground">Choisissez votre mode de paiement via l'agrégateur CynetPay.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  disabled={disabled}
                  onClick={() => pay("mobile")}
                  className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-50"
                >
                  Mobile Money (Airtel / MTN)
                </button>
                <button
                  disabled={disabled}
                  onClick={() => pay("card")}
                  className="rounded-md border px-4 py-2 font-medium hover:bg-accent disabled:opacity-50"
                >
                  Carte Bancaire (Visa / Mastercard)
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Le paiement est simulé en environnement de développement.</p>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg border bg-white p-4">
              <h3 className="font-semibold">Récapitulatif</h3>
              <div className="mt-3 divide-y">
                {items.map((l) => (
                  <div key={l.product.id} className="flex items-center justify-between py-2 text-sm">
                    <span className="truncate pr-2">{l.quantity} × {l.product.name}</span>
                    <span>{(l.quantity * l.product.price).toLocaleString()} FCFA</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between font-medium">
                <span>Sous-total</span>
                <span>{subtotal.toLocaleString()} FCFA</span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">Retrait à l'heure choisie. Aucun frais de livraison.</div>
            </div>
          </aside>
        </div>
      )}

      {user && step === "confirm" && result && (
        <section className="mt-6 rounded-lg border bg-white p-6">
          <h2 className="text-xl font-semibold">Commande confirmée</h2>
          <p className="mt-2 text-muted-foreground">
            Merci {name}. Votre commande a bien été payée et enregistrée pour le créneau <span className="font-medium">{slot}</span>.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <img src="https://images.unsplash.com/photo-1601034913836-a819e3d76f5e?q=80&w=1200&auto=format&fit=crop" alt="Commande prête" className="w-full rounded-lg border object-cover" />
            </div>
            <div className="rounded-lg border bg-white p-4">
              <div className="text-xs text-muted-foreground">Référence</div>
              <div className="text-lg font-semibold">{result.reference}</div>
            </div>
            <div className="rounded-lg border bg-white p-4">
              <div className="text-xs text-muted-foreground">Code de Retrait Temporaire</div>
              <div className="text-lg font-semibold tracking-widest">{result.pickupCode}</div>
            </div>
            <div className="rounded-lg border bg-white p-4">
              <div className="text-xs text-muted-foreground">Expiration</div>
              <div className="text-lg font-semibold">{result.expiresInHours}h</div>
            </div>
          </div>
          <div className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
            Important : la commande expirera après {result.expiresInHours} heures ({hasPerishable ? "produits périssables" : "non périssables"}) si non récupérée. Aucun remboursement au-delà de ce délai.
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Un email/SMS contenant le récapitulatif et le code de retrait a été envoyé. À l'arrivée au point de retrait, présentez ce code. Un Code de Retrait Final vous sera transmis pour vérification d'identité.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground" onClick={() => navigate("/")}>Retour à l'accueil</button>
            <a href="#catalogue" className="rounded-md border px-4 py-2 font-medium hover:bg-accent">Voir le catalogue</a>
          </div>
        </section>
      )}
    </div>
  );
}
