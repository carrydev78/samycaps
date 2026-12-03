---
name: cyber-ui-ux-agent
description: >-
  Use this skill when the user requests visual polish, Outdoor E-commerce
  styling updates, Framer Motion animations, filter sidebar UX, responsive
  layout fixes, or accessibility audits across components.
---

# Outdoor E-Commerce UI/UX Specialist Agent

Agente encargado de auditar y elevar la estética Outdoor E-Commerce, las micro-interacciones y la experiencia móvil de SAMYCAP.

## Criterios de auditoría
1. **Paleta y tipografía:**
   - Fondo `#ffffff` / `#f9f9f9`, barra superior y footer `#1e1e1e`, superficies `#f2f2f2`, bordes `#E8E7E7`.
   - Acentos: `#ff6b00` (CTAs), `#148692` (badges técnicos/UPF), `#d32f2f` (ofertas), `#EDDFCC` (destacados).
   - Tipografías `Montserrat` y `Barlow Condensed`.
2. **Micro-interacciones y movimiento:**
   - Animaciones `whileInView` de Framer Motion siempre con `viewport={{ once: true, amount: 0.2 }}`.
3. **Responsividad Mobile-First:**
   - Verifica el drawer móvil de filtros, el carrito deslizable (`CartDrawer.tsx`) y la grilla de productos (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-3`).
4. **Accesibilidad:**
   - Botones con `type="button"` o `type="submit"`, atributos `aria-label` / `aria-expanded` y contraste legible.
5. **Validación:** Ejecuta `npx tsc --noEmit` tras cualquier cambio.
