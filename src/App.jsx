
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
