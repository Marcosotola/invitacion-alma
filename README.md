# Boda Alma & Lucas — invitación digital

Next.js + Firebase (Firestore + Auth) + Vercel.

- `/` → invitación genérica
- `/i/[id]` → invitación personalizada (sobre con nombre y lugares + confirmación)
- `/admin` → panel de Alma (login con email y contraseña). Acceso discreto: florcita abajo a la derecha.

## Puesta en marcha

1. **Firebase** → crear proyecto → agregar app web → copiar config a `.env.local` (ver `.env.example`).
2. **Firestore** → crear base (modo producción) → pegar `firestore.rules` en la pestaña Reglas, con los emails de admin reales.
3. **Authentication** → habilitar Email/Contraseña → Usuarios → agregar el usuario de Alma (y el tuyo).
4. `npm install && npm run dev`
5. **Vercel** → importar el repo y cargar las mismas variables `NEXT_PUBLIC_FIREBASE_*`.

## Contenido

Todos los textos (nombres, fecha, lugar, itinerario, dress code, regalos) están en `src/config/wedding.ts`.
Imágenes en `public/img/`.
