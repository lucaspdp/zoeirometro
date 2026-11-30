<div align="center">

[Português](README.md) · [English](README.en.md) · **Español**

# Zoeirômetro

**La notaría que da fe de tu GitHub.**

Un analizador de perfil con sentido del humor: pone nota, se burla de lo que encuentra y además dice qué arreglar.

![HTML, CSS y JS](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-sin%20build-1d5a4c?style=flat-square)
![Idiomas](https://img.shields.io/badge/idiomas-pt%20%7C%20en%20%7C%20es-c9a544?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/corre%20en-GitHub%20Pages-b81f47?style=flat-square)
[![Estrellas](https://img.shields.io/github/stars/lucaspdp/zoeirometro?style=flat-square&color=c9a544)](https://github.com/lucaspdp/zoeirometro/stargazers)

**[Abrir Zoeirômetro](https://lucaspdp.github.io/zoeirometro/es/)**

<img src="docs/es/inicio.png" alt="Pantalla inicial de Zoeirômetro" width="820">

</div>

"Zoeira" es como se le dice en Brasil a la burla entre amigos. El Zoeirômetro es el aparato que mide cuánta se merece tu perfil.

## Qué hace

Escribes un usuario de GitHub y recibes un dictamen: una nota de 0 a 100, un título, un sello y una frase con filo para cada uno de los ocho exámenes. Debajo viene la lista de qué hacer para mejorar, ordenada por cuánto aporta cada punto a la nota.

<div align="center">
<img src="docs/es/laudo.png" alt="Ejemplo de dictamen" width="640">
</div>

El resultado no tiene nada de aleatorio. Las frases se eligen a partir del nombre de usuario y del tramo de cada examen, así que el mismo perfil con los mismos datos siempre genera el mismo dictamen. La cuenta completa queda a la vista en la sección "Cómo se calculó la nota".

## Los ocho exámenes

| Examen | Peso | Qué mira |
| --- | :---: | --- |
| Escaparate | 15 | Nombre, bio, ubicación, sitio web, contacto y README de perfil |
| Esmero | 15 | Descripción, licencia, temas y sitio web de los repositorios |
| Pulso | 15 | Qué tan reciente fue el último push y cuántos proyectos se movieron en el año |
| Fama | 15 | Estrellas y seguidores, en escala logarítmica |
| Limpieza | 10 | Repositorios parados hace más de 2 años sin archivar |
| Autoría | 10 | Proyectos propios frente a forks |
| Repertorio | 10 | Cantidad de lenguajes distintos |
| Tracción | 10 | Índice h de estrellas y forks recibidos |

## Widgets para el README

Después del dictamen se pueden descargar tres imágenes (SVG o PNG) y copiar el Markdown listo.

<div align="center">

<img src="docs/es/carteirinha.svg" alt="Widget carné" width="520">

<img src="docs/es/radar.svg" alt="Widget radar" width="380">

<img src="docs/es/selo.svg" alt="Widget sello" width="340">

</div>

Las imágenes de arriba son de un perfil ficticio.

### Widgets siempre actualizados

Los archivos descargados desde el sitio son estáticos. Para no tener que generarlos de nuevo a mano, el proyecto trae una GitHub Action que rehace los tres widgets y solo hace commit cuando algo cambió.

En el repositorio de tu perfil (el que lleva tu nombre de usuario), crea `.github/workflows/zoeirometro.yml`:

```yaml
name: Zoeirômetro

on:
  schedule:
    - cron: '0 6 * * 1' # todos los lunes, 06:00 UTC
  workflow_dispatch:

permissions:
  contents: write

jobs:
  widgets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: lucaspdp/zoeirometro@main
        with:
          lang: es
```

Después basta con referenciar los archivos en el README del perfil:

```markdown
[![Mi dictamen en Zoeirômetro](./zoeirometro-carteirinha.svg)](https://lucaspdp.github.io/zoeirometro/?u=TU-USUARIO)
```

| Opción | Por defecto | Para qué sirve |
| --- | --- | --- |
| `username` | dueño del repositorio | Usuario que se analiza |
| `lang` | `pt` | Idioma de los widgets: `pt`, `en` o `es` |
| `output-dir` | `.` | Carpeta donde se guardan los SVG |
| `commit` | `true` | Hace commit y push cuando cambia algún widget |
| `commit-message` | `Atualiza widgets do Zoeirômetro` | Mensaje del commit |

Los archivos generados son `zoeirometro-carteirinha.svg` (carné), `zoeirometro-radar.svg` y `zoeirometro-selo.svg` (sello). El mismo generador se puede ejecutar en tu máquina:

```
node scripts/gerar-widgets.js tu-usuario es carpeta-de-salida
```

## Idiomas

Portugués, inglés y español, cada uno con su propia página: `/pt/`, `/en/` y `/es/`. La raíz del sitio solo detecta el idioma del navegador y redirige; si cambias con el selector de la esquina de la página, la elección se recuerda en la próxima visita.

```
/?u=usuario           abre en el idioma del visitante
/es/?u=usuario        abre directo en español
```

La nota es la misma en los tres; solo cambian los textos.

## SEO

Cada página de idioma sale con título y descripción propios, `canonical`, `hreflang` apuntando a las otras dos, Open Graph, Twitter Card y datos estructurados. También hay un `sitemap.xml`.

Las direcciones de las etiquetas apuntan a `lucaspdp.github.io/zoeirometro`. Si el sitio cambia de lugar, reemplaza ese texto en los archivos `.html` y en el `sitemap.xml`.

## Cómo ejecutarlo

No tiene dependencias ni build. Abre `index.html` directo en el navegador o levanta cualquier servidor estático:

```
python3 -m http.server 8000
```

Para publicar, activa GitHub Pages en el repositorio (Settings, Pages, rama `main`, carpeta raíz).

## Por dentro

El código, los comentarios y los nombres de archivo están en portugués.

```
index.html        detecta el idioma y redirige
pt/ en/ es/       la página de cada idioma
css/style.css
js/engine.js      métricas, pesos y recomendaciones
js/i18n/          textos y chistes de cada idioma
js/widgets.js     rosetón y widgets en SVG
js/app.js         API de GitHub, pantalla y descargas
scripts/          generador de widgets para usar fuera del navegador
action.yml        la GitHub Action
img/              imágenes para compartir
sitemap.xml
```

Para añadir un idioma, copia una de las carpetas de página y el archivo correspondiente en `js/i18n/`, traduce los dos e incluye el nuevo código en la lista del `index.html` de la raíz, en los enlaces del selector y en el `sitemap.xml`.

## Límites

- Todo corre en el navegador de quien entra, usando solo datos públicos. No se envía nada a un servidor propio.
- Sin token, la API de GitHub permite 60 solicitudes por hora por IP. Cada análisis usa de 2 a 6 y queda en caché 15 minutos.
- Los perfiles con más de 500 repositorios se analizan por los primeros 500.
- El contador de dictámenes usa un servicio gratuito de terceros (Abacus). Solo recibe un +1 por análisis, nunca el nombre de usuario. Si el servicio se cae, el contador desaparece y lo demás sigue funcionando.

## Autor

Hecho por [@lucaspdp](https://github.com/lucaspdp). Si el dictamen te hizo reír, deja una [estrella](https://github.com/lucaspdp/zoeirometro). ¿Encontraste un problema o tienes un chiste mejor? Abre una [issue](https://github.com/lucaspdp/zoeirometro/issues).
