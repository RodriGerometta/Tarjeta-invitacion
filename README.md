# Tarjeta de invitación — Cumpleaños

Invitación de cumpleaños hecha con **React + TypeScript + Vite**. Muestra el texto de la invitación (nombre, fecha, hora y lugar) y un **mapa embebido** con un botón "Cómo llegar" que abre Google Maps con las direcciones.

## Cómo correrlo

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

## Cómo cambiar los datos

Todos los datos (nombre, fecha, hora, dirección, mensaje) están en **`src/invitacion.ts`**. Editás ese archivo, guardás, y la tarjeta se actualiza sola.

## Decisiones técnicas

- **Mapa sin API key:** `https://www.google.com/maps?q=<dirección>&output=embed` permite embeber el mapa de Google sin configurar credenciales.
- **Botón de ruta:** `https://www.google.com/maps/dir/?api=1&destination=<dirección>` abre Google Maps directo en el itinerario hacia el lugar.
- La dirección se codifica con `encodeURIComponent` para que espacios y ñ no rompan las URLs.
