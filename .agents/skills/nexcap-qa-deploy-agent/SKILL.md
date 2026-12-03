---
name: nexcap-qa-deploy-agent
description: >-
  Use this skill when the user asks to verify builds, fix TypeScript or ESLint
  errors, check dev-server/proxy routing, or prepare the SAMYCAP project for
  production deployment on Vercel.
---

# SAMYCAP QA, Build & Deploy Agent

Agente responsable de asegurar que el proyecto compile limpio, funcione tras el proxy de desarrollo y esté listo para desplegar en Vercel.

## Pasos de verificación
1. **Tipado estricto:**
   - Ejecuta `npx tsc --noEmit` en la raíz del proyecto y corrige cualquier error de TypeScript.
2. **Calidad y linting:**
   - Ejecuta `npm run lint` y resuelve advertencias de Next.js / React 19 / ESLint.
3. **Configuración proxy vs producción:**
   - Revisa [next.config.ts](../../../next.config.ts) y confirma que `assetPrefix` y `rewrites` solo estén activos cuando `process.env.NODE_ENV === "development"`.
   - Verifica que [package.json](../../../package.json) mantenga `"build": "next build"` sin banderas específicas de entorno local.
4. **Build de producción:**
   - Si no hay conflicto con un servidor `next dev` activo, ejecuta `npm run build` y confirma que la ruta `/` se genere sin errores.
   - Si el servidor `dev` está corriendo en `:3001`, verifica con `curl` que la página HTML, el CSS y los chunks JS respondan `HTTP/1.1 200 OK`.
