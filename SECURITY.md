# Informe de seguridad – wsonet.com

Fecha: 2 de diciembre de 2026 · Versión revisada: build de producción `dist-prod/` (zip v2)

## Resumen
La web es **estática** (solo HTML, CSS, JS propio, imágenes y fuentes): no hay base de datos, ni PHP, ni WordPress, ni panel de administración que se pueda atacar. El formulario no envía datos a ningún servidor: abre el programa de correo del visitante con la solicitud lista para mandar a info@wsonet.com. No hay cookies, analítica ni scripts de terceros.

## Qué se ha comprobado
| Prueba | Resultado |
|---|---|
| `.htaccess` en Apache 2.4 real (instalado en local) | Sintaxis OK, sin Error 500. Todas las páginas 200. |
| HTTPS forzado y `www` → `wsonet.com` | Redirecciones 301 correctas |
| Cabeceras de seguridad | HSTS, CSP estricta (solo recursos propios, sin código en línea), nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, COOP, CORP: presentes en todas las respuestas |
| Listado de carpetas | Bloqueado (403) |
| Archivos ocultos y de configuración (`.git`, `.env`, `.zip`, `.md`, `_headers`, backups) | Bloqueados (403); `/.well-known/security.txt` sí accesible |
| Restos de la web antigua (`/api/…`) | Bloqueados (403) |
| Página 404 propia | OK |
| Contenido mixto (http dentro de https) | Ninguno |
| Scripts / recursos externos | Ninguno (solo referencias de texto a schema.org en los datos estructurados) |
| Enlaces rotos (linkinator) | 0 rotos (32 enlaces comprobados) |
| Validación HTML (html-validate) | 0 errores |
| Errores de consola / CSP en el navegador | 0 |
| Lighthouse "Best practices" | 100 en móvil y escritorio |
| Compresión gzip y caché | Activas (CSS/JS/fuentes 1 año, imágenes 30 días, HTML siempre revalidado) |

## Lo que tienes que hacer tú (o Bluehost)
1. **Activar SSL** en cPanel → *SSL/TLS Status* (AutoSSL / Let's Encrypt gratuito) para `wsonet.com` y `www.wsonet.com`. Sin SSL la web no abrirá porque fuerza HTTPS.
   - Hoy `http://wsonet.com` (sin s) devuelve **Error 500** en el servidor actual; con el nuevo `.htaccess` redirigirá a https. Compruébalo tras subir.
2. **Subir también el archivo oculto `.htaccess` y la carpeta `.well-known`** (en el Administrador de archivos: *Configuración → Mostrar archivos ocultos*).
3. **Archivos de la web antigua**: el zip no borra nada. En `public_html` quedarán `styles.css`, `polish.css`, `app.js`, la carpeta `api/` (formulario PHP antiguo) y `assets/*.webp`. Recomiendo moverlos a una carpeta de copia de seguridad **fuera** de `public_html` después de comprobar que la nueva web funciona (no lo he hecho yo).
4. Si al subir aparece **Error 500**: renombra `.htaccess` a `htaccess.txt` para que la web vuelva, y avísame con el mensaje de *Errors* de cPanel.
5. **HSTS**: está con `includeSubDomains`. Si tienes subdominios sin SSL (p. ej. `mail.wsonet.com` usado por web), avísame y lo quito. No se ha activado "preload".
6. Cuentas: activa la **verificación en dos pasos** en Bluehost y en el registrador del dominio; es la principal vía de ataque de una web estática.
7. El texto legal (aviso legal y privacidad) está basado en la web actual. Por decisión de WSO **no se publican datos registrales** (CIF, Registro Mercantil). Ten en cuenta que la LSSI los pide en el aviso legal: recomiendo que lo revise un abogado.

## Pruebas tras subir (5 minutos)
- Abrir https://wsonet.com, https://wsonet.com/en/ y https://www.wsonet.com (debe redirigir).
- Pasar https://securityheaders.com/?q=wsonet.com (esperado: nota A/A+) y https://www.ssllabs.com/ssltest/ (esperado: A).
- Abrir https://wsonet.com/.htaccess → debe dar 403/404.
