# BizDays Global — Checklist para AdSense y SEO

Última actualización: 7 de diciembre de 2026

Este documento resume los cambios hechos para preparar el sitio para la revisión de Google AdSense, los pasos manuales que quedan por hacer y las mejoras opcionales para más adelante.

---

## 1. Qué ha cambiado

Commits (rama `master`, sin subir a remoto):

| Commit | Tema |
|---|---|
| `4648e0a` | date-holidays actualizado de 3.26.8 a 3.40.1 (datos de festivos al día). |
| `3f1eaab` | Fin de semana propio de cada país (viernes–sábado en SA, EG, IL, BH, DZ, LY, SD, BD; viernes en IR; viernes y domingo en BN). Nombres de países y festivos traducidos. Arreglados 34 slugs de país que estaban vacíos o eran «-»; las URL existentes no cambian. |
| `88b9198` | Preparado para la CMP certificada de Google: se han eliminado el banner de cookies propio, el falso «Consent Mode» y los anuncios/afiliados de relleno. El script de AdSense solo se carga en páginas con contenido. Hay un enlace «Configuración de privacidad» en el pie. Se han reescrito los textos legales (sin Google Analytics ni afiliados). |
| `4b34436` | Home: se han quitado las cifras que no se podían demostrar. Página «Sobre el proyecto» reescrita: quién está detrás, fuente de datos (date-holidays 3.40.1, licencia, fecha), método de cálculo, mantenimiento y limitaciones. |
| `bef2c21` | SEO técnico: canonical y hreflang en/es + x-default en todas las páginas, Open Graph y Twitter, JSON-LD (WebSite, Organization, WebApplication, BreadcrumbList, Article, FAQPage), sitemap con alternates y fechas reales, páginas legales en `noindex`, un solo `h1` por página. |
| `c227bd7` | Páginas de país de alta demanda (US, GB, ES, MX, FR, DE, IT, BR, CA, AU, IN): semana laboral, festivos trasladados, festivos regionales, días laborables por mes del año actual y el siguiente, ejemplo calculado, FAQ calculada, fuentes oficiales y un único aviso. El solapamiento con la plantilla ha bajado de ~95 % a 55–67 %. |
| `03dd1d8` | **Error corregido en la calculadora**: según la zona horaria del navegador o del servidor, algunos festivos se aplicaban un día tarde. Por ejemplo, desde Madrid o en Vercel (UTC), Acción de Gracias se saltaba el 27 de noviembre en vez del 26. Afectaba a ~1/3 de los días festivos de todo el mundo. Hay pruebas de regresión. |
| `a7405e8` | Blog: tipografía real (las clases `prose-*` no hacían nada), índice, fecha de actualización, autor y artículos relacionados. Los 5 artículos existentes se han ampliado y hay 4 nuevos. El de festivos de 2025 se sustituye por uno de 2027 con redirección 301/308. Las tablas y ejemplos se calculan con la lógica de la calculadora y una prueba fija cada cifra citada. |
| `1cec577` | Las páginas de país enlazan a las guías más relevantes. |
| `61c9389` | La fecha del resultado en español se muestra como «4 de enero de 2027». |

Verificación tras cada bloque: `npx vitest run` (74 pruebas en verde), `npx tsc --noEmit`, `npx eslint` (solo avisos previos) y `npx next build`.

---

## 2. Pasos manuales (los tienes que hacer tú)

### Antes de desplegar

- [ ] Revisar los commits y hacer `git push` cuando estés conforme. Vercel desplegará automáticamente.
- [ ] En Vercel → Settings → Environment Variables, comprobar que `NEXT_PUBLIC_SITE_URL` es `https://www.bizdaysglobal.com` en Production. En local vale `http://localhost:3000` y por eso el sitemap local muestra esa URL.
- [ ] En Vercel → Settings → Domains, cambiar la redirección de `bizdaysglobal.com` → `www.bizdaysglobal.com` de **307 (temporal)** a **308 (permanente)**.

### En AdSense

- [ ] **Activar la CMP de Google**: AdSense → Privacidad y mensajes → Europa (RGPD) → crear un mensaje de consentimiento para el EEE, Reino Unido y Suiza (marco TCF de IAB). Publicarlo para `bizdaysglobal.com`. La web ya carga el script que lo muestra; no hace falta tocar código.
- [ ] Opcional: en el mismo apartado, configurar el mensaje para las leyes estatales de EE. UU.
- [ ] Opcional, una vez aprobado: crear dos bloques de anuncios (artículo y página de país) y poner sus IDs en Vercel como `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE` y `NEXT_PUBLIC_ADSENSE_SLOT_COUNTRY`. Sin esas variables no se muestra ningún hueco de anuncio vacío. Si prefieres los anuncios automáticos, actívalos en AdSense y no hace falta nada más.
- [ ] Comprobar que `https://www.bizdaysglobal.com/ads.txt` responde con `google.com, pub-6215000381628193, DIRECT, f08c47fec0942fa0`.

### En Google Search Console

- [ ] Enviar (o reenviar) el sitemap: `https://www.bizdaysglobal.com/sitemap.xml`.
- [ ] Solicitar la indexación de las páginas que más han cambiado:
  - `/en` y `/es`
  - `/en/about` y `/es/about`
  - `/en/blog` y `/es/blog`, y los 4 artículos nuevos y el de 2027 en ambos idiomas
  - las 11 páginas de país ampliadas, empezando por España, Estados Unidos, México y Reino Unido
- [ ] Revisar el informe de páginas dentro de una o dos semanas: las páginas de país sin ampliar siguen en `noindex` a propósito.

### Esperar antes de volver a pedir la revisión

- [ ] Esperar **2–4 semanas** después del despliegue para que Google rastree el contenido nuevo, y entonces solicitar de nuevo la revisión en AdSense.

### Pendientes de comprobar a mano

- [ ] La URL de Fair Work (Australia) que se cita como fuente oficial, `https://www.fairwork.gov.au/employment-conditions/public-holidays`, no se pudo verificar automáticamente (la web no respondía). Ábrela en el navegador y, si ha cambiado, actualízala en `src/lib/official-holiday-sources.ts`.
- [ ] La resolución del BOE con las fiestas laborales de 2027 (publicada el 13/10/2026): cuando quieras, añade su identificador como fuente de España para 2027 junto a la de 2026 (`BOE-A-2025-21667`).
- [ ] La página «Sobre el proyecto» promete revisar los errores que se notifiquen y comunicarlos a date-holidays. Conviene tener un hueco fijo, por ejemplo al inicio de cada trimestre, para revisar el correo de contacto y la versión de la biblioteca.

---

## 3. Mejoras futuras (por impacto)

1. **Renderizado estático.** El layout raíz usa `headers()`, así que todas las páginas se generan en cada visita. Pasar el idioma por el segmento `[lang]` en lugar de por la cabecera permitiría servir páginas estáticas: más rápidas (Core Web Vitals) y más baratas.
2. **Decidir qué hacer con las páginas de país sin ampliar** (siguen en `noindex`; ver las opciones en el resumen del trabajo).
3. **Calendarios regionales**: comunidades autónomas, estados alemanes y de EE. UU., provincias canadienses y estados australianos. date-holidays ya tiene los datos; habría que añadir un selector y páginas propias. Es la petición más probable de quien usa la herramienta en serio.
4. **Modo «días entre dos fechas»** en la calculadora. Ahora solo suma o resta, y es una de las búsquedas más frecuentes.
5. **Más perfiles de país** con el mismo formato (Portugal, Países Bajos, Argentina, Colombia, Chile, Japón, Emiratos, Arabia Saudí...), por orden de tráfico en Search Console.
6. **Opción de días hábiles bancarios** (calendario TARGET para el euro, Reserva Federal para EE. UU.), explicada en el artículo de pagos.
7. **Revisión anual del contenido**: en octubre–noviembre, actualizar el artículo de festivos y el de días laborables al año siguiente y subir date-holidays a la última versión. Las pruebas `blog-content.test.ts` avisan si cambia alguna cifra citada.
8. **Limpiar los avisos de ESLint** (variables sin usar en `header.tsx`, `not-found.tsx`, `contact-form.tsx` y `blog/page.tsx`).
