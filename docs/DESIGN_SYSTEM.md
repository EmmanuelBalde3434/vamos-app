# Sistema de diseño · Versión 1.4.1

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
- **Tarjeta.** La foto abre el perfil y el corazón gestiona favoritos. Cada tarjeta indica «Perfil ilustrativo» y nombra el servicio que corresponde a la tarifa. El precio inicial y los minutos pertenecen a la misma opción disponible. El orden por precio utiliza esa tarifa después de aplicar los filtros.
- **Privacidad.** Los perfiles privados y protegidos muestran un candado y una explicación del permiso. No se incluyen archivos de fotos restringidas. La solicitud de acceso es una simulación.

La ruta `/sistema` reúne los ejemplos en desarrollo. Consulta [los estilos base](../src/app/globals.css), [el catálogo y perfil](../src/app/marketplace.css) y [el acceso y los documentos](../src/app/public-pages.css).

## Inicio de sesión e incorporación

La cabecera conserva el logotipo y reúne el aviso de acceso anticipado y uso de datos ficticios. El inicio de sesión coloca el formulario junto a una escena de mercado con un pie de foto sobre fondo cálido. Hasta 880 px se omite la imagen. Las cuentas de prueba se despliegan debajo del formulario. La recuperación mantiene una columna de hasta 416 px.

Las modalidades reutilizan las escenas de la caminata y el parque. Hasta 640 px el recorte queda al lado del texto. La incorporación indica el paso con segmentos horizontales y texto. Los formularios de cuenta se limitan a 536 px y la disponibilidad comparte espacio con la privacidad en pantallas amplias.

<details>
<summary>Fotografía de inicio de sesión · ImageGen integrado</summary>

Archivo [bienvenida.webp](../public/media/bienvenida.webp) de 1122 × 1402 px. Prompt de generación original

```text
A vertical 4:5 lifestyle editorial photograph for a Mexican social outings app. A joyful spontaneous shared moment between two contemporary adult Mexican friends at a sunny outdoor vinyl record flea market in Mexico City in a leafy neighborhood. Two women, one with dark curly hair, light brown skin, wearing a coral red T-shirt and subtle gold hoops; her friend with straight dark hair, medium brown skin and an open light blue cotton shirt over a white top. Late twenties and early thirties. Candid waist-up medium shot, standing side by side facing slightly inward, a genuine funny laugh exchanging glances over finding a vintage vinyl record with an abstract graphic sleeve in the record bins. Both faces fully inside the center of the frame, some room around their heads for cropping, no one looking at the camera. Real documentary film photography, beautiful authentic skin texture and everyday style, warm bright natural late afternoon daylight, background of leafy trees and market stalls softly out of focus. Art directed but very unposed, relaxed real human expressions, inviting. No writing, no typography, no logos or watermarks.
```

</details>

Los campos tienen etiquetas visibles y los errores reciben el foco. Los selectores de varias opciones anuncian su estado con `aria-pressed`. Los niveles de privacidad usan opciones de selección única. Solo la opción pública incluye el retrato sintético de ejemplo. El registro comienza con el acceso privado. El [estilo de las pantallas de cuenta](../src/app/%28cuenta%29/account.css) reutiliza las variables globales.

## Navegación, mensajería y cuenta

La barra principal enlaza Explorar, Favoritos, Mis reservaciones y Mensajes. Hasta 970 px se usa la barra inferior con Perfil como quinto destino. La cabecera móvil agrupa las opciones de acceso y ayuda. La barra inferior reserva espacio para los controles del sistema. Hasta 760 px el directorio cede su lugar al hilo activo. Los filtros se presentan como panel inferior hasta 920 px.

El coral identifica acciones, selección y foco. Las áreas de conversación y la lista de pasos usan neutros. Las fotos protegidas se sustituyen también en el directorio y en las reservaciones. Los estilos específicos están en [community.css](../src/app/%28marketplace%29/community.css).

La [portada de baile](../public/media/baile.webp) de la versión 1.4 se generó con ImageGen y se exportó a WebP de 1440 × 810 px. El [diagnóstico de la versión](VERSION_1_4.md) incluye el inventario revisado y el encargo original.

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
