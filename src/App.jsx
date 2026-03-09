import { useState } from "react"
import "./App.css"

import logo from "./assets/logo/dona-aurelia-logo.png"
import heroImage from "./assets/hero/hero-dona-aurelia.png"

import caballoTruco from "./assets/remeras/caballos-truco.png"
import caballoOrejano from "./assets/remeras/orejano.png"
import nandu from "./assets/remeras/ñandu.png"
import ovejaPremiada from "./assets/remeras/oveja-premiada.png"
import ovejaTejido from "./assets/remeras/oveja-tejido.png"
import zorro from "./assets/remeras/zorro.png"

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriaActiva, setCategoriaActiva] = useState("caballos")

  const whatsapp = "https://wa.me/5492966447715"
  const instagram = "https://instagram.com/donaaurelia2026"

  const productos = {
    caballos: [
      {
        id: 1,
        imagen: caballoTruco,
        titulo: "Caballos Truco",
        texto: "Caballos jugando al truco en una pulpería criolla.",
      },
      {
        id: 2,
        imagen: caballoOrejano,
        titulo: "El Orejano",
        texto: "Inspirada en la idea de verse orejano y en la poesía criolla.",
      },
    ],
    nandues: [
      {
        id: 3,
        imagen: nandu,
        titulo: "Juego de Herraduras",
        texto: "Rufino y Don Basilio jugando en la meseta patagónica.",
      },
    ],
    ovejas: [
      {
        id: 4,
        imagen: ovejaPremiada,
        titulo: "Carnero Campeón",
        texto: "Carnero premiado rodeado de admiración y humor de campo.",
      },
      {
        id: 5,
        imagen: ovejaTejido,
        titulo: "Lana Patagónica",
        texto: "La oveja enseñando a tejer al cordero en plena meseta.",
      },
    ],
    patagonia: [
      {
        id: 6,
        imagen: zorro,
        titulo: "Zorro Patagónico",
        texto: "Humor criollo con paisaje de campo y personajes del sur.",
      },
    ],
  }

  const categorias = [
    { key: "caballos", label: "Caballos" },
    { key: "nandues", label: "Ñandúes" },
    { key: "ovejas", label: "Ovejas" },
    { key: "patagonia", label: "Patagonia" },
  ]

  const productosVisibles = productos[categoriaActiva]

  const cerrarMenu = () => setMenuOpen(false)

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand-block-logo">
          <img src={logo} alt="Doña Aurelia" className="site-logo" />
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#inicio" onClick={cerrarMenu}>Inicio</a>
          <a href="#coleccion" onClick={cerrarMenu}>Colección</a>
          <a href="#remeras" onClick={cerrarMenu}>Remeras</a>
          <a href="#universo" onClick={cerrarMenu}>Universo</a>
          <a href="#contacto" onClick={cerrarMenu}>Contacto</a>
        </nav>
      </header>

      <section
        className="hero"
        id="inicio"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-photo-overlay"></div>

        <div className="hero-content">
          <div className="hero-copy hero-copy-light">
            <span className="tag">Marca argentina con alma patagónica</span>
            <h2>Remeras patrióticas con alma patagónica</h2>
            <p>
              Una marca pensada para transmitir identidad, campo y tradición.
              La idea no es vender una sola prenda: es construir una estética
              propia, rústica, patriótica y patagónica.
            </p>

            <div className="hero-actions">
              <a className="btn btn-dark" href="#remeras">Ver remeras</a>
              <a
                className="btn btn-light"
                href={instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <p className="panel-kicker">Un estilo que puede crecer</p>
            <h3>Hoy remeras</h3>
            <p>
              Mañana cuero, soguería, lana, tejidos, accesorios y objetos criollos.
            </p>

            <div className="future-grid">
              <span>Mochilas de cuero</span>
              <span>Juegos y sogas</span>
              <span>Tejidos y lana</span>
              <span>Suéteres de campo</span>
              <span>Accesorios criollos</span>
              <span>Línea chicos</span>
            </div>
          </div>
        </div>
      </section>

      <section className="landstrip">
        <div className="land-card">
          <strong>Identidad</strong>
          <p>Patriótica y criolla</p>
        </div>
        <div className="land-card">
          <strong>Paisaje</strong>
          <p>Meseta y horizonte</p>
        </div>
        <div className="land-card">
          <strong>Materiales</strong>
          <p>Cuero, lana, soga y campo</p>
        </div>
      </section>

      <section className="section" id="coleccion">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Colección</p>
          <h3>Colección de remeras</h3>
        </div>

        <div className="category-grid category-links">
          <button onClick={() => setCategoriaActiva("caballos")}>
            <strong>Caballos</strong>
            <p>Modelos</p>
          </button>

          <button onClick={() => setCategoriaActiva("nandues")}>
            <strong>Ñandúes</strong>
            <p>Modelos de remeras</p>
          </button>

          <button onClick={() => setCategoriaActiva("ovejas")}>
            <strong>Ovejas</strong>
            <p>Modelos de remeras</p>
          </button>

          <button onClick={() => setCategoriaActiva("patagonia")}>
            <strong>Patagonia</strong>
            <p>Modelos especiales</p>
          </button>
        </div>
      </section>

      <section className="section section-alt" id="remeras">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Remeras</p>
          <h3>{categorias.find((c) => c.key === categoriaActiva)?.label}</h3>
        </div>

        <div className="tabs-mobile">
          {categorias.map((cat) => (
            <button
              key={cat.key}
              className={categoriaActiva === cat.key ? "tab-active" : ""}
              onClick={() => setCategoriaActiva(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={`products ${productosVisibles.length === 1 ? "products-single" : ""}`}>
          {productosVisibles.map((producto) => (
            <article className="card" key={producto.id}>
              <img
                src={producto.imagen}
                alt={producto.titulo}
                className="product-photo"
              />
              <div className="card-body">
                <span className="mini-tag">
                  {categorias.find((c) => c.key === categoriaActiva)?.label}
                </span>
                <h4>{producto.titulo}</h4>
                <p>{producto.texto}</p>
                <div className="card-row">
                  <strong>$25.000</strong>
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    Comprar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="universo">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Más que una marca de remeras</p>
          <h3>Próximamente</h3>
          <p>
            Cuero crudo, soguería, tejidos, lana, accesorios y niños.
          </p>
        </div>

        <div className="category-grid">
          <div>Cuero crudo</div>
          <div>Soguería</div>
          <div>Tejidos</div>
          <div>Lana</div>
          <div>Accesorios</div>
          <div>Niños</div>
        </div>
      </section>

      <section className="contact-box" id="contacto">
        <div>
          <p className="eyebrow eyebrow-dark">Contacto</p>
          <h3>Contacto</h3>
        </div>

        <div className="contact-data">
          <p><strong>Email:</strong> ventas@donaaurelia.com</p>
          <p><strong>Instagram:</strong> @donaaurelia2026</p>
          <p><strong>Compra:</strong> por WhatsApp y mensajes directos</p>
          <p><strong>WhatsApp:</strong> +54 9 2966 44-7715</p>
        </div>
      </section>
    </div>
  )
}

export default App