# Autoservicio Zacariaz

Sitio estático hecho con HTML, CSS y JavaScript, listo para publicar en GitHub
Pages. El catálogo incluye 95 productos de ejemplo; reemplazalos por los
productos y disponibilidad reales del autoservicio.

Las imágenes se buscan desde `app.js` en Open Food Facts, Open Beauty Facts u
Open Products Facts según la categoría. Solo se muestran fotos frontales con
coincidencia de producto y fondo blanco; si no se encuentra una, se muestra
un envase ilustrativo en lugar de una foto dudosa. Para agregar una foto propia,
guardala en `images/products/` y asigná su ruta en `image` dentro del producto
en `app.js`; también podés fijar una URL revisada en `imageUrl`.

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
