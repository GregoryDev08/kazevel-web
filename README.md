<div align="center">
  <img src="public/brand/kazevel_identity_banner.png" alt="Kazevel OS &amp; Kazevel Air" width="100%" />
  <h1>kazevel-web</h1>
  <p><strong>Portal oficial interactivo de Kazevel OS &amp; Kazevel Air</strong> · Desarrollado por GreSoft Automotive</p>
</div>

---

## Tecnologías

- **Next.js 15** (App Router, TypeScript, ISR + Route Handlers)
- **Tailwind CSS v4**
- **Framer Motion** (animaciones vinculadas al scroll, secciones que se separan/juntan y mapa interactivo)
- **Lucide React**
- Listo para desplegar en **Vercel**

## Estructura del proyecto

```text
kazevel-web/
├── public/brand/              # Logos unificados, hero y banner oficial
├── src/
│   ├── app/
│   │   ├── api/releases/      # API pública con caché (últimas versiones OS/Air)
│   │   ├── descargas/         # Centro de descargas oficiales
│   │   ├── planes/            # Edición libre, personalizaciones y convenios
│   │   ├── soporte/           # Contacto oficial y formulario de soporte
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx           # Landing interactiva principal
│   ├── components/            # Navbar, Footer, Hero, SplitMerge, ScrollMap, Lab
│   ├── data/                  # Catálogo modular (temas, funciones, planes, FAQ)
│   └── lib/                   # Utilidades y cliente de lanzamientos
├── next.config.ts
├── vercel.json
└── package.json
```

## Ejecución local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Compilación de producción

```bash
npm run build
npm start
```

## Variables de entorno opcionales

Consulta `.env.example` para configurar límites extendidos de lectura o datos de contacto.

## Escalabilidad preparada

El proyecto está organizado para incorporar fácilmente en el futuro:
- Tienda de packs visuales y complementos dentro de la app
- Cuentas de usuario y licencias
- Tickets y soporte directo desde **Kazevel OS** y **Kazevel Air**
