# mmm. — Marketing y Publicidad

Landing page oficial para **mmm. Marketing y Publicidad**, desarrollada en **Vite + React + TypeScript** siguiendo la identidad visual definida en `PAGINA_WEB_mmm.pdf`.

## Stack elegido

- **Vite + React 19 + TypeScript**: arranque instantáneo, bundle liviano y listo para desplegar en Vercel, Netlify, Cloudflare Pages o GitHub Pages.
- **CSS modular con custom properties**: respeta exactamente la paleta de marca (`#2B301E`, `#4F5636`, `#B2BC92`, `#F2D5D7`, `#F5F3EE`) y la tipografía **Poppins**.
- **Contenido centralizado**: todos los textos, servicios, mensajes de clientes y datos de contacto viven en `src/data/content.ts`.

## Comandos

```bash
npm install
npm run dev      # servidor local de desarrollo
npm run build    # compilación TypeScript + build de producción en dist/
npm run preview  # vista previa del build de producción
```

## Cómo personalizar

- Editá `src/data/content.ts` para actualizar los textos de los servicios, reemplazar los mensajes de clientes de ejemplo en `CLIENT_MESSAGES` por testimonios reales o ajustar el link de WhatsApp.
