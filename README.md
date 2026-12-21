# Material escolar · Klasse 6 / 6.º grado / Year 6

Web pública con videos, cuadernos de estudio y fichas de Ciencias y Matemáticas, en español, alemán e inglés:
**https://hneyra.github.io/material-escolar/**

## Cómo está hecha
Jekyll sin plugins; GitHub Pages la compila al hacer push a `main`.

| Carpeta | Contenido |
|---|---|
| `_data/topics.json` | temas, videos, capítulos y PDF (**generado**, no editar a mano) |
| `_data/ui.json` | textos de la interfaz en los tres idiomas |
| `_layouts`, `_includes`, `assets/css`, `assets/js` | diseño |
| `es/`, `de/`, `en/` | una página por tema (generadas) |
| `pdf/`, `assets/img/` | PDF e imágenes (generados) |

El contenido se genera en el repositorio privado de producción con `scripts/publish_site.py`.

Verla en local: `docker run --rm -p 4000:4000 -v "$PWD":/srv/jekyll jekyll/jekyll:4 jekyll serve`

## Créditos
- Imágenes hechas con IA y narración con voz sintética; los esquemas y figuras se dibujan con exactitud.
- Tipografías: Andika (SIL) y Playwrite (TypeTogether), licencia OFL (`assets/fonts/`).
- Las fuentes didácticas se citan en cada cuaderno.

## Licencia
Fichas, cuadernos, textos e imágenes: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es) (texto completo en `LICENSE`).
Citar como «Material escolar, hneyra.github.io/material-escolar».
No incluye los videos de YouTube, las tipografías (OFL) ni las obras citadas como fuente.
