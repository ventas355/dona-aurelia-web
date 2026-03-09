import "./App.css"

function App() {
  const whatsapp = "https://wa.me/5491112345678"
  const instagram = "https://instagram.com/donaaurelia2026"

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-seal">DA</div>
          <div>
            <p className="eyebrow">Patagonia · Campo · Tradición</p>
            <h1 className="brand-title">Doña Aurelia</h1>
          </div>
        </div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#coleccion">Colección</a>
          <a href="#universo">Universo</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-sky"></div>
        <div className="hero-horizon"></div>
        <div className="hero-ground"></div>

        <div className="hero-content">
          <div className="hero-copy">
            <span className="tag">Marca argentina con alma patagónica</span>
            <h2>Remeras patrióticas con alma patagónica</h2>
            <p>
              Una marca pensada para transmitir identidad, campo y tradición.
              La idea no es vender una sola prenda: es construir una estética
              propia, rústica, patriótica y patagónica.
            </p>

            <div className="hero-actions">
              <a className="btn btn-dark" href="#coleccion">Ver productos</a>
              <a className="btn btn-light" href={instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <p className="panel-kicker">Universo Doña Aurelia</p>
            <h3>Un estilo que puede crecer</h3>
            <p>
              Hoy remeras. Mañana cuero, soguería, lana, tejidos, accesorios y objetos criollos.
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

        <div className="coirones coirones-back">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>

        <div className="coirones coirones-front">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </section>

      <section className="landstrip">
        <div className="land-card">
          <strong>Identidad</strong>
          <p>Patriótica, criolla y sureña</p>
        </div>
        <div className="land-card">
          <strong>Paisaje</strong>
          <p>Meseta, horizonte y coirón</p>
        </div>
        <div className="land-card">
          <strong>Materiales</strong>
          <p>Cuero, lana, soga y campo</p>
        </div>
      </section>

      <section className="section" id="coleccion">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Colección inicial</p>
          <h3>Nuestra colección</h3>
          <p>
            Esta base está pensada para arrancar con remeras y crecer después a otras categorías
            sin perder la identidad de la marca.
          </p>
        </div>

        <div className="products">
          <article className="card">
            <img src="/src/remeras/caballos-truco.png" />
            <div className="card-body">
              <span className="mini-tag">Remeras</span>
              <h4>Remera Caballos</h4>
              <p>Inspirada en la tradición ecuestre argentina y el espíritu del campo.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Consultar</a>
              </div>
            </div>
          </article>

          <article className="card">
            <img src="/src/remeras/ñandu.png" />
            <div className="card-body">
              <span className="mini-tag">Remeras</span>
              <h4>Remera Ñandú</h4>
              <p>Diseño patagónico con humor criollo y aire de meseta sureña.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Consultar</a>
              </div>
            </div>
          </article>

          <article className="card">
            <div className="img img-ovejas"></div>
            <div className="card-body">
              <span className="mini-tag">Remeras</span>
              <h4>Remera Ovejas</h4>
              <p>Homenaje a la cultura ovejera, la lana y la vida rural del sur.</p>
              <div className="card-row">
                <strong>$25.000</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">Consultar</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-alt" id="universo">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Universo Doña Aurelia</p>
          <h3>Más que una marca de remeras</h3>
          <p>
            Doña Aurelia tiene que sentirse como una marca nacida del sur: tierra, oficio, cuero,
            lana, viento y horizonte. La web ya queda preparada para sumar cuero, soguería,
            tejidos y accesorios sin rehacer todo.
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
          <h3>La marca ya está lista para empezar</h3>
          <p>
            Después acá reemplazás WhatsApp, fotos reales, productos y textos finos.
            La estructura ya está pensada para escalar con una identidad patagónica propia.
          </p>
        </div>

        <div className="contact-data">
          <p><strong>Email:</strong> contacto@donaaurelia.com</p>
          <p><strong>Instagram:</strong> @donaaurelia2026</p>
          <p><strong>Compra:</strong> por WhatsApp y mensajes directos</p>
        </div>
      </section>
    </div>
  )
}

export default App