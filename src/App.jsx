export default function App() {
  const marca = "Doña Aurelia";
  const concepto = "Remeras patrióticas con alma patagónica";
  const whatsappNumero = "5491112345678";

  const productos = [
    {
      id: 1,
      nombre: "Remera Caballos",
      precio: "$25.000",
      descripcion: "Diseño criollo inspirado en la tradición ecuestre argentina.",
      imagen: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      nombre: "Remera Ñandúes",
      precio: "$25.000",
      descripcion: "Estampa patagónica con identidad de campo y humor local.",
      imagen: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      nombre: "Remera Ovejas",
      precio: "$25.000",
      descripcion: "Inspirada en la vida rural del sur y la cultura ovejera patagónica.",
      imagen: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const linkWhatsApp = (producto) => {
    const mensaje = `Hola, quiero comprar ${producto} de ${marca}`;
    return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
  };

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logoBox}>
          <div style={styles.logoCircle}>DA</div>
          <div>
            <h1 style={styles.brand}>{marca}</h1>
            <p style={styles.brandSub}>{concepto}</p>
          </div>
        </div>

        <nav style={styles.nav}>
          <button style={styles.navButton} onClick={() => scrollTo("inicio")}>Inicio</button>
          <button style={styles.navButton} onClick={() => scrollTo("productos")}>Productos</button>
          <button style={styles.navButton} onClick={() => scrollTo("compra")}>Compra</button>
          <button style={styles.navButton} onClick={() => scrollTo("contacto")}>Contacto</button>
        </nav>
      </header>

      <section id="inicio" style={styles.hero}>
        <div style={styles.heroText}>
          <span style={styles.tag}>Marca argentina</span>
          <h2 style={styles.heroTitle}>{marca}</h2>
          <p style={styles.heroConcept}>{concepto}</p>
          <p style={styles.heroDescription}>
            Una marca pensada para transmitir identidad, campo, tradición y una estética
            patriótica con impronta del sur. La idea es combinar diseño, humor criollo y
            espíritu patagónico en prendas que se puedan usar todos los días.
          </p>

          <div style={styles.heroButtons}>
            <button style={styles.primaryButton} onClick={() => scrollTo("productos")}>
              Ver productos
            </button>
            <button style={styles.secondaryButton} onClick={() => scrollTo("compra")}>
              Cómo comprar
            </button>
          </div>
        </div>

        <div style={styles.heroCard}>
          <p style={styles.heroCardLabel}>Colección inicial</p>
          <h3 style={styles.heroCardTitle}>Remeras patrióticas</h3>
          <p style={styles.heroCardText}>
            Caballos, ñandúes y ovejas como primeras líneas de producto.
          </p>
          <div style={styles.heroMiniGrid}>
            <div style={styles.heroMiniItem}>Caballos</div>
            <div style={styles.heroMiniItem}>Ñandúes</div>
            <div style={styles.heroMiniItem}>Ovejas</div>
          </div>
        </div>
      </section>

      <section style={styles.infoBand}>
        <div style={styles.infoItem}>
          <strong>Identidad</strong>
          <span>Patriótica y criolla</span>
        </div>
        <div style={styles.infoItem}>
          <strong>Inspiración</strong>
          <span>Patagonia y campo</span>
        </div>
        <div style={styles.infoItem}>
          <strong>Venta</strong>
          <span>Directa por WhatsApp</span>
        </div>
      </section>

      <section id="productos" style={styles.section}>
        <div style={styles.sectionHeader}>
          <p style={styles.sectionEyebrow}>Productos</p>
          <h3 style={styles.sectionTitle}>Línea inicial de remeras</h3>
          <p style={styles.sectionText}>
            Después reemplazás estas imágenes por las tuyas reales. La estructura ya te queda lista.
          </p>
        </div>

        <div style={styles.grid}>
          {productos.map((producto) => (
            <article key={producto.id} style={styles.card}>
              <img src={producto.imagen} alt={producto.nombre} style={styles.cardImage} />
              <div style={styles.cardBody}>
                <h4 style={styles.cardTitle}>{producto.nombre}</h4>
                <p style={styles.cardDescription}>{producto.descripcion}</p>
                <p style={styles.cardPrice}>{producto.precio}</p>
                <a href={linkWhatsApp(producto.nombre)} target="_blank" rel="noreferrer" style={styles.cardButton}>
                  Comprar por WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="compra" style={styles.purchaseSection}>
        <div style={styles.sectionHeaderCentered}>
          <p style={styles.sectionEyebrow}>Opciones de compra</p>
          <h3 style={styles.sectionTitle}>Cómo compra la gente</h3>
        </div>

        <div style={styles.stepsGrid}>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>1</div>
            <h4 style={styles.stepTitle}>Elegí el diseño</h4>
            <p style={styles.stepText}>Caballos, Ñandúes u Ovejas.</p>
          </div>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>2</div>
            <h4 style={styles.stepTitle}>Consultá por WhatsApp</h4>
            <p style={styles.stepText}>Te pasan talle, stock, pago y envío.</p>
          </div>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>3</div>
            <h4 style={styles.stepTitle}>Recibí tu pedido</h4>
            <p style={styles.stepText}>Con envío o coordinación de entrega.</p>
          </div>
        </div>
      </section>

      <section style={styles.aboutSection}>
        <div style={styles.aboutBox}>
          <p style={styles.sectionEyebrow}>Sobre la marca</p>
          <h3 style={styles.sectionTitle}>{marca}</h3>
          <p style={styles.aboutText}>
            {marca} busca construir una estética propia basada en símbolos argentinos,
            tradición de campo, humor visual y espíritu sureño. La propuesta no apunta solo a vender una remera,
            sino a crear una marca con historia, personalidad y una identidad bien marcada.
          </p>
        </div>
      </section>

      <section id="contacto" style={styles.contactSection}>
        <div style={styles.contactCard}>
          <div>
            <p style={styles.sectionEyebrow}>Contacto</p>
            <h3 style={styles.sectionTitle}>Hablemos de tu pedido</h3>
            <p style={styles.sectionText}>
              Después acá cambiás el número, Instagram, mail y cualquier dato real de la marca.
            </p>
          </div>

          <div style={styles.contactData}>
            <p><strong>WhatsApp:</strong> +54 9 11 1234 5678</p>
            <p><strong>Instagram:</strong> @donaaurelia</p>
            <p><strong>Email:</strong> contacto@donaaurelia.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, Helvetica, sans-serif",
    backgroundColor: "#f7f1e8",
    color: "#2b221c",
    minHeight: "100vh",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    backgroundColor: "#f7f1e8",
    borderBottom: "1px solid #d7c7b5",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
    flexWrap: "wrap",
    gap: "16px",
  },
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  logoCircle: {
    width: "54px",
    height: "54px",
    borderRadius: "50%",
    backgroundColor: "#6d4c41",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px",
  },
  brand: {
    margin: 0,
    fontSize: "30px",
  },
  brandSub: {
    margin: "4px 0 0 0",
    color: "#7b6759",
    fontSize: "14px",
  },
  nav: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  navButton: {
    backgroundColor: "transparent",
    border: "1px solid #bfa994",
    padding: "10px 16px",
    borderRadius: "999px",
    cursor: "pointer",
    color: "#3f3129",
    fontWeight: 600,
  },
  hero: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
    padding: "60px 40px",
    alignItems: "center",
  },
  heroText: {
    maxWidth: "700px",
  },
  tag: {
    display: "inline-block",
    backgroundColor: "#e5d6c4",
    color: "#5e463b",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    marginBottom: "18px",
  },
  heroTitle: {
    fontSize: "62px",
    lineHeight: 1,
    margin: 0,
  },
  heroConcept: {
    fontSize: "26px",
    color: "#6d4c41",
    marginTop: "18px",
    marginBottom: "18px",
    fontWeight: 700,
  },
  heroDescription: {
    fontSize: "18px",
    lineHeight: 1.7,
    color: "#5f5249",
    maxWidth: "650px",
  },
  heroButtons: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "28px",
  },
  primaryButton: {
    backgroundColor: "#5d4037",
    color: "white",
    border: "none",
    padding: "14px 22px",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    color: "#5d4037",
    border: "1px solid #bfa994",
    padding: "14px 22px",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  heroCard: {
    backgroundColor: "#fffaf4",
    border: "1px solid #d8c5b0",
    borderRadius: "24px",
    padding: "28px",
    boxShadow: "0 12px 30px rgba(70, 44, 25, 0.08)",
  },
  heroCardLabel: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#8b6f60",
    fontSize: "13px",
  },
  heroCardTitle: {
    fontSize: "30px",
    marginTop: "12px",
    marginBottom: "10px",
  },
  heroCardText: {
    color: "#67574d",
    lineHeight: 1.6,
  },
  heroMiniGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "10px",
    marginTop: "20px",
  },
  heroMiniItem: {
    backgroundColor: "#efe1d3",
    padding: "12px 14px",
    borderRadius: "12px",
    fontWeight: 700,
  },
  infoBand: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    padding: "0 40px 30px 40px",
  },
  infoItem: {
    backgroundColor: "#fffaf4",
    border: "1px solid #d8c5b0",
    borderRadius: "18px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  section: {
    padding: "70px 40px",
  },
  sectionHeader: {
    marginBottom: "30px",
  },
  sectionHeaderCentered: {
    marginBottom: "30px",
    textAlign: "center",
  },
  sectionEyebrow: {
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    color: "#8a6d5a",
    fontSize: "13px",
    fontWeight: 700,
    marginBottom: "10px",
  },
  sectionTitle: {
    fontSize: "40px",
    margin: 0,
  },
  sectionText: {
    color: "#65584f",
    fontSize: "17px",
    lineHeight: 1.7,
    maxWidth: "700px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },
  card: {
    backgroundColor: "#fffaf4",
    border: "1px solid #d8c5b0",
    borderRadius: "22px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(69, 46, 26, 0.08)",
  },
  cardImage: {
    width: "100%",
    height: "280px",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "22px",
  },
  cardTitle: {
    fontSize: "28px",
    marginTop: 0,
    marginBottom: "10px",
  },
  cardDescription: {
    color: "#65584f",
    lineHeight: 1.6,
    minHeight: "72px",
  },
  cardPrice: {
    fontSize: "28px",
    fontWeight: 800,
    margin: "16px 0",
    color: "#4b342b",
  },
  cardButton: {
    display: "inline-block",
    width: "100%",
    textAlign: "center",
    textDecoration: "none",
    backgroundColor: "#5d4037",
    color: "white",
    padding: "14px 18px",
    borderRadius: "12px",
    fontWeight: "bold",
    boxSizing: "border-box",
  },
  purchaseSection: {
    padding: "70px 40px",
    backgroundColor: "#f0e4d7",
  },
  stepsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "22px",
    marginTop: "30px",
  },
  stepCard: {
    backgroundColor: "#fffaf4",
    borderRadius: "20px",
    padding: "24px",
    border: "1px solid #d8c5b0",
  },
  stepNumber: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    backgroundColor: "#6d4c41",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    marginBottom: "16px",
  },
  stepTitle: {
    margin: 0,
    fontSize: "22px",
  },
  stepText: {
    color: "#65584f",
    lineHeight: 1.6,
  },
  aboutSection: {
    padding: "70px 40px",
  },
  aboutBox: {
    maxWidth: "900px",
    margin: "0 auto",
    backgroundColor: "#fffaf4",
    border: "1px solid #d8c5b0",
    borderRadius: "24px",
    padding: "34px",
  },
  aboutText: {
    color: "#65584f",
    lineHeight: 1.8,
    fontSize: "18px",
  },
  contactSection: {
    padding: "0 40px 70px 40px",
  },
  contactCard: {
    backgroundColor: "#fffaf4",
    border: "1px solid #d8c5b0",
    borderRadius: "24px",
    padding: "32px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  contactData: {
    alignSelf: "center",
    color: "#4d4037",
    lineHeight: 1.9,
    fontSize: "17px",
  },
};
