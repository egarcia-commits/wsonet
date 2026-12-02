# Plan SEO – wsonet.com (WSO · Worldwide Supply Operations)

## Lo que ya lleva la web
- Dos idiomas con URL propia: español en `https://wsonet.com/` (idioma por defecto, como la web actual) e inglés en `https://wsonet.com/en/`. Cada página enlaza a su versión en el otro idioma con `hreflang` y `x-default` → español.
- Título y descripción únicos por página e idioma (≤ 60 y ≤ 155 caracteres), un solo H1 por página y encabezados H2/H3 ordenados por secciones.
- Datos estructurados (JSON-LD): Organization (razón social, dirección de Madrid, correo, teléfono, idiomas de atención, áreas: Europa, Latinoamérica, Golfo), WebSite, WebPage y BreadcrumbList.
- Open Graph y Twitter Card con imagen 1200×630 (para que el enlace se vea bien en LinkedIn y WhatsApp).
- `sitemap.xml` con las 4 URL y sus alternativas de idioma; `robots.txt` que lo declara.
- Velocidad: imágenes WebP en 4 tamaños, fuentes propias WOFF2, CSS/JS minificados y sin terceros. Lighthouse: escritorio 100/100/100/100, móvil 99/100/100/100.
- Las URL de la web antigua (`/` y `/en/`) se mantienen, así que no se pierde lo ya indexado. `www.wsonet.com` redirige 301 a `wsonet.com`.

## Palabras clave (según lo que hace WSO en el PDF)
**Español (principales):** trading internacional de energía · suministro industrial internacional · importación de productos petroquímicos · proveedor de fuelóleo / GLP / coque de petróleo · distribuidor de aceites base y lubricantes · importación de resinas PP, PE, PVC · fertilizantes a granel · amoniaco verde suministro · sourcing industrial Asia · empresa de trading Madrid.
**Inglés:** international trading company Madrid · industrial supply Europe Latin America · petroleum coke supplier · base oils supplier Europe · PP PE resin import EU · bulk fertilizer supplier · green ammonia supply · sourcing from Asia to Europe · EU import REACH compliance trader.
**Larga cola (para futuras páginas o noticias):** "importar coque de petróleo a España", "proveedor de aceite base grupo II", "cómo importar resinas a la UE con REACH", "suministro FOB CIF entregado en planta".

## Siguientes pasos (en orden)
1. **Subir la web y activar SSL** (ver LEEME). Comprobar que `https://wsonet.com` carga y que `www` redirige.
2. **Google Search Console**: entrar en search.google.com/search-console → *Añadir propiedad* → tipo **Dominio** `wsonet.com` → verificar con el registro TXT en el DNS de Bluehost (cPanel → Zone Editor). Después: *Sitemaps* → enviar `https://wsonet.com/sitemap.xml` y pedir indexación de `/` y `/en/`.
3. **Bing Webmaster Tools**: importar la propiedad desde Search Console (2 clics).
4. **Google Business Profile**: crear la ficha "Worldwide Supply Operations (WSO)" con la dirección de C/ Playa de Riazor 22, teléfono +34 91 140 59 24 y web. Categoría sugerida: "Empresa de importación y exportación". Verificar por correo postal o vídeo. Usar exactamente el mismo nombre, dirección y teléfono que la web.
5. **LinkedIn de empresa**: misma descripción corta que la web y enlace a wsonet.com (y la web debería enlazar al LinkedIn cuando exista: pásame la URL).
6. **Contenido**: lo que más posiciona en B2B son páginas propias por línea de producto (p. ej. `/lubricantes-aceites-base/`, `/petroquimica-plasticos/`) con especificaciones típicas, Incoterms y documentación. Cuando quieras, las añado con el mismo diseño.
7. **Cifras de trayectoria** ya publicadas (25 años, 7+ países de origen, 300+ operaciones, 700+ contenedores): mantenlas actualizadas; dan confianza y mejoran la conversión.
8. Revisar Search Console una vez al mes (consultas, clics, errores de indexación).
