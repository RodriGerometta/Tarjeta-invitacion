import { invitacion } from '../invitacion'

// La dirección se codifica para que funcione dentro de una URL
// (los espacios y la ñ, por ejemplo, no pueden ir tal cual).
const direccion = encodeURIComponent(invitacion.lugar.direccion)

// Google Maps permite embeber el mapa sin API key usando output=embed.
const mapaSrc = `https://www.google.com/maps?q=${direccion}&output=embed`

// Este link abre Google Maps mostrando la ruta hacia el lugar.
const rutaSrc = `https://www.google.com/maps/dir/?api=1&destination=${direccion}`

export function Mapa() {
  return (
    <section className="mapa" aria-label="Ubicación del lugar">
      <iframe
        className="mapa__frame"
        src={mapaSrc}
        title={`Mapa de ${invitacion.lugar.nombre}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        className="boton"
        href={rutaSrc}
        target="_blank"
        rel="noopener noreferrer"
      >
        📍 Cómo llegar
      </a>
    </section>
  )
}
