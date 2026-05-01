import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

const Home = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const styles = {
    container: { 
      width: "100%", 
      minHeight: "100vh", 
      position: "relative", 
      overflowX: "hidden", 
      fontFamily: "'Poppins', sans-serif", 
      color: "#FFFFFF", 
      backgroundColor: "#000000",
      scrollBehavior: "smooth"
    },
    background: { position: "absolute", top: 0, left: 0, width: "100%", height: "100vh", backgroundImage: "url('/images/fastfood-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center", zIndex: 0 },
    overlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100vh", background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,1) 100%)", zIndex: 1 },
    
    navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "2rem 5%", position: "relative", zIndex: 10 },
    logo: { height: "90px", width: "auto", borderRadius: "15px", boxShadow: "0 10px 25px rgba(0,0,0,0.4)", cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)" },
    loginBtn: { padding: "0.8rem 2.2rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.1)", color: "white", fontWeight: "500", cursor: "pointer", backdropFilter: "blur(10px)", transition: "0.3s all" },
    
    hero: { height: "85vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative", zIndex: 2, padding: "0 5%" },
    slogan: { fontSize: "4.5rem", fontWeight: "700", letterSpacing: "-2px", lineHeight: "1.1", marginBottom: "1.5rem", animation: "fadeInUp 1s ease-out" },
    accent: { color: "#D4AF37" },
    actionBtn: { padding: "1.2rem 3.5rem", borderRadius: "15px", border: "none", backgroundColor: "#D4AF37", color: "black", fontWeight: "700", fontSize: "1.1rem", cursor: "pointer", boxShadow: "0 10px 30px rgba(212, 175, 55, 0.3)", transition: "0.4s" },

    section: { padding: "100px 10%", position: "relative", zIndex: 2, backgroundColor: "#000000" },
    sectionTitle: { fontSize: "2.8rem", textAlign: "center", marginBottom: "60px", fontWeight: "700" },
    
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px" },
    stepCard: { 
      padding: "50px 30px", 
      borderRadius: "25px", 
      backgroundColor: "#111111", 
      border: "1px solid rgba(212, 175, 55, 0.1)", 
      textAlign: "center", 
      transition: "0.4s ease",
      cursor: "default"
    },
    
    socialIcon: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "50px",
      height: "50px",
      borderRadius: "12px",
      backgroundColor: "rgba(255,255,255,0.03)",
      color: "#D4AF37",
      marginRight: "15px",
      fontSize: "1.5rem",
      transition: "0.3s all",
      border: "1px solid rgba(255,255,255,0.05)",
      textDecoration: "none"
    },

    footer: { padding: "80px 10% 40px", borderTop: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#080808", position: "relative", zIndex: 2 },
    footerGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "50px", marginBottom: "50px" },

    modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
    modalCard: { backgroundColor: "#111111", padding: "3.5rem 3rem", borderRadius: "30px", width: "90%", maxWidth: "480px", textAlign: "center", border: "1px solid rgba(255,255,255,0.08)" },
    roleCard: { display: "flex", alignItems: "center", padding: "1.8rem", margin: "1.2rem 0", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer", transition: "0.3s", backgroundColor: "rgba(255,255,255,0.02)", textAlign: "left", width: "100%" }
  };

  const handleHover = (e, scale) => {
    e.currentTarget.style.transform = `scale(${scale})`;
  };

  const handleCardHover = (e, isEnter) => {
    e.currentTarget.style.transform = isEnter ? "translateY(-10px)" : "translateY(0)";
    e.currentTarget.style.borderColor = isEnter ? "#D4AF37" : "rgba(212, 175, 55, 0.1)";
    e.currentTarget.style.backgroundColor = isEnter ? "#161616" : "#111111";
  };

  const handleSocialHover = (e, isEnter) => {
    e.currentTarget.style.backgroundColor = isEnter ? "#D4AF37" : "rgba(255,255,255,0.03)";
    e.currentTarget.style.color = isEnter ? "#000000" : "#D4AF37";
    e.currentTarget.style.transform = isEnter ? "translateY(-5px)" : "translateY(0)";
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <div style={styles.background}></div>
      <div style={styles.overlay}></div>

      <nav style={styles.navbar}>
        <img 
          src="/images/icon.jpg" 
          alt="Logo" 
          style={styles.logo} 
          onClick={() => navigate("/")} 
          onMouseEnter={(e) => handleHover(e, 1.05)}
          onMouseLeave={(e) => handleHover(e, 1)}
        />
        <button 
          style={styles.loginBtn} 
          onMouseEnter={(e) => {e.target.style.backgroundColor = "white"; e.target.style.color = "black"}}
          onMouseLeave={(e) => {e.target.style.backgroundColor = "rgba(255,255,255,0.1)"; e.target.style.color = "white"}}
          onClick={user ? onLogout : () => setShowModal(true)}
        >
          {user ? `Déconnexion (${user.prenom || user.name})` : "Connexion"}
        </button>
      </nav>

      <header style={styles.hero}>
        <h1 style={styles.slogan}>L'excellence culinaire <br /><span style={styles.accent}>à votre portée.</span></h1>
        <p style={{ fontSize: "1.2rem", opacity: 0.8, marginBottom: "3.5rem", maxWidth: "700px", lineHeight: "1.8" }}>
          Savourez nos créations signatures, préparées avec passion et livrées avec soin. 
          Le goût de l'exception, directement chez vous.
        </p>
        {!user && (
          <button 
            style={styles.actionBtn} 
            onMouseEnter={(e) => handleHover(e, 1.05)}
            onMouseLeave={(e) => handleHover(e, 1)}
            onClick={() => setShowModal(true)}
          >
            Consulter le Menu
          </button>
        )}
      </header>

      {/* --- SECTION: COMMENT COMMANDER --- */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Votre commande en <span style={styles.accent}>3 étapes</span></h2>
        <div style={styles.grid}>
          <div style={styles.stepCard} onMouseEnter={(e) => handleCardHover(e, true)} onMouseLeave={(e) => handleCardHover(e, false)}>
            <div style={{fontSize: "3.5rem", marginBottom: "25px"}}>📖</div>
            <h3 style={{color: "#D4AF37", fontSize: "1.4rem", marginBottom: "15px"}}>Le Menu</h3>
            <p style={{opacity: 0.6, lineHeight: "1.6"}}>Explorez nos spécialités et choisissez vos plats préférés.</p>
          </div>
          <div style={styles.stepCard} onMouseEnter={(e) => handleCardHover(e, true)} onMouseLeave={(e) => handleCardHover(e, false)}>
            <div style={{fontSize: "3.5rem", marginBottom: "25px"}}>💳</div>
            <h3 style={{color: "#D4AF37", fontSize: "1.4rem", marginBottom: "15px"}}>Le Paiement</h3>
            <p style={{opacity: 0.6, lineHeight: "1.6"}}>Réglez en toute sécurité via Wave ou Orange Money.</p>
          </div>
          <div style={styles.stepCard} onMouseEnter={(e) => handleCardHover(e, true)} onMouseLeave={(e) => handleCardHover(e, false)}>
            <div style={{fontSize: "3.5rem", marginBottom: "25px"}}>🛵</div>
            <h3 style={{color: "#D4AF37", fontSize: "1.4rem", marginBottom: "15px"}}>Le Plaisir</h3>
            <p style={{opacity: 0.6, lineHeight: "1.6"}}>Récupérez votre plat sur place ou faites-vous livrer en 25 min.</p>
          </div>
        </div>
      </section>

      {/* --- SECTION: NOS PROMESSES --- */}
      <section style={{...styles.section, backgroundColor: "#0a0a0a", textAlign: "center"}}>
        <div style={styles.grid}>
          <div>
            <span style={{color: "#D4AF37", fontSize: "2.5rem", fontWeight: "800"}}>✨ Fraîcheur</span>
            <p style={{opacity: 0.5, marginTop: "10px"}}>Ingrédients locaux sélectionnés</p>
          </div>
          <div>
            <span style={{color: "#D4AF37", fontSize: "2.5rem", fontWeight: "800"}}>⚡ Rapidité</span>
            <p style={{opacity: 0.5, marginTop: "10px"}}>Livré chaud en un temps record</p>
          </div>
          <div>
            <span style={{color: "#D4AF37", fontSize: "2.5rem", fontWeight: "800"}}>⭐ Qualité</span>
            <p style={{opacity: 0.5, marginTop: "10px"}}>Une expérience culinaire unique</p>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer style={styles.footer}>
        <div style={styles.footerGrid}>
          <div>
            <h4 style={{color: "#D4AF37", marginBottom: "25px", fontSize: "1.2rem"}}>Suivez-nous</h4>
            <div style={{display: "flex"}}>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" 
                 style={styles.socialIcon} onMouseEnter={(e) => handleSocialHover(e, true)} onMouseLeave={(e) => handleSocialHover(e, false)}>
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" 
                 style={styles.socialIcon} onMouseEnter={(e) => handleSocialHover(e, true)} onMouseLeave={(e) => handleSocialHover(e, false)}>
                <FaInstagram />
              </a>
              <a href="https://wa.me/221..." target="_blank" rel="noreferrer" 
                 style={styles.socialIcon} onMouseEnter={(e) => handleSocialHover(e, true)} onMouseLeave={(e) => handleSocialHover(e, false)}>
                <FaWhatsapp />
              </a>
            </div>
            <p style={{opacity: 0.4, marginTop: "20px", fontSize: "0.85rem"}}>Actualités, promos et nouveaux plats chaque semaine.</p>
          </div>
          
          <div>
            <h4 style={{color: "#D4AF37", marginBottom: "25px", fontSize: "1.2rem"}}>Contact & Accès</h4>
            <p style={{opacity: 0.7, marginBottom: "10px"}}>📍 Avenue Cheikh Anta Diop, Dakar</p>
            <p style={{opacity: 0.7, marginBottom: "10px"}}>📞 +221 77 123 45 67</p>
            <p style={{opacity: 0.7}}>✉️ contact@votre-restaurant.com</p>
          </div>

          <div>
            <h4 style={{color: "#D4AF37", marginBottom: "25px", fontSize: "1.2rem"}}>Horaires</h4>
            <p style={{opacity: 0.7, marginBottom: "10px"}}>Lun - Ven : 11h00 - 23h00</p>
            <p style={{opacity: 0.7}}>Sam - Dim : 12h00 - 00h00</p>
          </div>
        </div>

        <div style={{textAlign: "center", opacity: 0.3, fontSize: "0.8rem", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "30px"}}>
          © 2026 NomDeVotreRestaurant. Excellence & Passion.
        </div>
      </footer>

      {/* Modal (Conservé) */}
      {showModal && (
        <div style={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: "2.2rem", fontWeight: "700", marginBottom: "2.5rem" }}>Bienvenue</h2>
            
            <button 
              style={styles.roleCard} 
              onClick={() => navigate("/client/register")}
              onMouseEnter={(e) => {e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.backgroundColor = "rgba(212,175,55,0.05)"}} 
              onMouseLeave={(e) => {e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.backgroundColor = "transparent"}}
            >
              <div style={{ fontSize: "2.5rem", marginRight: "1.5rem" }}>🍱</div>
              <div>
                <div style={{ fontWeight: "600", color: "white" }}>Espace Gourmet</div>
                <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>Accéder au menu et commander</div>
              </div>
            </button>

            <button 
              style={styles.roleCard} 
              onClick={() => navigate("/gerant/register")} 
              onMouseEnter={(e) => {e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.backgroundColor = "rgba(212,175,55,0.05)"}} 
              onMouseLeave={(e) => {e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.backgroundColor = "transparent"}}
            >
              <div style={{ fontSize: "2.5rem", marginRight: "1.5rem" }}>🏛️</div>
              <div>
                <div style={{ fontWeight: "600", color: "white" }}>Espace Gérant</div>
                <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>Gérer les commandes du restaurant</div>
              </div>
            </button>
            <p onClick={() => setShowModal(false)} style={{ marginTop: "2.5rem", cursor: "pointer", opacity: 0.4 }}>Fermer</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;