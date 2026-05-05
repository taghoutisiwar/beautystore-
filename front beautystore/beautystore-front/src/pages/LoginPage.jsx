import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import * as authService from "../services/authService";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", motDePasse: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await authService.login(form.email, form.motDePasse);
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Identifiants incorrects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 440 }}>

        {/* Card */}
        <div className="shadow-lg" style={{ borderRadius: 20, overflow: "hidden", border: "1px solid var(--cream-border)" }}>

          {/* Header */}
          <div className="text-center py-5 px-4" style={{ background: "linear-gradient(135deg, var(--rose) 0%, var(--rose-deep) 100%)" }}>
            <div style={{ fontSize: "2.5rem" }}>🌸</div>
            <h1 className="font-display mt-2 mb-1" style={{ color: "white", fontSize: "1.9rem", fontWeight: 300, letterSpacing: "0.1em" }}>
              Beauty<em>store</em>
            </h1>
            <p style={{ color: "var(--rose-light)", fontSize: "0.82rem", letterSpacing: "0.08em" }}>Votre espace beauté</p>
          </div>

          {/* Form */}
          <div className="px-4 py-4" style={{ background: "white" }}>
            <h2 className="mb-4" style={{ fontSize: "1.15rem", fontWeight: 500, color: "var(--text-dark)" }}>
              Connexion
            </h2>

            {error && (
              <div className="alert py-2 px-3 mb-3" style={{ background: "#fff0ee", border: "1px solid #f5c6c0", color: "var(--rose-deep)", borderRadius: 10, fontSize: "0.83rem" }}>
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>Email</label>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange} required
                  placeholder="exemple@email.com"
                  className="form-control"
                  style={{ borderRadius: 10, border: "1px solid var(--cream-border)", fontSize: "0.88rem", padding: "0.65rem 1rem", background: "var(--cream)" }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>Mot de passe</label>
                <input
                  type="password" name="motDePasse" value={form.motDePasse} onChange={handleChange} required
                  placeholder="••••••••"
                  className="form-control"
                  style={{ borderRadius: 10, border: "1px solid var(--cream-border)", fontSize: "0.88rem", padding: "0.65rem 1rem", background: "var(--cream)" }}
                />
              </div>

              <button
                type="submit" disabled={loading}
                className="w-100 btn"
                style={{ background: "linear-gradient(135deg, var(--rose) 0%, var(--rose-deep) 100%)", color: "white", borderRadius: 10, padding: "0.7rem", fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.1em", border: "none", opacity: loading ? 0.7 : 1 }}
              >
                {loading ? "Connexion..." : "Se connecter"}
              </button>
            </form>

            <p className="text-center mt-4 mb-0" style={{ fontSize: "0.82rem", color: "var(--text-light)" }}>
              Pas encore de compte ?{" "}
              <Link to="/register" style={{ color: "var(--rose-deep)", fontWeight: 500, textDecoration: "none" }}>
                Créer un compte
              </Link>
            </p>
          </div>
        </div>

        {/* Déco bas */}
        <p className="text-center mt-3" style={{ fontSize: "0.72rem", color: "var(--text-light)", letterSpacing: "0.1em" }}>
          © 2025 Beautystore · Tunis, Tunisie
        </p>
      </div>
    </div>
  );
}