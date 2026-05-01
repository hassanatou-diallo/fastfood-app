import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  ShoppingBag, Clock, MapPin, LogOut, ClipboardList, 
  Utensils, Star, Send, XCircle, CheckCircle 
} from "lucide-react";
import burgerImage from "../assets/burger.jpg";

const ClientDashboard = ({ user, onLogout }) => {
  const [products, setProducts] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("menu");
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState("Localisation en cours...");
  
  // États pour le tunnel d'achat
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPaying, setIsPaying] = useState(false);
  
  const API_BASE_URL = "http://127.0.0.1:8000";
  const userName = user?.prenom || user?.name || "Client";

  // --- HELPER POUR LES HEADERS (Évite les 401) ---
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    };
  };

  useEffect(() => {
    // 1. Gestion de la géolocalisation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const geoRes = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          setAddress(geoRes.data.display_name.split(',').slice(0, 3).join(', '));
        } catch (err) {
          setAddress("Dakar, Sénégal");
          console.error(err.response?.data)
        }
      });
    }

    // 2. Chargement initial
    fetchProducts();
    fetchMyOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/restaurants/1/products`, {
        headers: getAuthHeaders()
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Erreur produits :", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyOrders = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/client/orders`, {
        headers: getAuthHeaders()
      });
      setMyOrders(res.data);
    } catch (err) {
      console.error("Erreur commandes :", err.response?.data || err.message);
      // Si 401 ici, le token est probablement expiré ou invalide
      if (err.response?.status === 401) {
        console.warn("Token invalide ou expiré");
      }
    }
  };

  const handleOrderClick = (product) => {
    setSelectedProduct(product);
  };

  // --- LOGIQUE DE PAIEMENT RÉELLE ---
  const handlePayment = async () => {
    if (!selectedProduct) return;
    
    setIsPaying(true);
    try {
      // 1. Création de la commande dans Laravel
      const orderRes = await axios.post(`${API_BASE_URL}/api/orders`, {
        restaurant_id: 1,
        total: selectedProduct.price,
        delivery_address: address,
      }, { 
        headers: getAuthHeaders() 
      });

      const orderId = orderRes.data.order.id;

      // 2. Appel au controller de paiement pour obtenir le lien PayTech
      const payRes = await axios.post(
        `${API_BASE_URL}/api/payments/initiate`,
        {
          order_id: orderId,
          amount: selectedProduct.price
        },
        {
          headers: getAuthHeaders()
        }
      );

      if (payRes.data.payment_url) {
        // 3. Redirection vers la plateforme (Wave/OM/Free)
        window.location.href = payRes.data.payment_url;
      } else {
        alert("Erreur: Le lien de paiement n'a pas pu être généré.");
      }
    } catch (err) {
      console.error("Détails de l'erreur paiement:", err.response?.data || err.message);
      alert("Une erreur est survenue lors de l'initialisation du paiement.");
    } finally {
      setIsPaying(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Voulez-vous vraiment annuler cette commande ?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/orders/${orderId}`, {
        headers: getAuthHeaders()
      });
      alert("Commande annulée avec succès.");
      fetchMyOrders();
    } catch (err) {
      alert("Impossible d'annuler cette commande.");
      console.error(err.response?.data)
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500";
    if (imagePath.startsWith("http")) return imagePath;
    return `${API_BASE_URL}/${imagePath}`;
  };

  // --- STYLES ---
  const colors = {
    bg: "#0F1115", bgCard: "#1A1D23", headerNav: "#16191E",
    textMain: "#FFFFFF", textLight: "#9BA3AF", primary: "#D4AF37",
    border: "#2D323C", danger: "#FF5E5E"
  };

  const styles = {
    container: { backgroundColor: colors.bg, minHeight: "100vh", color: colors.textMain, fontFamily: "'Poppins', sans-serif" },
    header: { 
      display: "flex", justifyContent: "space-between", alignItems: "center", 
      padding: "15px 8%", backgroundColor: colors.headerNav, 
      borderBottom: `1px solid ${colors.border}`, position: "sticky", top: 0, zIndex: 100 
    },
    brand: { fontSize: "1.8rem", fontWeight: "900", color: colors.primary, margin: 0, letterSpacing: "-1px" },
    nav: { display: "flex", justifyContent: "center", gap: "40px", padding: "18px 0", background: colors.headerNav, borderBottom: `1px solid ${colors.border}` },
    navLink: (active) => ({
      display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", fontWeight: "600",
      color: active ? colors.primary : colors.textLight, padding: "10px 24px", borderRadius: "30px",
      background: active ? "rgba(212, 175, 55, 0.1)" : "transparent", transition: "all 0.3s ease",
      border: active ? `1px solid ${colors.primary}` : "1px solid transparent"
    }),
    hero: { 
      padding: "80px 8%", textAlign: "left", height: "450px", display: "flex", alignItems: "center",
      backgroundImage: `linear-gradient(to right, ${colors.bg} 40%, transparent), url(${burgerImage})`,
      backgroundSize: "contain", backgroundPosition: "right center", backgroundRepeat: "no-repeat",
      marginBottom: "40px", borderBottom: `1px solid ${colors.border}`
    },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "35px", padding: "0 8% 60px" },
    card: { background: colors.bgCard, borderRadius: "28px", overflow: "hidden", border: `1px solid ${colors.border}` },
    cardBody: { padding: "25px" },
    priceTag: { background: colors.primary, color: "#000", padding: "6px 15px", borderRadius: "12px", fontWeight: "900" },
    btnOrder: { 
      width: "100%", padding: "15px", border: "none", borderRadius: "18px", 
      background: colors.primary, color: "#000", fontWeight: "800", cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"
    },
    orderCard: { background: colors.bgCard, padding: "25px", borderRadius: "24px", marginBottom: "20px", border: `1px solid ${colors.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" },
    statusBadge: (status) => ({
      padding: "6px 16px", borderRadius: "12px", fontSize: "0.75rem", fontWeight: "bold",
      background: status === "Payée" ? "rgba(0, 255, 102, 0.1)" : "rgba(212, 175, 55, 0.1)",
      color: status === "Payée" ? "#00FF66" : colors.primary,
      border: `1px solid ${status === "Payée" ? "rgba(0, 255, 102, 0.2)" : "rgba(212, 175, 55, 0.2)"}`
    }),
    modalOverlay: {
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
      display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
    },
    modalContent: {
      background: colors.bgCard, padding: "40px", borderRadius: "32px",
      width: "90%", maxWidth: "450px", border: `1px solid ${colors.border}`
    },
    input: {
      width: "100%", padding: "14px", borderRadius: "14px", marginTop: "8px",
      background: colors.bg, border: `1px solid ${colors.border}`, color: "#fff", outline: "none"
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.brand}>DÉLICES D'ALETTE</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: colors.textLight, fontSize: "0.8rem", marginTop: "4px" }}>
            <MapPin size={14} color={colors.primary} /> {address}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: "700" }}>{userName}</p>
            <p style={{ margin: 0, fontSize: "0.7rem", color: colors.primary }}>MEMBRE VIP</p>
          </div>
          <button onClick={onLogout} style={{ background: "#2A2F3A", border: "none", width: "42px", height: "42px", borderRadius: "14px", cursor: "pointer", color: colors.danger, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav style={styles.nav}>
        <div style={styles.navLink(activeTab === "menu")} onClick={() => setActiveTab("menu")}>
          <Utensils size={18} /> Menu Gourmet
        </div>
        <div style={styles.navLink(activeTab === "commandes")} onClick={() => setActiveTab("commandes")}>
          <ClipboardList size={18} /> Mes Commandes ({myOrders.length})
        </div>
      </nav>

      {/* MODAL DE PAIEMENT */}
      {selectedProduct && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={{ textAlign: "center", marginBottom: "30px" }}>
              <div style={{ background: "rgba(212, 175, 55, 0.1)", width: "60px", height: "60px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 15px" }}>
                <ShoppingBag color={colors.primary} size={30} />
              </div>
              <h2 style={{ margin: 0, fontSize: "1.5rem" }}>Paiement Rapide</h2>
              <p style={{ color: colors.textLight, fontSize: "0.9rem" }}>{selectedProduct.name}</p>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "0.8rem", color: colors.textLight, fontWeight: "600" }}>CHOISIR VOTRE OPÉRATEUR</label>
              <select style={{ ...styles.input, appearance: "none", cursor: "pointer" }}>
                <option value="wave">🌊 Wave</option>
                <option value="om">🍊 Orange Money</option>
                <option value="free">🧬 Free Money</option>
              </select>
            </div>

            <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <span style={{ color: colors.textLight }}>Total</span>
                <span style={{ fontSize: "1.4rem", fontWeight: "900", color: colors.primary }}>{selectedProduct.price} FCFA</span>
              </div>
              
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => setSelectedProduct(null)} style={{ flex: 1, padding: "15px", borderRadius: "15px", border: "none", background: "#2A2F3A", color: "#fff", fontWeight: "700", cursor: "pointer" }}>
                  Annuler
                </button>
                <button 
                  onClick={handlePayment} 
                  disabled={isPaying}
                  style={{ 
                    flex: 2, padding: "15px", borderRadius: "15px", border: "none", 
                    background: colors.primary, color: "#000", fontWeight: "800", 
                    cursor: isPaying ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" 
                  }}>
                  {isPaying ? "Initialisation..." : <>Payer maintenant <Send size={18}/></>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENU PRINCIPAL */}
      {activeTab === "menu" && (
        <>
          <section style={styles.hero}>
            <div style={{ background: "rgba(0, 0, 0, 0.6)", padding: "40px", borderRadius: "30px", backdropFilter: "blur(8px)", border: `1px solid ${colors.border}` }}>
              <span style={{ color: colors.primary, fontWeight: "700", letterSpacing: "3px", fontSize: "0.8rem", textTransform: "uppercase" }}>Sénégal Gastronomie</span>
              <h2 style={{ fontSize: "3.5rem", fontWeight: "900", margin: "10px 0", lineHeight: 1.1 }}>L'Excellence <br/>dans l'Assiette.</h2>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", background: colors.bgCard, padding: "10px 20px", borderRadius: "15px", width: "fit-content", marginTop: "20px" }}>
                <Clock size={18} color={colors.primary} /> <span style={{fontSize: "0.9rem", fontWeight: "600"}}>Prêt en 25 min</span>
              </div>
            </div>
          </section>

          <div style={styles.grid}>
            {loading ? (
              <p style={{gridColumn: '1/-1', textAlign: 'center', color: colors.textLight}}>Chargement de la carte...</p>
            ) : products.map(product => (
              <div key={product.id} style={styles.card}>
                <div style={{ position: "relative", padding: "12px" }}>
                  <img src={getImageUrl(product.image)} alt={product.name} style={{ width: "100%", height: "220px", objectFit: "cover", borderRadius: "20px" }} />
                  <div style={{ position: "absolute", bottom: "25px", right: "25px" }}>
                    <div style={styles.priceTag}>{product.price} <small>FCFA</small></div>
                  </div>
                </div>
                <div style={styles.cardBody}>
                  <h3 style={{ margin: "0 0 8px 0", fontSize: "1.3rem", fontWeight: "700" }}>{product.name}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "15px" }}>
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={colors.primary} color={colors.primary} />)}
                  </div>
                  <p style={{ color: colors.textLight, fontSize: "0.85rem", marginBottom: "25px", height: "40px", overflow: "hidden" }}>{product.description || "Une expérience culinaire unique."}</p>
                  <button style={styles.btnOrder} onClick={() => handleOrderClick(product)}>
                    Commander maintenant <Send size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === "commandes" && (
        <div style={{ padding: "60px 8%", maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "800", marginBottom: "40px" }}>Historique Gourmet</h2>
          {myOrders.length === 0 ? (
            <p style={{textAlign: 'center', color: colors.textLight}}>Aucune commande pour le moment.</p>
          ) : myOrders.map(order => (
            <div key={order.id} style={styles.orderCard}>
              <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                <div style={{ background: "#2A2F3A", padding: "18px", borderRadius: "18px" }}>
                  <ShoppingBag color={colors.primary} size={24} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: "1.1rem", fontWeight: "700" }}>Commande #{order.id}</h4>
                  <p style={{ margin: "5px 0", color: colors.textLight, fontSize: "0.8rem" }}>{new Date(order.created_at).toLocaleDateString('fr-FR')}</p>
                  {order.status === "En attente" && (
                    <button style={{ marginTop: "10px", padding: "8px 12px", border: "1px solid #FF5E5E", borderRadius: "10px", background: "transparent", color: "#FF5E5E", fontSize: "0.75rem", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }} onClick={() => handleCancelOrder(order.id)}>
                      <XCircle size={14} /> Annuler
                    </button>
                  )}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ marginBottom: "10px" }}><span style={styles.statusBadge(order.status)}>{order.status}</span></div>
                <span style={{ fontWeight: "900", fontSize: "1.3rem" }}>{order.total} FCFA</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;