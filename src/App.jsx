import "./App.css"

import caballoTruco from "./assets/remeras/caballos-truco.png"
import caballoOrejano from "./assets/remeras/orejano.png"
import ovejaPremiada from "./assets/remeras/oveja-premiada.png"
import ovejaTejido from "./assets/remeras/oveja-tejido.png"
import nandu from "./assets/remeras/ñandu.png"
import zorro from "./assets/remeras/zorro.png"

function App() {

const whatsapp = "https://wa.me/5491112345678"

return (

<div className="products">

<article className="card">
<img src={caballoTruco} className="product-photo"/>
<h3>Caballos Truco</h3>
<p>Caballos jugando al truco en pulpería criolla.</p>
</article>

<article className="card">
<img src={caballoOrejano} className="product-photo"/>
<h3>El Orejano</h3>
<p>Inspirada en el poema criollo.</p>
</article>

<article className="card">
<img src={nandu} className="product-photo"/>
<h3>Ñandú Herraduras</h3>
<p>Humor patagónico con juego de campo.</p>
</article>

<article className="card">
<img src={ovejaPremiada} className="product-photo"/>
<h3>Carnero Campeón</h3>
<p>Oveja premiada rodeada de admiradoras.</p>
</article>

<article className="card">
<img src={ovejaTejido} className="product-photo"/>
<h3>Lana Patagónica</h3>
<p>La oveja enseñando a tejer.</p>
</article>

<article className="card">
<img src={zorro} className="product-photo"/>
<h3>Zorro Patagónico</h3>
<p>Humor criollo de la meseta.</p>
</article>

</div>

)

}

export default App