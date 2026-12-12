# Autoservicio Zacariaz

Sitio estático hecho con HTML, CSS y JavaScript, listo para publicar en GitHub
Pages. El catálogo incluye 95 productos de ejemplo; reemplazalos por los
productos y disponibilidad reales del autoservicio.

Las imágenes se cargan desde fotos locales o fuentes abiertas. Para productos
envasados sin una foto local, el catálogo consulta Open Food Facts, Open Beauty
Facts u Open Products Facts según la categoría y solo usa resultados cuyo nombre
coincide con el producto. Las verduras y algunos productos sin foto envasada
usan fotos de Wikimedia Commons con autor y licencia enlazados en cada tarjeta.
Si no se encuentra una coincidencia confiable, se mantiene una ilustración
referencial.
Para agregar una foto propia, guardala en `img/` y asigná su ruta en `i` dentro
del producto en `app.js`.

GitHub Pages no ejecuta aplicaciones Python; si más adelante necesitás un
servidor o guardar pedidos, habrá que alojar esa parte en otro servicio.

## Publicar en GitHub Pages

1. Subí `index.html`, `styles.css`, `app.js` y este archivo a un repositorio de GitHub.
2. Abrí **Settings → Pages** en el repositorio.
3. En **Build and deployment**, elegí **Deploy from a branch**.
4. Seleccioná la rama `main` y la carpeta `/ (root)`, y guardá.
5. GitHub mostrará la dirección pública de la página en esa misma sección.

Antes de publicar, agregá la dirección, los horarios y un número de contacto
si querés que aparezcan en la página. Para habilitar pedidos por WhatsApp,
también se puede añadir un enlace con el número del comercio.
