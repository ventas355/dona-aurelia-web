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
  const whatsapp = "https://wa.me/5492966447715"
  const instagram = "https://instagram.com/donaaurelia2026"

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand-block brand-block-logo">
          <img src={logo} alt="Doña Aurelia" className="site-logo" />
        </div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#coleccion">Colección</a>
          <a href="#caballos">Caballos</a>
          <a href="#nandues">Ñandúes</a>
          <a href="#ovejas">Ovejas</a>
          <a href="#universo">Universo</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section
        className="hero hero-image"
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
              <a className="btn btn-dark" href="#coleccion">Ver colección</a>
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
          <a href="#caballos">
            <strong>Caballos</strong>
            <p>Modelos</p>
          </a>
          <a href="#nandues">
            <strong>Ñandúes</strong>
            <p>Modelos de remeras</p>
          </a>
          <a href="#ovejas">
            <strong>Ovejas</strong>
            <p>Modelos de remeras</p>
          </a>
        </div>
      </section>

      <section className="section section-alt" id="caballos">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Caballos</p>
          <h3>Modelos de caballos</h3>
        </div>

        <div className="products">
          <article className="card">
            <img src={caballoTruco} alt="Caballos Truco" className="product-photo" />
            <div className="card-body">
              <span className="mini-tag">Caballos</span>
              <h4>Caballos Truco</h4>
              <p>Caballos jugando al truco en una pulpería criolla.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Comprar</a>
              </div>
            </div>
          </article>

          <article className="card">
            <img src={caballoOrejano} alt="El Orejano" className="product-photo" />
            <div className="card-body">
              <span className="mini-tag">Caballos</span>
              <h4>El Orejano</h4>
              <p>Inspirada en la idea de verse orejano y en la poesía criolla.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Comprar</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="nandues">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Ñandúes</p>
          <h3>Modelos de ñandúes</h3>
        </div>

        <div className="products products-single">
          <article className="card">
            <img src={nandu} alt="Juego de Herraduras" className="product-photo" />
            <div className="card-body">
              <span className="mini-tag">Ñandúes</span>
              <h4>Juego de Herraduras</h4>
              <p>Rufino y Don Basilio jugando en la meseta patagónica.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Comprar</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-alt" id="ovejas">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Ovejas</p>
          <h3>Modelos de ovejas</h3>
        </div>

        <div className="products">
          <article className="card">
            <img src={ovejaPremiada} alt="Carnero Campeón" className="product-photo" />
            <div className="card-body">
              <span className="mini-tag">Ovejas</span>
              <h4>Carnero Campeón</h4>
              <p>Carnero premiado rodeado de admiración y humor de campo.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Comprar</a>
              </div>
            </div>
          </article>

          <article className="card">
            <img src={ovejaTejido} alt="Lana Patagónica" className="product-photo" />
            <div className="card-body">
              <span className="mini-tag">Ovejas</span>
              <h4>Lana Patagónica</h4>
              <p>La oveja enseñando a tejer al cordero en plena meseta.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Comprar</a>
              </div>
            </div>
          </article>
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