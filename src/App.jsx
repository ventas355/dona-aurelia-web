export default function App() {
  const marca = "Doña Aurelia";
  const subtitulo = "Patria, campo y sur en una misma marca";
  const concepto = "Remeras patrióticas con alma patagónica";
  const instagram = "https://instagram.com/donaaurelia2026";
  const whatsappNumero = "5491112345678";

  const productos = [
    {
      id: 1,
      nombre: "Remera Caballos",
      precio: "$25.000",
      descripcion: "Inspirada en la tradición ecuestre argentina y el espíritu de campo.",
      imagen:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
      categoria: "Remeras",
    },
    {
      id: 2,
      nombre: "Remera Ñandúes",
      precio: "$25.000",
      descripcion: "Diseño patagónico con humor criollo y aire de meseta sureña.",
      imagen:
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1200&q=80",
      categoria: "Remeras",
    },
    {
      id: 3,
      nombre: "Remera Ovejas",
      precio: "$25.000",
      descripcion: "Homenaje a la cultura ovejera, la lana y la vida rural del sur.",
      imagen:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
      categoria: "Remeras",
    },
  ];

  const futurasLineas = [
    "Mochilas de cuero para chicos",
    "Juegos y sogas criollas",
    "Tejidos y lana",
    "Suéteres de campo",
    "Accesorios de cuero crudo",
  ];

  const linkWhatsApp = (producto) => {
    const mensaje = `Hola, quiero consultar por ${producto} de ${marca}.`;
    return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
  };

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logoWrap}>
          <div style={styles.logoBadge}>DA</div>
          <div>
            <h1 style={styles.brand}>{marca}</h1>
            <p style={styles.brandSub}>{subtitulo}</p>
          </div>
        </div>

        <nav style={styles.nav}>
          <button style={styles.navButton} onClick={() => scrollTo("inicio")}>Inicio</button>
          <button style={styles.navButton} onClick={() => scrollTo("productos")}>Productos</button>
          <button style={styles.navButton} onClick={() => scrollTo("estilo")}>Estilo</button>
          <button style={styles.navButton} onClick={() => scrollTo("contacto")}>Contacto</button>
        </nav>
      </header>

      <section id="inicio" style={styles.heroSection}>
        <div style={styles.overlay} />
        <div style={styles.heroContent}>
          <div style={styles.heroLeft}>
            <span style={styles.kicker}>Marca argentina con identidad patagónica</span>
            <h2 style={styles.heroTitle}>{marca}</h2>
            <p style={styles.heroConcept}>{concepto}</p>
            <p style={styles.heroText}>
              Una marca pensada para crecer desde las remeras hacia un universo completo de campo,
              cuero, lana, soga, tejidos y objetos con impronta sureña. La idea no es vender una sola
              prenda: es construir una estética propia, rústica, patriótica y patagónica.
            </p>

            <div style={styles.heroButtons}>
              <button style={styles.primaryButton} onClick={() => scrollTo("productos")}>
                Ver productos
              </button>
              <a href={instagram} target="_blank" rel="noreferrer" style={styles.secondaryButton}>
                Ver Instagram
              </a>
            </div>
          </div>

          <div style={styles.heroRight}>
            <div style={styles.heroCard}>
              <p style={styles.cardEyebrow}>Universo Doña Aurelia</p>
              <h3 style={styles.heroCardTitle}>Un estilo que puede crecer</h3>
              <p style={styles.heroCardText}>
                Hoy remeras. Mañana cuero, soguería, lana, tejidos, accesorios y objetos criollos.
              </p>
              <div style={styles.futureList}>
                {futurasLineas.map((item) => (
                  <div key={item} style={styles.futureItem}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.band}>
        <div style={styles.bandItem}><strong>Concepto</strong><span>Patriótico y rústico</span></div>
        <div style={styles.bandItem}><strong>Paisaje</strong><span>Meseta, coirón y viento</span></div>
        <div style={styles.bandItem}><strong>Origen</strong><span>Campo argentino y sur</span></div>
        <div style={styles.bandItem}><strong>Venta</strong><span>Web + WhatsApp + Instagram</span></div>
      </section>

      <section id="productos" style={styles.section}>
        <div style={styles.sectionHeader}>
          <p style={styles.sectionEyebrow}>Productos iniciales</p>
          <h3 style={styles.sectionTitle}>La primera línea de Doña Aurelia</h3>
          <p style={styles.sectionText}>
            Acá vas a reemplazar estas imágenes por tus fotos reales. La estructura ya queda armada
            para crecer después con cuero, lana, soguería y todo lo demás.
          </p>
        </div>

        <div style={styles.productsGrid}>
          {productos.map((producto) => (
            <article key={producto.id} style={styles.productCard}>
              <div style={styles.imageWrap}>
                <img src={producto.imagen} alt={producto.nombre} style={styles.productImage} />
                <span style={styles.categoryTag}>{producto.categoria}</span>
              </div>
              <div style={styles.productBody}>
                <h4 style={styles.productTitle}>{producto.nombre}</h4>
                <p style={styles.productDescription}>{producto.descripcion}</p>
                <div style={styles.productFooter}>
                  <span style={styles.price}>{producto.precio}</span>
                  <a href={linkWhatsApp(producto.nombre)} target="_blank" rel="noreferrer" style={styles.buyButton}>
                    Consultar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="estilo" style={styles.storySection}>
        <div style={styles.storyBox}>
          <div>
            <p style={styles.sectionEyebrow}>Estilo de marca</p>
            <h3 style={styles.sectionTitle}>Rústico, noble y con paisaje</h3>
            <p style={styles.sectionText}>
              Doña Aurelia tiene que sentirse como una marca nacida de la meseta: tierra clara,
              viento, coirón, tinta, lana, cuero curtido y objetos hechos con oficio. Por eso la web
              usa tonos tierra, fondos suaves, una presencia visual tranquila y una narrativa de marca
              que deja espacio para expandirse a nuevas categorías sin perder identidad.
            </p>
          </div>

          <div style={styles.valuesGrid}>
            <div style={styles.valueCard}><strong>Cuero</strong><span>morrales, mochilas y accesorios</span></div>
            <div style={styles.valueCard}><strong>Lana</strong><span>suéteres, tejidos y abrigo</span></div>
            <div style={styles.valueCard}><strong>Soga</strong><span>juegos, soguería y tradición</span></div>
            <div style={styles.valueCard}><strong>Campo</strong><span>objetos con espíritu sureño</span></div>
          </div>
        </div>
      </section>

      <section style={styles.collectionSection}>
        <div style={styles.collectionText}>
          <p style={styles.sectionEyebrow}>Proyección</p>
          <h3 style={styles.sectionTitle}>Una web pensada para crecer</h3>
          <p style={styles.sectionText}>
            Esta base ya te sirve para no quedar encerrado solo en remeras. Después se pueden sumar
            nuevas colecciones con muy pocos cambios: cuero, lana, accesorios, hogar, niños y todo lo
            que quieras incorporar a la identidad de Doña Aurelia.
          </p>
        </div>
      </section>

      <section id="contacto" style={styles.contactSection}>
        <div style={styles.contactCard}>
          <div>
            <p style={styles.sectionEyebrow}>Contacto</p>
            <h3 style={styles.sectionTitle}>La marca ya está lista para empezar</h3>
            <p style={styles.sectionText}>
              Ahora lo que sigue es cambiar WhatsApp, subir tus fotos reales, ajustar textos finos y
              conectar el dominio para que todo funcione como una marca profesional.
            </p>
          </div>

          <div style={styles.contactInfo}>
            <p><strong>Email:</strong> contacto@donaaurelia.com</p>
            <p><strong>Instagram:</strong> @donaaurelia2026</p>
            <p><strong>Compra:</strong> por WhatsApp y mensajes directos</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    margin: 0,
    minHeight: "100vh",
    backgroundColor: "#efe6d8",
    color: "#2d221c",
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    backgroundColor: "rgba(239, 230, 216, 0.94)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #d7c4ae",
    padding: "16px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  logoBadge: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    backgroundColor: "#6f4f3f",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    letterSpacing: "1px",
  },
  brand: {
    margin: 0,
    fontSize: "32px",
    lineHeight: 1,
  },
  brandSub: {
    margin: "4px 0 0 0",
    color: "#6e5a4e",
    fontSize: "14px",
  },
  nav: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  navButton: {
    border: "1px solid #bfa792",
    backgroundColor: "transparent",
    color: "#3b2d25",
    padding: "10px 16px",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: 600,
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
  heroSection: {
    position: "relative",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "76vh",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(90deg, rgba(239,230,216,0.96) 0%, rgba(239,230,216,0.84) 45%, rgba(239,230,216,0.58) 100%)",
  },
  heroContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "70px 32px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "28px",
    alignItems: "center",
  },
  heroLeft: {
    maxWidth: "700px",
  },
  kicker: {
    display: "inline-block",
    marginBottom: "18px",
    padding: "8px 14px",
    borderRadius: "999px",
    backgroundColor: "#e5d3bf",
    color: "#5b463a",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.3px",
  },
  heroTitle: {
    margin: 0,
    fontSize: "74px",
    lineHeight: 0.95,
  },
  heroConcept: {
    margin: "18px 0 12px 0",
    fontSize: "32px",
    color: "#6f4f3f",
    fontWeight: 700,
  },
  heroText: {
    fontSize: "19px",
    lineHeight: 1.8,
    color: "#4e4036",
    maxWidth: "650px",
  },
  heroButtons: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "28px",
  },
  primaryButton: {
    border: "none",
    backgroundColor: "#6f4f3f",
    color: "#fff",
    padding: "14px 22px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 700,
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
  secondaryButton: {
    textDecoration: "none",
    border: "1px solid #bfa792",
    color: "#3b2d25",
    padding: "14px 22px",
    borderRadius: "12px",
    backgroundColor: "rgba(255,255,255,0.45)",
    fontWeight: 700,
  },
  heroRight: {
    display: "flex",
    justifyContent: "center",
  },
  heroCard: {
    width: "100%",
    maxWidth: "470px",
    backgroundColor: "rgba(255, 248, 239, 0.92)",
    border: "1px solid #dcc6ae",
    borderRadius: "26px",
    padding: "26px",
    boxShadow: "0 18px 40px rgba(70, 43, 23, 0.12)",
  },
  cardEyebrow: {
    margin: 0,
    textTransform: "uppercase",
    fontSize: "12px",
    letterSpacing: "1px",
    color: "#836859",
  },
  heroCardTitle: {
    margin: "12px 0 10px 0",
    fontSize: "34px",
  },
  heroCardText: {
    margin: 0,
    color: "#5e5047",
    lineHeight: 1.7,
  },
  futureList: {
    display: "grid",
    gap: "10px",
    marginTop: "20px",
  },
  futureItem: {
    backgroundColor: "#ecdece",
    borderRadius: "12px",
    padding: "12px 14px",
    fontWeight: 700,
    color: "#4b382e",
  },
  band: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "24px 32px 0 32px",
  },
  bandItem: {
    backgroundColor: "#f8f1e7",
    border: "1px solid #dcc6ae",
    borderRadius: "18px",
    padding: "18px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    color: "#57473e",
  },
  section: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "70px 32px",
  },
  sectionHeader: {
    marginBottom: "28px",
  },
  sectionEyebrow: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#876f61",
    fontSize: "13px",
    fontWeight: 700,
  },
  sectionTitle: {
    margin: "10px 0 12px 0",
    fontSize: "46px",
    lineHeight: 1.05,
  },
  sectionText: {
    margin: 0,
    maxWidth: "760px",
    color: "#5b4d44",
    lineHeight: 1.8,
    fontSize: "18px",
  },
  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
    gap: "24px",
    marginTop: "26px",
  },
  productCard: {
    backgroundColor: "#fbf6ef",
    border: "1px solid #dcc6ae",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 10px 28px rgba(66, 42, 24, 0.08)",
  },
  imageWrap: {
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "320px",
    objectFit: "cover",
    display: "block",
  },
  categoryTag: {
    position: "absolute",
    top: "16px",
    left: "16px",
    backgroundColor: "rgba(255,248,239,0.94)",
    color: "#4a392f",
    padding: "8px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
  },
  productBody: {
    padding: "22px",
  },
  productTitle: {
    margin: 0,
    fontSize: "30px",
  },
  productDescription: {
    color: "#5d4f46",
    lineHeight: 1.7,
    minHeight: "84px",
  },
  productFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
  },
  price: {
    fontSize: "30px",
    fontWeight: 700,
    color: "#49372c",
  },
  buyButton: {
    textDecoration: "none",
    backgroundColor: "#6f4f3f",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "12px",
    fontWeight: 700,
  },
  storySection: {
    backgroundColor: "#e7d9ca",
    padding: "76px 32px",
  },
  storyBox: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "24px",
    alignItems: "start",
  },
  valuesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "16px",
  },
  valueCard: {
    backgroundColor: "#fbf6ef",
    border: "1px solid #d7c1a9",
    borderRadius: "18px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    color: "#4f3f35",
  },
  collectionSection: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "70px 32px",
  },
  collectionText: {
    backgroundColor: "#fbf6ef",
    border: "1px solid #dcc6ae",
    borderRadius: "24px",
    padding: "34px",
  },
  contactSection: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "0 32px 70px 32px",
  },
  contactCard: {
    backgroundColor: "#fbf6ef",
    border: "1px solid #dcc6ae",
    borderRadius: "24px",
    padding: "34px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },
  contactInfo: {
    color: "#4f4137",
    lineHeight: 1.9,
    fontSize: "18px",
    alignSelf: "center",
  },
};
import "./App.css"

function App() {
  return (
    <div>

      <section className="hero">
        <div className="overlay">

          <h1>Doña Aurelia</h1>

          <h2>Remeras patrióticas con alma patagónica</h2>

          <p>
          Una marca pensada para transmitir identidad, campo y tradición.
          La idea no es vender una sola prenda: es construir una estética
          propia, rústica, patriótica y patagónica.
          </p>

        </div>
      </section>


      <section className="section">

        <h2>Nuestra colección</h2>

        <div className="products">

          <div className="card">
            <h3>Remera Caballos</h3>
            <p>$25.000</p>
            <button>Comprar por WhatsApp</button>
          </div>

          <div className="card">
            <h3>Remera Ñandú</h3>
            <p>$25.000</p>
            <button>Comprar por WhatsApp</button>
          </div>

          <div className="card">
            <h3>Remera Ovejas</h3>
            <p>$25.000</p>
            <button>Comprar por WhatsApp</button>
          </div>

        </div>

      </section>


      <section className="section">

        <h2>Universo Doña Aurelia</h2>

        <p>
        Hoy remeras. Mañana cuero, soguería, lana,
        tejidos y objetos criollos.
        </p>

      </section>

    </div>
  )
}

export default App
