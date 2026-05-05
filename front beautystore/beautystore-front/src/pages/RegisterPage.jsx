import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import * as authService from "../services/authService";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ nom: "", prenom: "", email: "", motDePasse: "", telephone: "", adresse: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const data = await authService.register(form);
      login(data);
      navigate("/");
    } catch (err) {
      const serverErrors = err.response?.data;
      if (typeof serverErrors === "object" && !serverErrors.error) {
        setErrors(serverErrors);
      } else {
        setErrors({ global: serverErrors?.error || "Une erreur est survenue" });
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (field) => ({
    borderRadius: 10,
    border: `1px solid ${errors[field] ? "#f5c6c0" : "var(--cream-border)"}`,
    fontSize: "0.88rem",
    padding: "0.65rem 1rem",
    background: errors[field] ? "#fff8f7" : "var(--cream)",
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
      <div style={{ width: "100%", maxWidth: 520 }}>

        <div className="shadow-lg" style={{ borderRadius: 20, overflow: "hidden", border: "1px solid var(--cream-border)" }}>

          {/* Header */}
          <div className="text-center py-4 px-4" style={{ background: "linear-gradient(135deg, var(--rose) 0%, var(--rose-deep) 100%)" }}>
            <div style={{ fontSize: "2.2rem" }}>🌸</div>
            <h1 className="font-display mt-2 mb-1" style={{ color: "white", fontSize: "1.8rem", fontWeight: 300, letterSpacing: "0.1em" }}>
              Beauty<em>store</em>
            </h1>
            <p style={{ color: "var(--rose-light)", fontSize: "0.8rem", letterSpacing: "0.08em" }}>Rejoignez notre communauté beauté</p>
          </div>

          {/* Form */}
          <div className="px-4 py-4" style={{ background: "white" }}>
            <h2 className="mb-4" style={{ fontSize: "1.15rem", fontWeight: 500, color: "var(--text-dark)" }}>
              Créer un compte
            </h2>

            {errors.global && (
              <div className="alert py-2 px-3 mb-3" style={{ background: "#fff0ee", border: "1px solid #f5c6c0", color: "var(--rose-deep)", borderRadius: 10, fontSize: "0.83rem" }}>
                ⚠️ {errors.global}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Nom + Prénom */}
              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>
                    Nom <span style={{ color: "var(--rose-deep)" }}>*</span>
                  </label>
                  <input type="text" name="nom" value={form.nom} onChange={handleChange} required placeholder="Ben Ali" className="form-control" style={inputStyle("nom")} />
                  {errors.nom && <p style={{ fontSize: "0.72rem", color: "var(--rose-deep)", marginTop: 4 }}>⚠️ {errors.nom}</p>}
                </div>
                <div className="col-6">
                  <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>
                    Prénom <span style={{ color: "var(--rose-deep)" }}>*</span>
                  </label>
                  <input type="text" name="prenom" value={form.prenom} onChange={handleChange} required placeholder="Sarra" className="form-control" style={inputStyle("prenom")} />
                  {errors.prenom && <p style={{ fontSize: "0.72rem", color: "var(--rose-deep)", marginTop: 4 }}>⚠️ {errors.prenom}</p>}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>
                  Email <span style={{ color: "var(--rose-deep)" }}>*</span>
                </label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="sarra@email.com" className="form-control" style={inputStyle("email")} />
                {errors.email && <p style={{ fontSize: "0.72rem", color: "var(--rose-deep)", marginTop: 4 }}>⚠️ {errors.email}</p>}
              </div>

              <div className="mb-3">
                <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>
                  Mot de passe <span style={{ color: "var(--rose-deep)" }}>*</span>
                </label>
                <input type="password" name="motDePasse" value={form.motDePasse} onChange={handleChange} required placeholder="Minimum 6 caractères" className="form-control" style={inputStyle("motDePasse")} />
                {errors.motDePasse && <p style={{ fontSize: "0.72rem", color: "var(--rose-deep)", marginTop: 4 }}>⚠️ {errors.motDePasse}</p>}
              </div>

              <div className="mb-3">
                <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>Téléphone</label>
                <input type="text" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+216 XX XXX XXX" className="form-control" style={inputStyle("telephone")} />
              </div>

              <div className="mb-4">
                <label className="form-label" style={{ fontSize: "0.82rem", color: "var(--text-mid)", fontWeight: 500 }}>Adresse</label>
                <input type="text" name="adresse" value={form.adresse} onChange={handleChange} placeholder="12 rue des Roses, Tunis" className="form-control" style={inputStyle("adresse")} />
              </div>

              <button
                type="submit" disabled={loading}
                className="w-100 btn"
                style={{ background: "linear-gradient(135deg, var(--rose) 0%, var(--rose-deep) 100%)", color: "white", borderRadius: 10, padding: "0.7rem", fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.1em", border: "none", opacity: loading ? 0.7 : 1 }}
              >
                {loading ? "Création..." : "Créer mon compte"}
              </button>
            </form>

            <p className="text-center mt-4 mb-0" style={{ fontSize: "0.82rem", color: "var(--text-light)" }}>
              Déjà un compte ?{" "}
              <Link to="/login" style={{ color: "var(--rose-deep)", fontWeight: 500, textDecoration: "none" }}>
                Se connecter
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center mt-3" style={{ fontSize: "0.72rem", color: "var(--text-light)", letterSpacing: "0.1em" }}>
          © 2025 Beautystore · Tunis, Tunisie
        </p>
      </div>
    </div>
  );
}