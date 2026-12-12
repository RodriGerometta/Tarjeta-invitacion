import { Mapa } from './components/Mapa'
import { invitacion } from './invitacion'
import './App.css'

function App() {
  const { titulo, quienCumple, edad, emoji, mensaje, fecha, lugar, nota } =
    invitacion

  return (
    <main className="tarjeta">
      <span className="tarjeta__emoji" aria-hidden="true">
        {emoji}
      </span>

      <p className="tarjeta__saludo">{titulo}</p>

      <h1 className="tarjeta__nombre">
        {quienCumple}
        {edad !== '' && <span className="tarjeta__edad">{edad}</span>}
      </h1>

      <p className="tarjeta__mensaje">{mensaje}</p>

      <div className="tarjeta__datos">
        <div className="dato">
          <span className="dato__icono" aria-hidden="true">
            📅
          </span>
          <div>
            <p className="dato__titulo">{fecha.dia}</p>
            <p className="dato__texto">{fecha.hora}</p>
          </div>
        </div>

        <div className="dato">
          <span className="dato__icono" aria-hidden="true">
            🎉
          </span>
          <div>
            <p className="dato__titulo">{lugar.nombre}</p>
            <p className="dato__texto">{lugar.direccion}</p>
          </div>
        </div>
      </div>

      <Mapa />

      {nota && <p className="tarjeta__nota">{nota}</p>}
    </main>
  )
}

export default App
