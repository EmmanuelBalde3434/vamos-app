# Fotografía · Archivo de la fase 1.1

## Inventario de fotografía

Se integraron catorce imágenes sintéticas nuevas, renderizadas con ImageGen integrado y optimizadas a WebP. Se guardan en [public/media/fase-1-1](../public/media/fase-1-1/). Los recursos de la fase anterior se conservan en `public/media`.

| Uso | Archivos de la fase 1.1 | Cambio |
| --- | --- | --- |
| Portada y Open Graph | `portada.webp`, `src/app/opengraph-image.jpg` | Sustituyen la escena de `mesa.webp` y la portada social previa con una conversación de dos adultos. |
| Categorías | `plan-citas.webp`, `plan-videollamadas.webp`, `plan-eventos.webp`, `plan-experiencias.webp` | Cuatro escenas nuevas de actividad. Citas se reutiliza en la pantalla de acceso. |
| Perfiles públicos | `valeria.webp`, `nina.webp`, `renata.webp`, `sofia.webp`, `fer.webp`, `lucia.webp`, `camila.webp`, `alex.webp` | Ocho retratos nuevos con expresiones, ropa y escenarios distintos. Cada persona es ficticia y adulta. |
| Captación | `acompanantes.webp` | Reemplaza la escena anterior por una mujer consultando su agenda en un taller. |
| Estudio de Camila | `public/media/taller.webp` | Bodegón de la fase anterior conservado como segunda imagen de la galería. |
| Fotos protegidas y privadas | Sustitutos de interfaz | Los perfiles restringidos mantienen el candado y el nombre del estado. Sus fotos quedarán sujetas al futuro flujo de autorización. |

Los recortes en pantalla quedan sujetos a la revisión visual del usuario. La incorporación futura de fotos de acompañantes reales requiere autorización y controles de acceso.

## Prompts utilizados

<details>
<summary>Consultar los encargos originales de ImageGen</summary>

**Portada**

```text
Photorealistic analog documentary lifestyle photograph for a Mexican activity marketplace, landscape 3:2. Two adult friends, a 37-year-old Mexican woman with short, wavy dark hair, small gold earrings, wearing a dark olive sleeveless sweater over an off-white shirt, and a 42-year-old Mexican man in a washed charcoal overshirt, talking over breakfast at an ordinary street cafe in Mexico City, photographed candidly from a nearby table at eye level. Woman gestures naturally with one hand, listens with a relaxed expression; man seen three-quarter or partly from behind. Include worn pale wooden table, ceramic mugs, urban greenery and simple red-painted window frames, natural diffuse morning light. Slight fine film grain, natural skin with pores and moles, imperfect unposed moment, modest everyday clothing. Neither looking at camera. Composition and people seated in middle horizontal 75% of photo, context visible. Neutral warm palette, authentic Mexico, no text, signage, logos, advertising, watermark, synthetic plastic skin or exaggerated cinema lighting.
```

**Escenas de categoría**

```text
Generate a precise EDGE TO EDGE 2 by 2 photography sheet for a Mexican experience marketplace. Each of the four individual equal-size film photographs is continuous to crop boundaries, no dividers, no frames, no text anywhere. Overall landscape 3:2 so each tile is itself landscape 3:2. TOP LEFT Citas: two mismatched coffee mugs and two adult hands, one hand holding a ceramic cup, on a cafe table by an open window, muted warm clay accents. TOP RIGHT Videollamadas: adult woman's profile and shoulder in the left third as she talks to another adult on a laptop from a quiet Mexico City apartment, soft indirect daylight, no legible UI text. BOTTOM LEFT Eventos: actual-looking casual evening gathering of four Mexican adults around an outdoor dining table in a courtyard, cross candid framing, no staged smiles or fancy attire, daylight fading. BOTTOM RIGHT Experiencias: one adult looking at a framed geometric piece in a small Mexico City art museum, natural top light, scene from rear three-quarter. Contemporary editorial reportage, matte realistic color, tactile texture, no logos, no brands, no captions. Subjects centered vertically in each tile for a shallow landscape crop.
```

**Retratos de Valeria, Nina, Renata y Sofía**

```text
Create one 2 by 2 contact sheet, four equal-sized images edge to edge, no borders, watermarks or words. Overall 2:3 portrait or 3:4 portrait. Four separate candid editorial portraits for an adult activity marketplace in Mexico. Four different made-up adults with individual features, NOT actors or professional models, comfortably framed bust to waist, heads about 32% from the top of each tile and enough lateral breathing room. Top left: Valeria, 28, wavy black hair with some flyaways, olive-beige skin, wearing a dark brick work shirt, looks sideways smiling faintly near street café window. Top right: Nina, 29, light-brown caramel skin, short dense curls, clear spectacles, faded denim in a Guadalajara print shop. Bottom left: Renata, 30, straight dark hair tucked behind one ear, distinct nose, cotton navy t-shirt in a simple Puebla bookshop, looking toward interviewer. Bottom right: Sofía, 27, brown skin, short curls natural texture, teal shirt in a shaded urban architectural courtyard, relaxed. Natural unretouched faces with pores, freckles and fine lines as appropriate, different directions and small expressions, real skin, candid everyday wardrobe. Soft available light, limited poses, editorial street reportage camera, no beauty retouch and no dramatic light.
```

**Retratos de Fer, Lucía, Camila y Alex**

```text
Create one 2 by 2 contact sheet with EXACTLY four equal images edge to edge, no borders, watermarks, writing or overlays. Overall portrait 2:3 or 3:4. Four distinct independent candid adult portraits, each fictional, for an ordinary urban Mexican activity marketplace. Keep all four heads near horizontally centered in their own tile with negative space around each head, ordinary expressions and natural skin detail. Top left Fer, 31, short dark hair with silver pin and round cheeks, denim jacket, seated on park bench with green shade, facing slightly to left. Top right Lucía, 34, medium-brown Maya Mexican woman, long black braid, mustard blouse, softly looking to right in an ordinary Mérida courtyard. Bottom left Camila, 29, dark chestnut wavy hair pulled back loosely, glasses resting on top of head, muted blue button-up, seated listening in an ordinary ceramics studio. Bottom right Alex, 32, brown-skinned Mexican man with slight stubble and crooked friendly smile, short black hair, wearing open charcoal overshirt over neutral t-shirt in an independent music shop. Each image framed waist to head with no duplicated people; available window or outdoor light, 35mm documentary-style grain, pores, moles and flyaways. No extreme lighting, glossy complexion, dramatic grading or commercial poses.
```

**Acompañantes**

```text
Photorealistic documentary editorial photograph for a contemporary Mexican activity marketplace, horizontal 4:3. A fictional Mexican woman about 38 years old with curly shoulder-length hair and ordinary textured skin, wearing a charcoal and ecru striped cotton top, is consulting a datebook while sitting at a light, well-worn studio worktable in a local printmaking studio in Guadalajara, with brushes, a small ceramic mug, tabletop printing materials and muted walls. The scene is side-lit by a tall window on an overcast afternoon. Seated half body, natural non-model posture, looking at notebook, no legible text anywhere. Understated composition, subtle 35mm texture, realistic everyday Mexico, gentle highlights, no watermark or logos.
```

</details>
