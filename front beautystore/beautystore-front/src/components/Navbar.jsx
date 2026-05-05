import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";
import { useState } from "react";

export default function Navbar() {
  const { user, logout: logoutCtx } = useAuth();
  const navigate = useNavigate();
  const [cartCount] = useState(0);

  const handleLogout = () => {
    logout();
    logoutCtx();
    navigate("/");
  };

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(250,246,241,0.96)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--cream-border)",
      padding: "0 2.5rem", height: 70,
      display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>

      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.7rem", fontWeight: 300,
          letterSpacing: "0.1em", color: "var(--text-dark)"
        }}>
          Beauty<em style={{ color: "var(--rose-deep)" }}>store</em>
        </span>
      </Link>

      {/* Liens catégories */}
      <ul className="d-none d-md-flex list-unstyled mb-0 gap-4">
        {["Visage", "Corps", "Maquillage", "Parfums"].map(cat => (
          <li key={cat}>
            <Link to={`/?cat=${cat.toUpperCase()}`} style={{
              fontSize: "0.75rem", letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--text-mid)",
              textDecoration: "none"
            }}>{cat}</Link>
          </li>
        ))}
      </ul>

      {/* Actions droite */}
      <div className="d-flex align-items-center gap-3">

        {user ? (
          /* ── CONNECTÉ ── */
          <>
            <span style={{ fontSize: "0.8rem", color: "var(--text-mid)" }}>
            {user.role === "ADMIN" ? "👑 Admin" : `👋 ${user.prenom || user.email}`}
            </span>
            <button onClick={handleLogout} className="btn btn-sm" style={{
              background: "transparent",
              border: "1px solid var(--cream-border)",
              color: "var(--text-mid)", borderRadius: 8,
              fontSize: "0.75rem", letterSpacing: "0.08em",
              padding: "0.35rem 1rem"
            }}>
              Déconnexion
            </button>
          </>
        ) : (
          /* ── NON CONNECTÉ ── */
          <>
            <Link to="/login" className="btn btn-sm" style={{
              background: "transparent",
              border: "1px solid var(--cream-border)",
              color: "var(--text-mid)", borderRadius: 8,
              fontSize: "0.75rem", letterSpacing: "0.08em",
              padding: "0.35rem 1rem", textDecoration: "none"
            }}>
              Connexion
            </Link>
            <Link to="/register" className="btn btn-sm" style={{
              background: "linear-gradient(135deg, var(--rose), var(--rose-deep))",
              color: "white", borderRadius: 8,
              fontSize: "0.75rem", letterSpacing: "0.08em",
              border: "none", padding: "0.4rem 1.2rem",
              textDecoration: "none"
            }}>
              S'inscrire
            </Link>
          </>
        )}

        {/* Panier — visible seulement si connecté */}
        {user && (
          <Link to="/panier" style={{ position: "relative", cursor: "pointer", fontSize: "1.2rem", textDecoration: "none" }}>
            🛒
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -7, right: -9,
                background: "var(--rose-deep)", color: "white",
                fontSize: "0.58rem", width: 17, height: 17,
                borderRadius: "50%", display: "flex",
                alignItems: "center", justifyContent: "center"
              }}>{cartCount}</span>
            )}
          </Link>
        )}
      </div>
    </nav>
  );
}