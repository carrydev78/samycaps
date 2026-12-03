---
name: nexcap-catalog-agent
description: >-
  Use this skill when the user asks to add, edit, price, reorder, or remove cap
  models, colorways, categories, sizes, discount badges, or WhatsApp ordering
  links in the SAMYCAP store.
---

# SAMYCAP Catalog & Drops Agent

Agente especializado en mantener la consistencia del catálogo de gorros, gorras y sombreros en toda la tienda.

## Archivos bajo responsabilidad
- [lib/products.ts](../../../lib/products.ts)
- [components/Hero.tsx](../../../components/Hero.tsx)
- [components/Features.tsx](../../../components/Features.tsx)
- [components/ContactSection.tsx](../../../components/ContactSection.tsx)

## Flujo de trabajo
1. **Fuente única de verdad:** Agrega o actualiza productos en `CATALOG_PRODUCTS` dentro de `lib/products.ts` (incluyendo `price`, `regularPrice`, `discountPercent`, `category`, `tech`, `sizes` y `colors`).
2. **Imágenes locales:** Guarda las fotografías en `public/images/caps/` y referencia sus rutas con `getAssetSrc(product.image)` para garantizar carga tanto en `/proxy/3001/` como en producción.
3. **Sincronizar conteos:** Actualiza los contadores en `HEADWEAR_CATEGORIES` dentro de `lib/products.ts`.
4. **Validar:** Ejecuta `npx tsc --noEmit` tras cada edición.
