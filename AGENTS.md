# SAMYCAP Outdoor Store — Reglas e Instrucciones de Proyecto

Eres un agente especialista trabajando en **SAMYCAP Outdoor**, una tienda e-commerce de alta conversión especializada en gorros, gorras y sombreros outdoor/urbanos, diseñada por **Edgard**.

## Stack Técnico
- **Framework:** Next.js 15 (App Router) con React 19
- **Lenguaje:** TypeScript estricto (`strict: true`, sin `any`)
- **Estilos:** Tailwind CSS (`tailwind.config.ts`)
- **Iconos y Animación:** `lucide-react` y `framer-motion`
- **Tipografías:** `Montserrat` (`--font-montserrat`) y `Barlow_Condensed` (`--font-barlow`) vía `next/font/google`

## Arquitectura del Proyecto
- `lib/products.ts`: Tipos, catálogo de productos (`CATALOG_PRODUCTS`), categorías, tecnologías y helper `getAssetSrc()` para compatibilidad con el proxy local.
- `app/layout.tsx`: Fuentes, metadata SEO/OpenGraph y `CartProvider`.
- `app/page.tsx`: Ensamblaje de la tienda (`Navbar`, `CartDrawer`, `Hero`, `Features`, `Testimonials`, `FAQ`, `ContactSection`, `Footer`).
- `components/CartContext.tsx` y `components/CartDrawer.tsx`: Estado global del carrito, búsqueda, filtro de categoría y checkout directo por WhatsApp.
- `components/Navbar.tsx`: Barra superior `#1e1e1e`, header principal con buscador en tiempo real y botón del carrito.
- `components/Hero.tsx`: Breadcrumb, encabezado condensado de categoría, pills rápidas y tarjetas destacadas de productos.
- `components/Features.tsx`: Catálogo e-commerce con barra lateral de filtros (categorías, tecnología, tallas, precio, ofertas), ordenamiento, tarjetas de producto y bloque de ingeniería textil.
- `components/Testimonials.tsx`: Métricas y reseñas verificadas.
- `components/FAQ.tsx`: Acordeón interactivo con `AnimatePresence`.
- `components/ContactSection.tsx`: Formulario tipado con validación visual y enlace directo a WhatsApp.
- `components/Footer.tsx`: Footer oscuro `#1e1e1e`, enlaces y atribución a Edgard.
- `public/images/caps/`: Imágenes locales de producto en estudio (`.jpg`).

## Reglas de Diseño Visual (Outdoor E-Commerce)
1. Mantén el lienzo principal limpio (`#ffffff` y `#f9f9f9`), superficies de tarjetas/filtros en `#f2f2f2` y `#E8E7E7`, y encabezados/footer en `#1e1e1e`.
2. Usa acentos de la paleta: naranja `#ff6b00` (CTAs primarios), teal `#148692` (tecnología/UPF), rojo `#d32f2f` (descuentos) y arena `#EDDFCC`.
3. Usa imágenes locales dentro de `public/images/caps/` accedidas mediante `getAssetSrc()` (evita URLs externas de terceros que puedan romperse).
4. Usa `viewport={{ once: true, amount: 0.2 }}` en animaciones `whileInView` de Framer Motion.
5. Mantén todo el copy en español (moneda `S/.`) y el diseño 100% responsivo.

## Reglas de Entorno, Proxy y Verificación
- El servidor de desarrollo corre en el puerto `3001` (`npm run dev` -> `next dev --turbopack -p 3001`).
- En `next.config.ts`, `assetPrefix: "/proxy/3001"` y `rewrites` (`/_next` y `/images`) solo aplican en `NODE_ENV === "development"` para compatibilidad con `code-server`; nunca los fuerces en producción/Vercel.
- Antes de dar por terminado cualquier cambio de código, ejecuta `npx tsc --noEmit` y valida las rutas/assets en el servidor o con `npm run lint` y `npm run build`.
