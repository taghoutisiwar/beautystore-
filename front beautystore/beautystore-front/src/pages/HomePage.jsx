import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getProduits, getByCategorie } from "../services/produitService";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = [
  { key: "VISAGE",     label: "Visage",     icon: "✨" },
  { key: "CORPS",      label: "Corps",      icon: "🌿" },
  { key: "MAQUILLAGE", label: "Maquillage", icon: "💄" },
  { key: "PARFUM",     label: "Parfums",    icon: "🌸" },
];

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const catActive = searchParams.get("cat") || "TOUS";

  useEffect(() => {
    setLoading(true);
    const fetch = catActive === "TOUS"
      ? getProduits()
      : getByCategorie(catActive);
    fetch.then(setProduits).finally(() => setLoading(false));
  }, [catActive]);

  const setCategorie = (cat) => {
    cat === "TOUS" ? setSearchParams({}) : setSearchParams({ cat });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Panier : redirige vers login si non connecté
  const handleAjouterPanier = (produit) => {
    if (!user) {
      navigate("/login");
      return;
    }
    // TODO: logique panier
    alert(`✅ ${produit.nom} ajouté au panier !`);
  };

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "88vh" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "5rem 4rem 5rem 5rem" }}>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 500, marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.8rem" }}>
            <span style={{ width: 32, height: 1, background: "var(--gold)", display: "inline-block" }} />
            Collection Printemps 2025
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem, 4.5vw, 5rem)", fontWeight: 300, lineHeight: 1.08, color: "var(--text-dark)", marginBottom: "1.8rem" }}>
            La beauté,<br />une <em style={{ color: "var(--rose-deep)" }}>rituelle</em><br />quotidienne
          </h1>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "var(--text-mid)", maxWidth: 400, marginBottom: "2.5rem", fontWeight: 300 }}>
            Découvrez notre sélection de soins naturels et de cosmétiques de luxe, formulés pour révéler votre éclat naturel.
          </p>
          <div className="d-flex gap-3">
            <button onClick={() => document.getElementById("produits").scrollIntoView({ behavior: "smooth" })}
              className="btn" style={{ background: "var(--text-dark)", color: "var(--cream)", borderRadius: 3, padding: "0.9rem 2rem", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", border: "none" }}>
              Explorer
            </button>
            <button onClick={() => setCategorie("TOUS")}
              className="btn" style={{ background: "transparent", color: "var(--text-dark)", borderRadius: 3, padding: "0.9rem 1.8rem", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", border: "1px solid var(--cream-border)" }}>
              Nouveautés
            </button>
          </div>
          <div className="d-flex gap-5 mt-5">
            {[["200+", "Produits"], ["40+", "Marques"], ["5k+", "Clientes"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 300, color: "var(--text-dark)", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-light)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "linear-gradient(145deg, var(--rose-light) 0%, var(--cream-dark) 60%, #e8d5cc 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ width: 380, height: 380, borderRadius: "60% 40% 55% 45% / 45% 55% 40% 60%", background: "radial-gradient(ellipse at 40% 40%, rgba(232,164,164,0.5), rgba(212,121,110,0.2), transparent 70%)", position: "absolute", animation: "morphBlob 8s ease-in-out infinite" }} />
          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
            <div style={{ width: 180, height: 180, borderRadius: "50%", background: "linear-gradient(135deg, #fff 30%, var(--cream-dark) 100%)", border: "3px solid rgba(255,255,255,0.9)", boxShadow: "0 24px 60px rgba(212,121,110,0.28)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem", animation: "floatJar 4s ease-in-out infinite" }}>🌸</div>
            <div style={{ background: "white", borderRadius: 40, padding: "0.6rem 1.5rem", boxShadow: "0 4px 24px rgba(0,0,0,0.1)", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-dark)" }}>
              ✨ Crème Hydratante Signature
            </div>
          </div>
        </div>
      </section>

      {/* ── STRIP ── */}
      <div style={{ background: "var(--text-dark)", padding: "0.9rem 0", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: "3rem", whiteSpace: "nowrap", animation: "scrollStrip 22s linear infinite", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--rose-light)" }}>
          {[...Array(2)].map((_, i) =>
            ["Livraison offerte dès 80 DT", "Produits authentiques", "Retours gratuits 14j", "Paiement sécurisé", "Service client 7j/7"].map(t => (
              <span key={t + i}>{t} <span style={{ color: "var(--gold)" }}>✦</span> </span>
            ))
          )}
        </div>
      </div>

      {/* ── CATÉGORIES ── */}
      <section style={{ padding: "5rem 4rem" }}>
        <div className="text-center mb-5">
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.8rem" }}>Parcourir</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", fontWeight: 300 }}>
            Nos <em style={{ color: "var(--rose-deep)" }}>univers</em> beauté
          </h2>
        </div>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          {[{ key: "TOUS", label: "Tous", icon: "🌟" }, ...CATEGORIES].map(cat => (
            <div key={cat.key} onClick={() => setCategorie(cat.key)} style={{
              background: catActive === cat.key ? "var(--rose-light)" : "var(--cream-dark)",
              border: `1px solid ${catActive === cat.key ? "var(--rose)" : "transparent"}`,
              borderBottom: `3px solid ${catActive === cat.key ? "var(--rose-deep)" : "transparent"}`,
              borderRadius: 4, padding: "2rem 2.5rem", textAlign: "center",
              cursor: "pointer", minWidth: 140, transition: "all 0.25s",
              transform: catActive === cat.key ? "translateY(-4px)" : "none",
              boxShadow: catActive === cat.key ? "0 8px 24px rgba(212,121,110,0.15)" : "none"
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.6rem" }}>{cat.icon}</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", color: "var(--text-dark)" }}>{cat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUITS ── */}
      <section id="produits" style={{ background: "white", padding: "5rem 4rem" }}>
        <div className="text-center mb-5">
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.8rem" }}>Sélection du moment</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", fontWeight: 300 }}>
            Nos <em style={{ color: "var(--rose-deep)" }}>best-sellers</em>
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" style={{ color: "var(--rose)" }} />
            <p className="mt-3" style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>Chargement...</p>
          </div>
        ) : produits.length === 0 ? (
          <div className="text-center py-5" style={{ color: "var(--text-light)", fontSize: "0.9rem" }}>
            Aucun produit dans cette catégorie.
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
            {produits.map(p => (
              <div key={p.id}
                style={{ border: "1px solid var(--cream-border)", borderRadius: 4, overflow: "hidden", cursor: "pointer", transition: "all 0.3s", background: "var(--cream)" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(212,121,110,0.18)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ height: 240, background: "linear-gradient(145deg, var(--rose-light), var(--cream-dark))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem", position: "relative" }}>
                  {p.imageEmoji || "🧴"}
                  {p.badge && (
                    <span style={{ position: "absolute", top: "1rem", left: "1rem", background: p.badge === "Nouveau" ? "var(--text-dark)" : "var(--rose-deep)", color: "white", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.3rem 0.8rem", borderRadius: 2 }}>
                      {p.badge}
                    </span>
                  )}
                </div>
                <div style={{ padding: "1.4rem 1.6rem" }}>
                  <div style={{ fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-light)", marginBottom: "0.4rem" }}>{p.marque}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", color: "var(--text-dark)", marginBottom: "0.5rem" }}>{p.nom}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-mid)", lineHeight: 1.7, marginBottom: "1.2rem", fontWeight: 300 }}>{p.description}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", color: "var(--text-dark)" }}>{p.prix} DT</span>
                      {p.prixAncien && <span style={{ fontSize: "0.78rem", color: "var(--text-light)", textDecoration: "line-through", marginLeft: "0.5rem" }}>{p.prixAncien} DT</span>}
                    </div>

                    {/* ✅ BOUTON PANIER — login requis si non connecté */}
                    <button
                      onClick={() => handleAjouterPanier(p)}
                      title={!user ? "Connectez-vous pour ajouter au panier" : "Ajouter au panier"}
                      style={{ background: user ? "var(--rose-deep)" : "var(--cream-border)", color: user ? "white" : "var(--text-light)", border: "none", width: 38, height: 38, borderRadius: "50%", fontSize: "1.3rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.background = user ? "var(--text-dark)" : "var(--rose-light)"}
                      onMouseLeave={e => e.currentTarget.style.background = user ? "var(--rose-deep)" : "var(--cream-border)"}
                    >
                      {user ? "+" : "🔒"}
                    </button>
                  </div>

                  {/* Message discret si non connecté */}
                  {!user && (
                    <p style={{ fontSize: "0.7rem", color: "var(--text-light)", marginTop: "0.6rem", textAlign: "right" }}>
                      <span style={{ cursor: "pointer", color: "var(--rose-deep)" }} onClick={() => navigate("/login")}>
                        Connectez-vous
                      </span> pour commander
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── BANNIÈRE PROMO — seulement si non connecté ── */}
      {!user && (
        <section style={{ padding: "0 4rem 6rem" }}>
          <div style={{ background: "linear-gradient(120deg, var(--text-dark) 45%, #5a3a35 100%)", borderRadius: 6, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 300 }}>
            <div style={{ padding: "4rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1rem" }}>Offre exclusive membres</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.6rem", fontWeight: 300, color: "white", lineHeight: 1.15, marginBottom: "1.8rem" }}>
                -15% sur votre<br /><em style={{ color: "var(--rose-light)" }}>première commande</em>
              </h2>
              <button onClick={() => navigate("/register")} className="btn" style={{ background: "var(--rose-deep)", color: "white", borderRadius: 3, padding: "0.9rem 2rem", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", border: "none", alignSelf: "flex-start" }}>
                Créer mon compte
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8rem", opacity: 0.2 }}>🌸</div>
          </div>
        </section>
      )}

      {/* ── FOOTER ── */}
      <footer style={{ background: "var(--text-dark)", color: "var(--cream)", padding: "4rem", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "2.5rem" }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 300, marginBottom: "1rem" }}>Beauty<em style={{ color: "var(--rose)" }}>store</em></div>
          <p style={{ fontSize: "0.8rem", color: "var(--text-light)", lineHeight: 1.8, fontWeight: 300 }}>Votre destination beauté en Tunisie.<br />Produits authentiques, livraison rapide.</p>
        </div>
        {[
          { title: "Navigation", links: ["Accueil", "Produits", "Marques", "Promotions"] },
          { title: "Aide", links: ["Livraison", "Retours", "FAQ", "Contact"] },
          { title: "Contact", links: ["📍 Tunis, Tunisie", "📞 +216 XX XXX XXX", "✉️ hello@beautystore.tn"] }
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1rem" }}>{col.title}</div>
            <ul className="list-unstyled" style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {col.links.map(l => <li key={l}><a href="#" style={{ fontSize: "0.8rem", color: "var(--text-light)", textDecoration: "none" }}>{l}</a></li>)}
            </ul>
          </div>
        ))}
      </footer>
      <div style={{ background: "#2e2220", padding: "1.2rem 4rem", textAlign: "center", fontSize: "0.72rem", color: "var(--text-light)" }}>
        © 2025 Beautystore — Tous droits réservés · Fait avec 🌸 en Tunisie
      </div>

      <style>{`
        @keyframes morphBlob { 0%,100%{border-radius:60% 40% 55% 45%/45% 55% 40% 60%} 50%{border-radius:40% 60% 45% 55%/55% 40% 60% 45%} }
        @keyframes floatJar { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes scrollStrip { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>
    </div>
  );
}