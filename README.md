# Kazevel Web (`kazevel.vercel.app`)

Portal comercial oficial de **Kazevel OS** y **Kazevel Air**, desarrollado por **GreSoft Automotive** con Next.js 15, React 19, TypeScript y Tailwind CSS v4.

## Características
- Galería interactiva de los **17 temas independientes** con categorías y selector real **Oscuro / Claro** (`src/components/InteractiveLab.tsx`).
- Imágenes WebP optimizadas de estudio y ecosistema multi-dispositivo (`public/images/`, con carga diferida y caché inmutable en `vercel.json`).
- Catálogo interactivo de **Garaje Ecuador** (`src/components/GarageShowcase.tsx`).
- Página de descargas dinámicas conectada a GitHub Releases (`src/lib/releases.ts` + `/api/releases`).
- Comparativa clara de planes Gratis y Pro (`/planes`) y página de soporte (`/soporte`).

## Scripts locales

```bash
npm install
npm run dev       # servidor local en desarrollo
npm run build     # compilación de producción Next.js
npm run lint      # verificación estática
```

## Despliegue
Los cambios integrados en la rama `main` de `GregoryDev08/kazevel-web` se despliegan automáticamente en producción mediante la integración GitHub ↔ Vercel hacia `kazevel.vercel.app`.
