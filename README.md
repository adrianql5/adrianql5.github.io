# adrianql5.github.io

Mi portfolio: https://adrianql5.github.io

HTML, CSS y JavaScript, sin frameworks ni build. La tipografía es Atkinson Hyperlegible Next (licencia OFL) y se sirve desde `fonts/`.

## Verla en local

```bash
python3 -m http.server 3000
```

y abre http://localhost:3000.

## Dónde está cada cosa

```text
index.html          portada: presentación, proyectos, trayectoria, sobre mí y contacto
proyectos/*.html    una página por caso de estudio
css/style.css       todos los estilos (los colores están arriba, en :root)
js/main.js          copiar el correo y marcar la sección actual en la cabecera
img/                foto de perfil y capturas
fonts/              tipografías
404.html            página de error de GitHub Pages
```

## Añadir un proyecto

- A la lista principal: copia un `<li class="project">` de `index.html` y cambia los textos.
- Con página propia: copia uno de `proyectos/*.html`, cambia el contenido y enlázalo desde su `<li>` y desde el «Siguiente» del caso anterior.
- A la lista corta: copia un `<li>` de `<ul class="others">`.
- Las capturas van en `img/`, en JPEG y de unos 1600 px de ancho, con `width` y `height` en la etiqueta `<img>`.

## Despliegue

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main`. Copia a `_site/` solo los ficheros de la web.
