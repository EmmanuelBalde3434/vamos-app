# Sistema de diseño · Versión 1.3

**¿Vamos?** · Tú eliges el plan, nosotros conectamos.

## Identidad

El logotipo usa Bricolage Grotesque Variable con signos de interrogación en coral. Los encabezados comparten la misma familia. Manrope Variable se usa en el cuerpo, los campos y las acciones. Ambas fuentes se sirven localmente.

| Uso | Color |
| --- | --- |
| Superficie principal | Blanco `#FFFFFF` |
| Acceso y acentos cálidos | `#FFF7F4` |
| Fondo neutro | `#F6F6F8` |
| Texto principal | `#262629` |
| Texto secundario | `#676365` |
| Marca y texto grande destacado | Coral `#CF5045` |
| Botones, enlaces y foco | `#BD4139` |
| Acción bajo el puntero | `#A1332E` |

El coral de los botones y el gris secundario se oscurecieron para dar más contraste al texto pequeño. El título de portada escala entre 56 y 68 px en escritorio amplio. Los títulos de página llegan a 44 px y los de sección a 36 px. El texto general mide de 16 a 18 px.

## Componentes

- **Acceso.** Un panel de hasta 466 px reúne la marca, el indicador 18+, las dos declaraciones, los documentos y las acciones. La aceptación conserva la versión de los términos `demo-1.1`. Es una declaración local de edad.
- **Portada.** El buscador combina plan, lugar y fecha. Las cuatro categorías pasan a dos columnas en móvil. Los pasos de uso y las medidas de seguridad se organizan en grupos de tres.
- **Explorador.** El icono de cuadrícula identifica Todos y la brújula identifica Experiencias. Los filtros se agrupan en un diálogo hasta 920 px. El catálogo usa cuatro columnas por encima de 1190 px, tres hasta ese ancho, dos hasta 920 px y una hasta 530 px.
- **Tarjeta.** La foto abre el perfil y el corazón gestiona favoritos. Cada tarjeta incluye la etiqueta «Perfil demo». El precio inicial y los minutos pertenecen a la misma opción disponible. El orden por precio utiliza esa tarifa después de aplicar los filtros.
- **Privacidad.** Los perfiles privados y protegidos muestran un candado y una explicación del permiso. No se incluyen archivos de fotos restringidas. La solicitud de acceso es una simulación.

La ruta `/sistema` reúne los ejemplos en desarrollo. Consulta [los estilos base](../src/app/globals.css), [el catálogo y perfil](../src/app/marketplace.css) y [el acceso y los documentos](../src/app/public-pages.css).

## Inicio de sesión e incorporación

Las rutas de cuenta conservan el logotipo, las fuentes locales y el color de acción de la versión 1.2. La cabecera identifica la demostración. El acceso y la recuperación concentran el formulario en una columna. En el registro, una lista lateral muestra las etapas en escritorio. Hasta 790 px se sustituye por el nombre del recorrido, el paso actual y la barra de avance.

Los campos tienen etiquetas visibles y los errores reciben el foco. Los selectores de varias opciones anuncian su estado con `aria-pressed`. Los niveles de privacidad usan opciones de selección única. Solo la opción pública incluye el retrato sintético de ejemplo. El registro comienza con el acceso privado. El [estilo de las pantallas de cuenta](../src/app/%28cuenta%29/account.css) reutiliza las variables globales.

## Fotografía de la versión 1.2

Los [14 archivos WebP](../public/media/fase-1-2/) provienen de cinco generaciones con ImageGen integrado. Se usó Sharp para separar las cuadrículas, redimensionar las imágenes y exportar los archivos. Todos los retratos representan personas adultas ficticias.

| Ubicación | Archivo | Dimensiones |
| --- | --- | --- |
| Portada de la caminata por la ciudad | `portada.webp` | 1440 × 810 |
| Citas, videollamadas, eventos y experiencias | `plan-citas.webp`, `plan-videollamadas.webp`, `plan-eventos.webp`, `plan-experiencias.webp` | 760 × 504 |
| Perfiles públicos | `valeria.webp`, `nina.webp`, `renata.webp`, `sofia.webp`, `fer.webp`, `lucia.webp`, `camila.webp`, `alex.webp` | 619 × 619 |
| Acompañantes en el parque | `acompanantes.webp` | 1050 × 700 |
| Vista previa para compartir | `src/app/opengraph-image.jpg`, derivada de la portada | 1200 × 630 |

La galería de Camila conserva `public/media/taller.webp` como segunda imagen. El [inventario de la fase 1.1](FOTOGRAFIA_1_1.md) guarda los encargos anteriores.

<details>
<summary>Encargos originales de ImageGen para la versión 1.2</summary>

**Portada**

```text
Photorealistic contemporary lifestyle photograph for a Mexican social activity marketplace. Wide landscape 16:9 hero photo. Candid spontaneous shared laughter of a diverse group of THREE fictional adult Mexican friends in their early and late 30s walking outdoors toward the photographer in a sunny open urban pedestrian plaza in Mexico City, NOT posing for the camera. Woman on left in a sky blue striped overshirt over white, in the middle a woman with shoulder length curly dark hair in a bright coral summer shirt carrying sunglasses, on right a man in his late 30s in a white tee with light overshirt. Waist-up medium environmental framing with people near center, looking at EACH OTHER, candid, different expressions and natural skin, relaxed interaction. Bright warm clean daylight, vivid greens from street trees, some crisp modern colorful architecture out of focus, bright open sky. Clear sense of human connection, airy soft shadows, elegant editorial photo shot with a 35mm digital camera, punchy true colors, no film grade, no workshop, no cafe, no sepia. Leave room above heads and at sides to crop. No titles, logos, watermarks, collage or UI.
```

**Categorías**

```text
Generate a photographic contact sheet for four Mexican social activities. EXACTLY 2 columns and 2 rows edge to edge at center, no gutters, no borders, four EQUAL SIZE distinct LANDSCAPE photos, overall horizontal 3:2 canvas. TOP LEFT: cheerful Mexican adult woman and man seated facing one another at a sidewalk ice cream shop chatting over fresh bright gelato in cones looking at each other; sunny turquoise awning, outdoors. TOP RIGHT: View over shoulder of an adult using a laptop, close enough to clearly see a friendly smiling adult Mexican woman on the large screen waving hello during a video call. Clean, bright airy white apartment, pale blue wall and plants behind laptop. BOTTOM LEFT: spontaneous fun moment of Mexican adult friends dancing at an evening outdoor party with warm string lights above their heads, woman wearing a bright fuchsia party dress and man in navy shirt, celebratory. BOTTOM RIGHT: two adults wearing colorful daypacks hiking on green sunny mountain ridge in Valle de Bravo looking out toward a lake, rear view, blue sky. Authentic fresh contemporary lifestyle photography full of life and movement, different environments. Center the activity and faces within each tile. No captions, no brand names, no typography, no watermarks. No extreme lighting, no plastic skin, no sexualization.
```

**Acompañantes**

```text
A bright photorealistic contemporary lifestyle photograph for a Mexican social marketplace. Wide landscape 3:2 composition of a fictional Mexican woman in her early 30s with short wavy brown hair and light blue denim overshirt sitting outdoors on a public park bench, looking down at her phone with a relaxed smile, clearly checking her availability before joining two friends in softly out-of-focus background carrying colorful yoga mats. Her own rolled-up coral yoga mat beside her, relaxed ordinary sports clothing, no visible messages, no visible screen. Worn textured natural materials, bright morning dappled sunlight, city greenery, fresh colorful clear photography with natural skin and warmth. Candid environmental medium wide shot. No words, watermarks, brands, collage, sensual poses or gym advertising.
```

**Valeria, Nina, Renata y Sofía**

```text
Produce ONE square photographic contact sheet, 2 columns x 2 rows. FOUR perfectly aligned equal SQUARE photos meeting at exact horizontal and vertical middle, edge to edge with no lines or gutters. Each separate image is a luminous, natural, contemporary candid environmental portrait of ONE fictional Mexican adult, waist-up to hip shot from several feet away, head under 25% of image height, full head well inside each square, wide environmental context around them, crisp clean 35mm digital color, skin details, relaxed real-life expressions. TOP LEFT: Valeria, 28, long dark wavy hair, white tee and coral linen shirt, seated at a bright blue painted outdoor table with an illustrated sketchbook, half smile looking up from drawing. TOP RIGHT: Nina 29 with curly brown hair and eyeglasses, candid grin holding a mirrorless camera in a bright city flower market, white blouse, jeans. BOTTOM LEFT: Renata, 30 straight dark hair and fringe, green shirt, carrying a book and canvas bag in an airy, modern well-lit bookstore with bright white shelves, facing slightly left. BOTTOM RIGHT: Sofía 27 young Afro-Mexican adult with short natural curly black hair, cheerful in denim jacket over yellow t-shirt, in urban plaza with modern colorful geometric architecture. Distinct facial features, directions, environments and clothing. Natural body language. Keep the faces near the horizontal center in each panel and above center vertically, with sky or background above the head. No headshots, no tight crops, no text, no sexualized poses or watermarks.
```

**Fer, Lucía, Camila y Alex**

```text
One square contact sheet for Mexican social marketplace. EXACTLY 2 columns x 2 rows of equal, perfectly aligned, square edge to edge photographs meeting at center of canvas, no margins or dividing lines. FOUR distinct luminous candid environmental half body or three-quarter portraits from at least 2 meters away of fictional adults. Each adult person alone in their own tile. Keep the whole head and torso, head small (under 25% of panel height), room above each head and enough environment to make each context obvious. Top left Fer, 31 short pixie dark hair, round face, broad relaxed smile, sky-blue cotton t-shirt and casual trousers on a walk through a bright verdant park, in front of jacaranda trees. Top right Lucía, 34 medium brown-skinned woman with a single long loose dark braid, red-orange button up shirt over white tee, sitting on a yellow bench in a modern sunny public plaza of Mérida looking sideways. Bottom left Camila 29 with chestnut waves and a light blue shirt, smiling and looking up, painting a colorful abstract canvas at a sunny art class with white walls. Bottom right Alex, 32 brown-skinned man with stubble, short curly dark hair, dark blue overshirt and white t-shirt smiling naturally beside outdoor record stalls in Mexico City. True vivid contemporary lifestyle photography, candid, genuine friendly emotions, bright natural lighting, varied perspectives, individualized faces. No makeup retouching, no sensuality, no logos, no legible titles or watermarks.
```

</details>
