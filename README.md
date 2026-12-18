# Retro*World

Página web que trata sobre los sistemas domésticos de videojuegos de los años 80 y 90.
Abarca las denominadas generaciones de la 2ª a la 5ª.

* **Repositorio público (GitHub):** [https://github.com/jdflor-asir/retroworld](https://github.com/jdflor-asir/retroworld)
* **Web Retro*World (Vercel):** [https://retroworld-two.vercel.app](https://retroworld-two.vercel.app)

## Bocetos previos
### Version movil
![Boceto móvil](./assets/boceto-movil.png)
### Version desktop
![Boceto escritorio](./assets/boceto-desktop.png)

## Capturas de la web
### Version movil
![Vista móvil 1](./assets/captura-movil-01.png)
![Vista móvil 2](./assets/captura-movil-02.png)
![Vista móvil 3](./assets/captura-movil-03.png)
![Vista móvil 4](./assets/captura-movil-04.png)
### Version desktop
![Vista escritorio](./assets/captura-desktop.png)

## Tabla de planificación [DIB01]

| Requisitos | Descripción del Requisito | Respuesta del Alumno |
| :--- | :--- | :--- |
| **Temática** | Define de manera clara la temática sobre la que desarrollarás tu web. | Información sobre videojuegos y videoconsolas domésticas de los años 80' y 90' (de la 2ª a la 5ª generación) |
| **Objetivo** | Establece los objetivos funcionales que esperas alcanzar con tu aplicación interactiva. | Dar información sobre los diferentes sistemas de videojuegos domésticos y sus respectivos juegos de los 80 y 90. |
| **Target** | Público objetivo (edad, sector profesional, intereses, etc.). | Amantes y curiosos de los videojuegos retro, de todas las edades. |
| **Alcance** | Determina el alcance conceptual del proyecto (local, nacional o mundial). | Nacional con posibilidad de proyección internacional. |
| **Nombre del sitio** | Define un título comercial y atractivo para tu aplicación. | Retro*World |
| **Logo del sitio** | Elige o diseña un logotipo que represente la identidad visual de tu web. | `./assets/logo.svg` (usado también como favicon del site) |
| **Paleta de colores** | Define tu paleta de colores. Se recomienda usar la herramienta https://www.materialpalette.com/. | **Tema claro:** Fondo principal `#d8edff`, Primario/Cabecera y bordes `#1926d2`, Cajas `#e7f2f1`, Celdas destacadas `#91c9fa`, Rótulos claros `#51d3f5`, Acento/Hover `#c848e2`, Fecha `#d19f21`, Texto oscuro `#000000`, Texto claro `#ffffff`. **Tema oscuro:** Fondo `#0d1117`, Cajas `#161b22`, Celdas `#1f2937`, Campos `#21262d`, Texto `#e6edf3`, Acentos/Bordes `#51d3f5`. |
| **Nombre y URL API externa** | Endpoint o servicio API público que consumirá la aplicación. Añadir el nombre y la url endpoint que usaréis en vuestro código. | **RAWG Video Games Database API** — Endpoint base: `https://api.rawg.io/api` — Rutas consumidas: `/games`, `/games/{id}`, `/games/{id}/screenshots`, `/platforms/{id}` |
| **Tipografía principal** | Elegir la tipografía para los títulos y encabezados (fuente y tamaños sugeridos). | **Press Start 2P** (Google Fonts, monospace): En logo (`1.2rem`–`1.45rem`), Eslogan/H1 (`0.85rem`–`1.25rem`), Títulos de sección/H2 (`0.85rem`–`1rem`), Botones/menú (`0.65rem`–`0.85rem`). |
| **Tipografía secundaria** | Elegir la tipografía para los textos de párrafo y cuerpo de contenido. Su tamaño mínimo recomendado debe ser de 16px (1rem). | **Open Sans** (Google Fonts, sans-serif): Párrafo y cuerpo de contenido `1rem` (`16px` mínimo), con pesos `400`, `600` y `700`. |
| **Repositorio GitHub** | Enlace URL del repositorio público en GitHub. | https://github.com/jdflor-asir/retroworld |
| **Despliegue Vercel** | Enlace URL público de la aplicación operativa en Vercel. (tarea 5) | https://retroworld-two.vercel.app/ |


## Descripción del funcionamiento de la web

### Encabezado y navegación
En la parte superior se encuentra el bloque de navegación que da acceso a los distintos apartados de la web:
* **Biblioteca:** Página principal con el contenido general y más completo.
* **Galería *(en construcción)*:** Acceso a la galería centrada exclusivamente en imágenes tanto de juegos como de sistemas, sin bloque de noticias, formulario ni fichas.
* **Foros *(en construcción)*:** Acceso a los foros (actualidad, emuladores, compra-venta, etc.).
* **Contacto *(en construcción)*:** Página con los datos de contacto para consultas, dudas o problemas con la web y accesos.
* **Login *(simulado)*:** Enlace de acceso de usuario.
* **Accesibilidad:** Botones para aumentar, reducir y restablecer por defecto el tamaño de la fuente, además de una bombilla para alternar entre modo claro y oscuro.

### Biblioteca (página principal)
Estructurada en tres zonas principales:
* **Izquierda — Bloque de noticias:** Muestra noticias, curiosidades y efemérides relacionadas con las videoconsolas y videojuegos que abarca la web.
* **Centro (izquierda):**
  * **Ficha región juego:** Muestra la portada, contraportada y una captura del menú principal del videojuego seleccionado en el buscador, permitiendo alternar entre regiones (`EU`, `USA`, `JAP`).
  * **Carrusel:** Visualiza las distintas capturas de pantalla del videojuego seleccionado.
  * **Botones de recursos:** *Trucos* (despliega los trucos del juego si dispone de ellos), *Manual* (visualización y descarga del manual) y *Guía* (enlace/descarga de guías oficiales o externas como GameFAQs).
  * **Formulario («Cuéntanos algo»):** Permite enviar un comentario rápido que se volcará en el futuro foro general.
* **Centro (derecha):**
  * **Buscador:** Permite buscar la ficha de un juego (reflejada en la *Ficha región juego* y su sinopsis en *MISIÓN*) o buscar por sistema (mostrando sus datos básicos e historia en *MISIÓN*).
  * **Resumen juego/sistema:** Muestra información básica del videojuego o videoconsola seleccionada y una descripción detallada en el recuadro *MISIÓN*.
* **Derecha — Generaciones:** Consta de 4 pestañas desplegables con las videoconsolas más relevantes de cada generación. *Nota: al pulsar en una consola se carga su información directamente en la ficha del buscador de sistemas.*

### Footer
Resumen de contenidos, accesos a los diferentes apartados de la web e información complementaria.

### Ejemplos de prueba para el buscador (API RAWG)
Dado que la API puede tardar un poco en cargar las imágenes, algunos ejemplos recomendados para probar el buscador son:
* **Videojuegos:** `Final Fantasy V`, `Final Fantasy VII`, `Luigi`, `Tekken`, `Call of Duty`, `Fire Emblem`, `Street Fighter II`.
* **Sistemas:** `Megadrive`, `SNES`, `Neo Geo`, `3DO`.

## Declaración de transparencia de IA

Para el desarrollo y creación de esta web se ha utilizado la IA **Gemini** de diferentes maneras:

* **Explicación y ejemplos:** Para comprender en profundidad conceptos y sintaxis de HTML, CSS y JavaScript mediante ejemplos prácticos (por ejemplo, cómo dar forma o posicionar un elemento, o qué hace una función y el porqué de su sintaxis), usándola de forma complementaria a los apuntes de la asignatura.
* **Revisión de errores:** Comprobación puntual de bloques de código (HTML, CSS o JS) tras implementarlos para detectar fallos de sintaxis, código redundante o ayudar a localizar errores durante la ejecución.
* **Ayuda en la maquetación:** Apoyo para encuadrar y ajustar proporciones o divisiones cuando la página requería coordinar muchos bloques en móvil y escritorio.
* **Integración de la API:** Ayuda en el proceso de conectar la aplicación con la API externa y obtener los datos necesarios.
  * *Nota:* Inicialmente se valoró utilizar la API de **ScreenScraper**, pero requería validación previa del proyecto y una segunda contraseña. Por ello se utilizó **RAWG**, que resulta más limitada para recursos retro; Gemini también ayudó a estructurar el almacenamiento de las fotos locales de las videoconsolas para mostrarlas en el buscador.

## Estructura del proyecto

```text
retroworld/
├── index.html                  # Página principal (Biblioteca)
├── galeria.html                # Página secundaria de galería
├── foros.html                  # Página secundaria de foros
├── contacto.html               # Página secundaria de contacto
├── README.md                   # Documentación oficial del proyecto
├── css/
│   └── styles.css              # Hoja de estilos Mobile-First con variables CSS
├── js/
│   └── main.js                 # Lógica Vanilla JS, eventos y consumo de API RAWG
└── assets/                     # Recursos gráficos, bocetos y capturas
    ├── logo.svg                # Logotipo y favicon de la web
    ├── logon.png               # Icono de acceso (Login)
    ├── bombilla-off.webp       # Icono modo claro
    ├── bombilla-on.webp        # Icono modo oscuro
    ├── reset.webp              # Icono para restablecer tamaño de fuente
    ├── eu-icon.png             # Bandera región EU
    ├── usa-icon.png            # Bandera región USA
    ├── jap-icon.png            # Bandera región JAP
    ├── boceto-movil.png        # Boceto previo versión móvil [DIB02]
    ├── boceto-desktop.png      # Boceto previo versión escritorio [DIB03]
    ├── captura-movil-01.png    # Captura real móvil 1
    ├── captura-movil-02.png    # Captura real móvil 2
    ├── captura-movil-03.png    # Captura real móvil 3
    ├── captura-movil-04.png    # Captura real móvil 4
    ├── captura-desktop.png     # Captura real escritorio
    ├── dinamite-front.jpg      # Carátula frontal (Dynamite Headdy)
    ├── dinamite-back.jpg       # Carátula trasera (Dynamite Headdy)
    ├── dinamite-screen.png     # Pantalla de título (Dynamite Headdy)
    ├── dinamite-sc01.png       # Captura carrusel 1
    ├── dinamite-sc02.jpg       # Captura carrusel 2
    ├── dinamite-sc03.png       # Captura carrusel 3
    ├── dinamite-sc04.png       # Captura carrusel 4
    ├── megadrive.webp          # Imagen de consola Megadrive
    ├── megadrive-ficha.webp    # Imagen de consola Megadrive para ficha
    ├── 3DO.jpg                 # Foto local 3DO
    ├── 32X.jpg                 # Foto local Sega 32X
    ├── Amiga-CD32.jpg          # Foto local Amiga CD32
    ├── Atari-2600.jpg          # Foto local Atari 2600
    ├── Atari-5200.jpg          # Foto local Atari 5200
    ├── Atari-7800.jpg          # Foto local Atari 7800
    ├── ColecoVision.jpg        # Foto local ColecoVision
    ├── Intellivision.jpg       # Foto local Intellivision
    ├── Magnavox-Odyssey.jpg    # Foto local Magnavox Odyssey
    ├── NEC-PC-FX.jpg           # Foto local PC-FX
    ├── Neo-Geo-AES.jpg         # Foto local Neo Geo AES
    ├── NES.jpg                 # Foto local NES
    ├── Nintendo-Super.jpg      # Foto local Super Nintendo / Super Famicom
    ├── PC_Engine.jpg           # Foto local PC Engine
    ├── Philips-CDi.jpg         # Foto local Philips CD-i
    ├── Pippin.jpg              # Foto local Apple Bandai Pippin
    ├── PSX.jpg                 # Foto local PlayStation
    ├── Sega-CD.jpg             # Foto local Mega CD / Sega CD
    ├── Sega-Master-System.png  # Foto local Master System
    ├── Sega-Saturn-Console.jpg # Foto local Sega Saturn
    ├── Sega-SG-1000.jpg        # Foto local Sega SG-1000
    └── Vectrex-Console.jpg     # Foto local Vectrex
    ```
