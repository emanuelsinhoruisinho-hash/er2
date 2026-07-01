# Cosmos Explorer — Ideas de Diseño

## Enfoques Considerados

### Opción 1 — "Observatorio Oscuro" (Probabilidad: 0.07)
Diseño profundamente oscuro inspirado en los observatorios nocturnos. Tipografía serif elegante, paleta de azul medianoche y dorado estelar, con partículas animadas de estrellas.

### Opción 2 — "Ciencia Viva" (Probabilidad: 0.04)
Estilo editorial científico moderno, fondo blanco roto, tipografía sans-serif técnica, infografías detalladas y datos reales de la NASA.

### Opción 3 — "Nebulosa Profunda" ✅ ELEGIDA (Probabilidad: 0.09)
Estética inmersiva de exploración espacial profunda. Fondos de nebulosas vibrantes, tipografía display futurista, efectos de brillo y partículas, sensación de estar flotando en el cosmos.

---

## Diseño Elegido: "Nebulosa Profunda"

### Design Movement
Space Age Futurism meets Scientific Editorial — inspirado en las visualizaciones del Telescopio James Webb y los pósters de la NASA Visions of the Future.

### Core Principles
1. **Inmersión total**: El usuario debe sentir que está explorando el universo, no leyendo un artículo.
2. **Contraste dramático**: Fondos ultra-oscuros con elementos luminosos que brillan como estrellas.
3. **Datos con belleza**: La información científica se presenta con elegancia visual, no como texto plano.
4. **Movimiento sutil**: Animaciones lentas que evocan la vastedad y lentitud del cosmos.

### Color Philosophy
- **Fondo primario**: `oklch(0.06 0.015 265)` — negro espacial profundo con tinte azul
- **Acento principal (Nebula Cyan)**: `oklch(0.75 0.18 195)` — cian brillante de nebulosa
- **Acento secundario (Stellar Gold)**: `oklch(0.82 0.16 75)` — dorado estelar cálido
- **Acento terciario (Cosmic Violet)**: `oklch(0.55 0.22 295)` — violeta cósmico profundo
- **Texto principal**: `oklch(0.92 0.01 265)` — blanco azulado suave
- **Texto secundario**: `oklch(0.65 0.04 265)` — gris estelar

### Layout Paradigm
Diseño asimétrico de desplazamiento vertical con secciones de ancho completo. Cada sección tiene su propia "atmósfera" visual. El hero ocupa el 100vh con parallax. Las tarjetas de planetas usan un grid diagonal con efecto hover de profundidad.

### Signature Elements
1. **Efecto "starfield"**: Fondo animado con partículas de estrellas que se mueven lentamente
2. **Bordes de neón cósmico**: Líneas finas brillantes en cian/violeta que enmarcan las secciones
3. **Gradientes de nebulosa**: Fondos de sección con gradientes radiales que imitan nebulosas reales

### Interaction Philosophy
Cada interacción evoca el descubrimiento astronómico: hover revela información como "enfocando un telescopio", el scroll activa transiciones como "viajando por el espacio".

### Animation
- Partículas de estrellas flotando lentamente (velocidad: 0.5-2px/s)
- Fade-in escalonado de elementos al hacer scroll (stagger: 80ms)
- Hover en tarjetas: scale(1.03) + glow de borde en 200ms ease-out
- Títulos: entrada con `translateY(20px) opacity(0)` → `translateY(0) opacity(1)` en 600ms

### Typography System
- **Display**: `Space Grotesk` (700) — para títulos principales, futurista pero legible
- **Body**: `Inter` (400/500) — para texto de contenido, máxima legibilidad
- **Accent**: `Space Mono` (400) — para datos, coordenadas y cifras científicas
- Escala: 12/14/16/20/28/40/56/72px

### Brand Essence
**Cosmos Explorer** — Para los curiosos del universo que quieren entender el cosmos sin perder el asombro. *Diferente porque combina rigor científico con experiencia visual inmersiva.*
Personalidad: **Majestuoso · Curioso · Preciso**

### Brand Voice
Tono: científico pero accesible, evocador, nunca condescendiente.
- Headline ejemplo: *"A 13.800 millones de años de distancia, el universo te espera."*
- CTA ejemplo: *"Explora el cosmos →"*
Prohibido: "Bienvenido a nuestra página", "Haz clic aquí", frases genéricas.

### Wordmark & Logo
Símbolo: un anillo orbital estilizado con un punto central brillante (evoca un sistema planetario visto de frente). Sin texto en el logo.

### Signature Brand Color
**Nebula Cyan** — `oklch(0.75 0.18 195)` — el cian eléctrico que aparece en las nebulosas reales del Hubble.

---

## Style Decisions
- Usar `Space Grotesk` + `Space Mono` de Google Fonts para coherencia espacial
- El fondo base es siempre oscuro; nunca secciones blancas puras
- Los anuncios de AdSense se integran en contenedores con bordes sutiles para no romper la estética
- Las imágenes de nebulosas y planetas siempre tienen overlay de gradiente para texto legible
