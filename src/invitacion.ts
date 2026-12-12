/**
 * Todos los datos de la invitación están en este archivo.
 * Cambiá los valores, guardá, y la tarjeta se actualiza sola.
 */

export interface Invitacion {
  /** Saludo que va arriba de todo, en letra manuscrita */
  titulo: string
  /** Nombre de quien festeja */
  quienCumple: string
  /** Badge al lado del nombre, ej. "30 años". Dejar "" para no mostrarlo */
  edad: string
  /** Emoji grande arriba de la tarjeta */
  emoji: string
  /** Párrafo del medio */
  mensaje: string
  fecha: {
    /** Ej.: "Sábado 20 de diciembre" */
    dia: string
    /** Ej.: "21:00 hs" */
    hora: string
  }
  lugar: {
    /** Nombre del lugar, ej.: "Salón El Jardín" */
    nombre: string
    /** Dirección completa: con esto se busca el lugar en el mapa */
    direccion: string
  }
  /** Aclaración final, ej.: "Confirmá tu asistencia al 123 456 789" */
  nota?: string
}

export const invitacion: Invitacion = {
  titulo: '¡Estás invitado a mi cumpleaños!',
  quienCumple: 'Rodrigo Gerometta',
  edad: '31 años',
  emoji: '🎂',
  mensaje:
    'Te espero para compartir un día de risas, asado, música y pile. ¡Te espero!',
  fecha: {
    dia: 'Domingo 13 de diciembre',
    hora: '11:00 hs en adelante',
  },
  lugar: {
    nombre: 'Caballo House',
    direccion: 'Av. Raúl Alfonsín 7989',
  },
  nota: 'Confirmá tu asistencia.',
}
