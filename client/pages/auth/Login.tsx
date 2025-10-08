import { useAuth } from "@/context/AuthContext";
import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const next = params.get("next") || "/";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email || null, phone || null, pw);
      navigate(next);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh]">
      <div className="container grid gap-10 py-12 md:grid-cols-2 md:items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1587825140400-5c7d3f3d02fb?q=80&w=1200&auto=format&fit=crop"
            alt="Courses rapides Super U"
            className="w-full rounded-xl border object-cover shadow"
          />
        </div>
        <div className="mx-auto w-full max-w-md rounded-xl border bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold">Se connecter</h1>
          <form className="mt-4 space-y-3" onSubmit={onSubmit}>
            <div>
              <label className="text-sm">Email</label>
              <input className="mt-1 w-full rounded-md border px-3 py-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="text-sm">Téléphone</label>
              <input className="mt-1 w-full rounded-md border px-3 py-2" placeholder="ex: 0700000000" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <div className="mt-1 text-xs text-muted-foreground">Renseignez l'un des deux: email ou téléphone.</div>
            </div>
            <div>
              <label className="text-sm">Mot de passe</label>
              <input type="password" className="mt-1 w-full rounded-md border px-3 py-2" value={pw} onChange={(e) => setPw(e.target.value)} required />
            </div>
            <button disabled={loading || (!email && !phone)} className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-50">
              {loading ? "..." : "Se connecter"}
            </button>
          </form>
          <div className="mt-3 text-sm text-muted-foreground">
            Pas de compte ? <Link className="text-primary underline" to={`/auth/register?next=${encodeURIComponent(next)}`}>Créer un compte</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
