# Bigso Design System — Nivel Corporativo

## Autoridad y Alcance

**Versión 2.3 · 29 de noviembre de 2026**

**Aclaración del 6 de diciembre de 2026:** se conservan la escala primitiva numérica y la semántica; esta última referencia los primitivos equivalentes sin cambiar sus valores.

Este documento es la fuente de verdad visual para las propiedades directas de Bigso:

| Propiedad | URL | Tipo |
|-----------|-----|------|
| Web corporativa | `bigso.cloud` | Dominio oficial · marketing + institucional |
| Dominio de reserva | `bigso.org` | Dominio base reservado; no usar como host de servicios |
| SSO / Auth | `sso.bigso.cloud` | Autenticación centralizada |
| Admin interno | `admin.bigso.cloud` | Panel de gestión interno |
| Documentación | `docs.bigso.cloud` | Docs técnicas y APIs |

**Este sistema NO gobierna los productos del ecosistema** (ORDAMY, etc.). Cada producto tiene su propio DS que hereda la escala de espaciado, la font family y los principios — pero define su propia paleta y componentes específicos. Ver: *Apps by Bigso · Design System*.

### Relación con productos hijos

```
bigso-corporate-ds (este documento)
│
│  HERENCIA OBLIGATORIA para productos:
│  ├── Font family: Inter
│  ├── Escala de espaciado: base 4px
│  ├── Principios de accesibilidad (WCAG AA)
│  ├── Breakpoints y touch targets
│  └── Reduced motion support
│
│  PUEDE SOBREESCRIBIR cada producto:
│  ├── Paleta de colores
│  ├── Border radius preferences
│  ├── Shadow levels
│  └── Component-specific tokens
```

---

## 1. Identidad de Marca

### Logo

| Variante | Uso | Fondo |
|----------|-----|-------|
| Wordmark completo | Hero, navbar, materiales impresos | Claro |
| **Wordmark compact** | Navbar compacta, header móvil y espacios horizontales reducidos donde se necesita conservar el nombre BIGSO | Claro |
| Wordmark invertido | Sobre fondos oscuros y footer | Oscuro |
| Marca compacta SO | Favicon, avatar, app icon y espacios reducidos donde no cabe el nombre | Cualquiera |
| Monochrome | Watermarks y co-branding discreto | Cualquiera |

### Wordmark compact

Usa el asset `bigso-wordmark-compact.svg` cuando el wordmark completo no quepa horizontalmente, pero la identidad debe seguir nombrando BIGSO. No lo confundas con la marca compacta SO: esta última es únicamente el símbolo y se reserva para espacios donde el nombre no es necesario o no cabe.

### Área de respeto

Mantener un margen mínimo equivalente a la altura de la marca compacta alrededor de cualquier variante del logo. Ningún elemento externo invade esta zona.

### Voz y tono corporativo

| Contexto | Tono | Ejemplo |
|----------|------|---------|
| Marketing (web) | Seguro, conciso, aspiracional. Sin tecnicismos. | "Soluciones digitales que escalan con tu negocio" |
| Legal (términos) | Preciso, formal, sin ambigüedad. | "Bigso S.A.S. ... conforme a la legislación vigente" |
| Documentación técnica | Claro, directo, con ejemplos. | "Endpoint: POST /api/v1/tenants — Crea un nuevo tenant" |
| Error messages | Humano, sin culpar, con acción clara. | "No pudimos conectar. Revisa tu red e intenta de nuevo." |

---

## 2. Sistema de Colores

### 2.1 Paleta Principal (Light Mode)

| Rol | HSL | Tailwind | Uso |
|-----|-----|----------|-----|
| **Primary** | `hsl(243.4 75.4% 58.6%)` | `indigo-600` | CTAs, enlaces, nav activa, focus rings |
| **Brand / Brand Logo** | `hsl(243.4 75.4% 58.6%)` | `indigo-600` | Tono oficial unificado del wordmark, isotipo, CTA, enlaces y estados activos; aplicar según rol semántico. |
| **Brand Logo Muted** | `hsl(0 0% 70.2%)` | — | Detalle gris del wordmark BIGSO Labs (`#B3B3B3`). |
| **Brand Logo Inverse** | `hsl(0 0% 100%)` | `white` | Variante monocroma del logo sobre fondos oscuros. |
| **Brand Action** | `hsl(243.4 75.4% 58.6%)` | `indigo-600` | Token canónico de acción; alias semántico del color oficial de marca. |
| **Brand Hover** | `hsl(244.5 57.9% 50.6%)` | `indigo-700` | Hover de botones y enlaces primarios. |
| **Brand Surface** | `hsl(225.9 100% 96.7%)` | `indigo-50` | Resaltados suaves y superficies interactivas. |
| **Primary Hover** | `hsl(244.5 57.9% 50.6%)` | `indigo-700` | Hover de elementos primarios |
| **Primary Focus** | `hsl(243.4 75.4% 58.6% / 45%)` | — | Anillo visible de foco |
| **Primary Border** | `hsl(243.4 75.4% 58.6% / 36%)` | — | Borde de controles de acción |
| **Primary Light** | `hsl(225.9 100% 96.7%)` | `indigo-50` | Fondos sutiles, badges, highlights |
| **Secondary** | `hsl(215.4 16.3% 46.9%)` | `slate-500` | Texto secundario, iconos inactivos |
| **Success** | `hsl(160.1 84.1% 39.4%)` | `emerald-500` | Confirmaciones, estados positivos |
| **Warning** | `hsl(37.7 92.1% 50.2%)` | `amber-500` | Alertas, atención requerida |
| **Error** | `hsl(349.7 89.2% 60.2%)` | `rose-500` | Errores, acciones destructivas |
| Badge default bg/text | `hsl(210 40% 96.1%)` / `hsl(215.3 25% 26.7%)` | `slate-100/700` | Badge neutral |
| Badge brand bg/text | `hsl(225.9 100% 96.7%)` / `hsl(244.5 57.9% 50.6%)` | `indigo-50/700` | Badge de marca |
| Feedback success bg/text | `hsl(151.8 81% 95.9%)` / `hsl(162.9 93.5% 24.3%)` | `emerald-50/700` | Badge/feedback positivo |
| Feedback warning bg/text | `hsl(48 100% 96.1%)` / `hsl(26 90.5% 37.1%)` | `amber-50/700` | Badge/feedback de aviso |
| Feedback error bg/text | `hsl(355.7 100% 97.3%)` / `hsl(345.3 82.7% 40.8%)` | `rose-50/700` | Badge/feedback de error |
| **Bg Primary** | `hsl(0 0% 100%)` | `white` | Fondo de página |
| **Bg Secondary** | `hsl(210 40% 98%)` | `slate-50` | Secciones alternas, cards sobre fondo |
| **Text Primary** | `hsl(222.2 47.4% 11.2%)` | `slate-900` | Títulos, cuerpo principal |
| **Text Secondary** | `hsl(215.3 19.3% 34.5%)` | `slate-600` | Subtítulos, descripciones |
| **Text Tertiary** | `hsl(215 20.2% 42%)` | `slate-600` | Texto secundario legible, placeholders, hints; los controles deshabilitados pueden usarlo sin que ello defina un patrón de texto ilegible. |
| **Border** | `hsl(214.3 31.8% 91.4%)` | `slate-200` | Bordes de inputs, separadores, cards |
| **Border Hover** | `hsl(212.7 26.8% 83.9%)` | `slate-300` | Hover en elementos con borde |

### 2.2 Paleta Dark Mode

| Rol | HSL | Tailwind |
|-----|-----|----------|
| Primary | `hsl(234.5 89.5% 73.9%)` | `indigo-400` |
| Primary Hover | `hsl(229.7 93.5% 81.8%)` | `indigo-300` |
| Bg Primary | `hsl(228.6 84% 4.9%)` | `slate-950` |
| Bg Secondary | `hsl(222.2 47.4% 11.2%)` | `slate-900` |
| Bg Tertiary | `hsl(217.2 32.6% 17.5%)` | `slate-800` |
| Text Primary | `hsl(210 40% 98%)` | `slate-50` |
| Text Secondary | `hsl(215 20.2% 65.1%)` | `slate-400` |
| Border | `hsl(215.3 25% 26.7%)` | `slate-700` |

### 2.3 Estrategia de Dark Mode

- **Precedencia**: preferencia manual explícita > preferencia del sistema > light como valor de fallback.
- **Persistencia**: guarda `light` o `dark` en `localStorage` bajo la clave `bigso-theme`; si no existe valor, sigue `prefers-color-scheme`.
- **Clase**: sincroniza `class="dark"` o `class="light"` en `<html>`; nunca dejes ambas. Configura Tailwind en modo `class`.
- **Transición**: el cambio de tema es instantáneo para evitar flash. No animes el cambio global de superficies y texto.
- **CSS**: `.dark` tiene prioridad sobre media query; `.light` fuerza el tema claro; sin clase explícita se usa la preferencia del sistema.

### Color oficial de identidad y acción

El tono aprobado para BIGSO es `hsl(243.4 75.4% 58.6%)` (`#4F46E5`). La antigua variante de prueba queda promovida a color oficial y se aplica al wordmark, la marca SO, botones, enlaces y estados activos. Los tokens `brand`, `brand-logo` y `brand-marketing-action` son alias del mismo tono; se mantienen separados por rol semántico, no por diferencia cromática. Los SVG maestros y las copias de implementación deben compartir ese tono. El gris muted del wordmark (`hsl(0 0% 70.2%)`) se conserva.

### 2.4 Reglas de uso del color

```
Brand / Primary (hsl(243.4 75.4% 58.6%)) → SOLO para: identidad, CTAs, enlaces, active states, focus rings
                       → NUNCA para: fondos grandes, texto de cuerpo, bordes decorativos

Success (hsl(160.1 84.1% 39.4%))      → SOLO para: estados completados, confirmaciones
                       → NUNCA para: CTAs genéricos, decoración

Error (hsl(349.7 89.2% 60.2%))        → SOLO para: errores, acciones destructivas
                       → NUNCA para: elementos que no son errores

Warning (hsl(37.7 92.1% 50.2%))      → SOLO para: alertas, info que requiere atención
                       → NUNCA para: decoración, estados normales
```

---

## 3. Tipografía

### Font Family

```css
--font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Escala tipográfica

| Token | Size | Weight | Line Height | Letter Spacing | Tailwind | Uso |
|-------|------|--------|-------------|----------------|----------|-----|
| `display` | 48px | 700 | 1.1 | -0.02em | `text-5xl font-bold tracking-tight` | Hero único por página |
| `h1` | 36px | 700 | 1.2 | -0.02em | `text-4xl font-bold tracking-tight` | Título de página |
| `h2` | 30px | 600 | 1.25 | -0.01em | `text-3xl font-semibold` | Título de sección |
| `h3` | 24px | 600 | 1.3 | -0.01em | `text-2xl font-semibold` | Subtítulo de sección |
| `h4` | 20px | 600 | 1.4 | 0 | `text-xl font-semibold` | Título de card |
| `body-lg` | 18px | 400 | 1.6 | 0 | `text-lg` | Descripciones destacadas |
| `body` | 16px | 400 | 1.6 | 0 | `text-base` | Texto principal |
| `body-sm` | 14px | 400 | 1.5 | 0 | `text-sm` | Texto secundario, metadata |
| `caption` | 12px | 500 | 1.4 | 0.02em | `text-xs font-medium tracking-wider` | Labels, timestamps |
| `button` | 14px | 500 | 1 | 0.02em | `text-sm font-medium` | Texto de botones |

### Reglas tipográficas

- Un solo `display` por página (el hero).
- No saltar niveles de heading (h2 → h4 sin h3).
- `caption` solo para metadata y labels auxiliares, nunca para contenido principal.
- En mobile: `display` baja a 36px, `h1` a 30px. El resto se mantiene.

---

## 4. Espaciado

### Escala (base 4px)

| Token | rem | px | Uso típico |
|-------|-----|-----|-----------|
| `space-1` | 0.25 | 4 | Gap ícono-texto |
| `space-2` | 0.5 | 8 | Padding chips, gap inline |
| `space-3` | 0.75 | 12 | Padding inputs pequeños |
| `space-4` | 1 | 16 | Padding estándar botones/inputs |
| `space-5` | 1.25 | 20 | Gap entre elementos relacionados |
| `space-6` | 1.5 | 24 | Padding de cards, gap cards |
| `space-8` | 2 | 32 | Separación entre grupos |
| `space-10` | 2.5 | 40 | Separación entre secciones internas |
| `space-12` | 3 | 48 | Padding secciones hero |
| `space-16` | 4 | 64 | Separación entre secciones de página |
| `space-20` | 5 | 80 | Padding vertical secciones grandes |
| `space-24` | 6 | 96 | Separación máxima entre secciones |

La escala semántica nombra intenciones frecuentes y referencia estos primitivos. No reemplaza la escala numérica; ambas deben conservar los mismos valores derivados del contrato YAML.
La equivalencia de la columna `px` usa una raíz de `16px`; al usar `rem`, ambas escalas crecen juntas si la aplicación ajusta el tamaño raíz.

| Token semántico | Primitivo | px | Uso |
|-----------------|-----------|----|-----|
| `space-xxs` | `space-1` | 4 | Separación mínima |
| `space-xs` | `space-2` | 8 | Separación compacta |
| `space-sm` | `space-3` | 12 | Separación pequeña |
| `space-md` | `space-4` | 16 | Separación estándar |
| `space-lg` | `space-6` | 24 | Separación amplia |
| `space-xl` | `space-8` | 32 | Separación de grupos |
| `space-xxl` | `space-12` | 48 | Separación de secciones |
| `space-section` | `space-16` | 64 | Separación entre secciones de página |

### Contenedores

```html
<!-- Contenedor principal (max 1280px) -->
<div class="max-w-7xl mx-auto px-6 lg:px-8">

<!-- Contenedor estrecho para texto (max 768px) -->
<div class="max-w-3xl mx-auto px-6">
```

---

## 5. Sombras y Elevación

| Token | Valor | Tailwind | Uso |
|-------|-------|----------|-----|
| `shadow-xs` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | `shadow-xs` | Elementos casi planos |
| `shadow-sm` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` | `shadow-sm` | Cards default |
| `shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` | `shadow-md` | Cards hover, dropdowns |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | `shadow-lg` | Modales, tooltips |
| `shadow-xl` | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` | `shadow-xl` | Notifications flotantes |

### Reglas de elevación

- Cards: `shadow-sm` → hover: `shadow-md` (transición 200ms)
- No usar sombra + borde grueso juntos (redundante)
- En dark mode: usar `shadow-black/20` y reducir intensidad
- Modales: siempre `shadow-lg` + overlay `bg-black/50`

---

## 6. Superficies Glass

Glass es un lenguaje visual corporativo global para navegación flotante, paneles superpuestos, cards destacadas y chips. Úsalo de forma selectiva; el texto conserva contraste y los controles interactivos siguen usando superficies opacas cuando la legibilidad lo requiere.

| Token | Light | Dark | Uso |
|------|-------|------|-----|
| `glass-nav` | `hsl(0 0% 100% / 72%)` | `hsl(228.6 84% 4.9% / 78%)` | Navbar flotante; blur 24px, saturate 155% |
| `glass-card` | `hsl(0 0% 100% / 70%)` | `hsl(222.2 47.4% 11.2% / 78%)` | Panel/card; blur 16px, saturate 150% |
| `glass-solid` | `hsl(0 0% 100% / 82%)` | `hsl(217.2 32.6% 17.5% / 92%)` | Contenido glass que requiere más opacidad |
| `glass-chip` | `hsl(0 0% 100% / 85%)` | `hsl(217.2 32.6% 17.5% / 88%)` | Chips flotantes |
| `glass-border` | `hsl(0 0% 100% / 86%)` | `hsl(215.3 25% 26.7% / 80%)` | Borde de superficies glass |
| `glass-highlight` | `hsl(0 0% 100% / 95%)` | `hsl(0 0% 100% / 8%)` | Línea interior superior |
| `glass-shadow` | `0 16px 44px hsl(244 35% 25% / 12%)` | `0 16px 44px hsl(0 0% 0% / 30%)` | Elevación de paneles |
| `glass-blur` | `16px` | `16px` | Cards y chips |
| `glass-blur-nav` | `24px` | `24px` | Navegación |
| `glass-radius-nav` | `9999px` | `9999px` | Navbar tipo pill |
| `glass-radius-card` | `16px` | `16px` | Cards |
| `glass-radius-panel` | `22px` | `22px` | Paneles grandes |

Glass requiere fallback opaco cuando `backdrop-filter` no está disponible. Respeta `prefers-reduced-motion`; las transiciones de interacción siguen la escala global de 150–300 ms.

## 7. Bordes y Radios

### Border Radius

| Token | Valor | Tailwind | Uso |
|-------|-------|----------|-----|
| `radius-sm` | 4px | `rounded-sm` | Chips, badges |
| `radius-md` | 6px | `rounded-md` | Inputs, botones, dropdowns |
| `radius-lg` | 8px | `rounded-lg` | Cards |
| `radius-xl` | 12px | `rounded-xl` | Cards de features, contenedores destacados |
| `radius-2xl` | 16px | `rounded-2xl` | Hero sections, imágenes grandes |
| `radius-full` | 9999px | `rounded-full` | Avatares, toggles, pills |

### Bordes

```css
/* Estándar */
border: 1px solid var(--color-border);      /* slate-200 */

/* Hover */
border-color: var(--color-border-hover);     /* slate-300 */

/* Focus */
border-color: var(--color-primary);          /* indigo-500 */
box-shadow: 0 0 0 2px var(--color-primary-light); /* ring */

/* Dark mode */
border-color: var(--color-border-dark);      /* slate-700 */
```

---

## 8. Componentes

### 7.1 Botones

#### Variantes

| Variante | Background | Text | Border | Uso |
|----------|-----------|------|--------|-----|
| **Primary** | `indigo-600` | `white` | ninguno | CTA principal. Uno por sección. |
| **Secondary** | `white` | `slate-700` | `slate-200` | Acciones secundarias |
| **Ghost** | `transparent` | `indigo-600` | ninguno | Acciones terciarias, inline |
| **Destructive** | `rose-500` | `white` | ninguno | Eliminar, cancelar irreversible |

#### Tamaños

| Tamaño | Padding | Font | Height mín. | Uso |
|--------|---------|------|-------------|-----|
| `sm` | `px-3 py-1.5` | 12px | 32px | Inline, tablas, badges |
| `md` | `px-4 py-2.5` | 14px | 40px | Default general |
| `lg` | `px-6 py-3` | 16px | 48px | CTAs hero, landing |

#### Estados

```html
<!-- Primary button con todos los estados -->
<button class="
  inline-flex items-center justify-center gap-2
  px-4 py-2.5
  bg-indigo-600 text-white text-sm font-medium
  rounded-md shadow-sm
  hover:bg-indigo-700
  active:bg-indigo-800
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
  disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
  transition-colors duration-150
">
  Texto del botón
</button>
```

#### Estado de carga

```html
<button class="... opacity-80 pointer-events-none" aria-busy="true">
  <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24"><!-- spinner --></svg>
  Guardando...
</button>
```

### 7.2 Inputs

```html
<div class="w-full">
  <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
    Correo electrónico
  </label>
  <input
    id="email"
    type="email"
    class="
      w-full min-h-11 px-3.5 py-2.5
      bg-white dark:bg-slate-900
      text-slate-900 dark:text-slate-50
      text-sm rounded-md
      border border-slate-200 dark:border-slate-700
      placeholder:text-slate-400
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500
      disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
      transition-colors duration-150
    "
    placeholder="tu@empresa.com"
  >
  <p class="mt-1.5 text-xs text-slate-500">Texto de ayuda opcional</p>
</div>
```

#### Estado de error

```html
<input class="... border-rose-500 focus-visible:ring-rose-500/20" aria-invalid="true" aria-describedby="email-error">
<p id="email-error" class="mt-1.5 text-xs text-rose-500" role="alert">
  Ingresa un correo válido
</p>
```

**Specs:**
- Height: 40px
- Padding: 14px × 10px
- Radius: 6px
- Focus ring: 2px con 20% opacity del color
- Label siempre visible (no sustituir con placeholder)

### 7.3 Cards

```html
<div class="
  p-6
  bg-white dark:bg-slate-800/50
  rounded-lg
  border border-slate-200 dark:border-slate-700
  shadow-sm
  hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600
  transition-all duration-200
">
  <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-50">Título</h3>
  <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Descripción</p>
</div>
```

### 7.4 Badges

```html
<span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
  Badge
</span>
```

| Variante | Bg (light) | Text (light) | Bg (dark) | Text (dark) |
|----------|-----------|-------------|----------|------------|
| Default | `slate-100` | `slate-700` | `slate-700` | `slate-300` |
| Primary | `indigo-50` | `indigo-700` | `indigo-500/10` | `indigo-400` |
| Success | `emerald-50` | `emerald-700` | `emerald-500/10` | `emerald-400` |
| Warning | `amber-50` | `amber-700` | `amber-500/10` | `amber-400` |
| Error | `rose-50` | `rose-700` | `rose-500/10` | `rose-400` |

### 7.5 Header/Navbar

```html
<header class="sticky top-0 z-50 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
  <nav class="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
    <!-- Logo -->
    <a href="/" class="flex items-center gap-2">
      <span class="text-xl font-bold text-slate-900 dark:text-white">Bigso</span>
    </a>
    <!-- Nav links (hidden mobile) -->
    <div class="hidden md:flex items-center gap-8">
      <a class="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors">Link</a>
    </div>
    <!-- CTAs -->
    <div class="flex items-center gap-3">
      <a class="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Login</a>
      <a class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors">Registrarse</a>
    </div>
  </nav>
</header>
```

- Altura: 64px (h-16)
- Backdrop blur para transparencia sutil en scroll
- Sticky top-0 z-50

### 7.6 Footer

```html
<footer class="w-full bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <span class="text-lg font-bold text-slate-900 dark:text-white">Bigso</span>
        <p class="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Ecosistema de soluciones digitales para empresas.
        </p>
      </div>
      <!-- Columnas de links -->
    </div>
    <div class="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
      <p class="text-sm text-slate-500">© 2026 Bigso S.A.S. Todos los derechos reservados.</p>
    </div>
  </div>
</footer>
```

---

### 8.1 Controles y navegación adicionales · v2.3

| Patrón | Especificación visual | Comportamiento y accesibilidad |
|---|---|---|
| Checkbox | 18×18 px; radio sm; borde border-hover; selección brand; área interactiva mínima 44×44 px. | Sin marcar, marcado, indeterminado, foco, deshabilitado y error. Space alterna; label visible y ayuda/error con aria-describedby. |
| Radio | 18 px; borde border-hover; punto brand; área interactiva mínima 44×44 px. | Agrupar con fieldset y legend; flechas recorren opciones y Space selecciona. |
| Switch | Track 36×20 px; thumb 16 px; border-hover apagado y brand encendido. | Para ajustes binarios inmediatos. Space alterna; usar checkbox nativo estilizado o role=switch con aria-checked; label visible. |
| Select nativo | Extiende input; ancho 100 %, alto mínimo 44 px, tokens de superficie, texto y borde. | Preferir select nativo para opciones finitas; combobox queda para búsqueda/filtro. |
| Acordeón | Trigger de altura mínima 44 px con foco visible; panel en superficie normal. | Modo base permite varios paneles abiertos. Botón en heading con aria-expanded y aria-controls; Enter/Space alternan. Sin transición de altura con movimiento reducido. |
| Paginación | Elementos de 44×44 px; página actual en brand, texto blanco; controles anterior/siguiente. | nav con nombre accesible; página actual con aria-current=page; deshabilitar límites. En móvil conserva página actual, total y navegación anterior/siguiente. |
| Fecha nativa | Extiende input; alto mínimo 44 px. Preferir input type=date. | Respetar el idioma del documento; conservar valor date-only como YYYY-MM-DD. Explicar límites min/max. Un calendario emergente personalizado requiere especificación propia. |

Todos los patrones consumen tokens existentes y tienen estados dark mode por rol. En checkbox, radio, switch, select y fecha, los mensajes de ayuda y error deben conservar su asociación accesible. El calendario personalizado queda fuera del patrón base hasta que una aplicación lo requiera.

---

## 9. Iconografía

### Librería oficial de iconos

Lucide SVG. En Angular se usa Ng Icons con `@ng-icons/core` y `@ng-icons/lucide`, según los ejemplos de Spartan. Consulte el [catálogo de Lucide](https://lucide.dev/icons/).

### Reglas

| Regla | Detalle |
|-------|---------|
| **Solo SVG** | Emojis como iconos de UI están prohibidos |
| **Trazo Lucide** | Conservar el trazo de la receta (2 px por defecto) |
| **Selección** | Comunicar el estado mediante el componente y su semántica accesible |
| **Color = currentColor** | Siempre heredar del texto padre |

### Mapa semántico Lucide

| Significado | Exportación de Ng Icons | Nota de uso |
|---|---|---|
| Inicio | `lucideHouse` | Ir a la página principal |
| Secciones / módulos | `lucideLayoutGrid` | Índices y áreas de producto |
| Personas y roles | `lucideUsers` | Equipos y permisos |
| Configuración | `lucideSettings` | Preferencias y ajustes |
| Buscar | `lucideSearch` | Búsqueda |
| Crear | `lucidePlus` | Acción de creación |
| Editar | `lucideSquarePen` | Modificar elemento |
| Archivar | `lucideArchive` | Retirar conservando posibilidad de restaurar |
| Eliminar permanente | `lucideTrash2` | Destrucción irreversible; siempre destructivo |
| Confirmación / aviso / error | `lucideCircleCheck` / `lucideTriangleAlert` / `lucideCircleX` | Feedback con significado semántico |
| Subir archivo | `lucideUpload` | Carga de archivos |
| Cerrar / descartar | `lucideX` | Cerrar diálogo o quitar selección |
| Enlace externo | `lucideExternalLink` | Navegación que abre fuera de la experiencia |
| Ayuda | `lucideCircleHelp` | Contexto o asistencia |
| Más acciones | `lucideEllipsisVertical` | Menú de acciones secundarias |

Usa `lucideArchive` para una acción reversible y `lucideTrash2` solo para borrar. No intercambies sus significados por similitud visual.

### Tamaños por contexto

| Contexto | Tamaño | Clase |
|----------|--------|-------|
| Navbar / sidebar | 20px | `w-5 h-5` |
| Dentro de botones | 16px | `w-4 h-4` |
| Feature icons | 24px | `w-6 h-6` |
| Inline con texto | 16px | `w-4 h-4` |
| Decorativos grandes | 40-48px | `w-10 h-10` / `w-12 h-12` |

---

## 10. Animaciones y Transiciones

### Duraciones

| Token | Valor | Uso |
|-------|-------|-----|
| `duration-75` | 75ms | Micro-feedback (toggle) |
| `duration-150` | 150ms | Hover, color changes |
| `duration-200` | 200ms | Expand/collapse, state transitions |
| `duration-300` | 300ms | Modales, drawers |

### Easing

| Token | Valor | Uso |
|-------|-------|-----|
| `ease-out` | `cubic-bezier(0.0, 0, 0.2, 1)` | Entradas (elementos apareciendo) |
| `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Salidas (elementos desapareciendo) |
| `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Movimientos continuos |

### Reducción de movimiento

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Prohibiciones

- Animaciones > 500ms para interacciones normales
- Layout shifts durante animaciones
- Animaciones que bloquean interacción (sin skip)
- Parallax agresivo que causa motion sickness

### Focus visible por componente

| Elemento | Estado de foco |
|---|---|
| Enlaces | `:focus-visible` con outline 2 px `var(--color-brand)` y offset 2 px; añade subrayado si el color no basta |
| Botones | Anillo de marca 2 px y offset 2 px en las cuatro variantes |
| Inputs | Borde de marca y ring de 2 px al 20 %; en error usa token de error sin quitar el ring |
| Card interactiva | Outline alrededor de toda el área; no anides controles interactivos |
| Tabs | Foco visible en el tab enfocado; flechas mueven el foco en la lista |
| Dark mode | El ring usa el token de marca dark |

```html
<button class="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2">Guardar</button>
<input class="focus-visible:border-indigo-600 focus-visible:ring-2 focus-visible:ring-indigo-600/20" aria-describedby="email-help">
```

---

## 11. Layout y Responsive

### Breakpoints

| Token | Min Width | Tailwind | Uso |
|-------|-----------|----------|-----|
| Mobile | 0px | — | Mobile-first base |
| `sm` | 640px | `sm:` | Landscape phones |
| `md` | 768px | `md:` | Tablets |
| `lg` | 1024px | `lg:` | Desktop small |
| `xl` | 1280px | `xl:` | Desktop |
| `2xl` | 1536px | `2xl:` | Large screens |

### Grid patterns

| Patrón | Mobile | Tablet | Desktop | Gap |
|--------|--------|--------|---------|-----|
| Feature cards | 1 col | 2 cols | 3 cols | `gap-6` |
| Hero split | 1 col (stack) | 1 col | 2 cols | `gap-12` |
| Footer | 1 col | 2 cols | 4 cols | `gap-8` |
| Pricing | 1 col | 2 cols | 3 cols | `gap-8` |

### Touch targets

```
Mínimo absoluto:    44 × 44px para TODOS los elementos clickeables
Espaciado mínimo:   8px entre targets adyacentes
Botones nav mobile: 48px height mínimo
```

---

### Patrones para formularios complejos

#### Multi-step
- Indica el paso actual y total; marca el paso actual con `aria-current="step"`.
- Ofrece Atrás y Continuar; conserva valores al cambiar de paso.
- Valida el paso actual antes de avanzar, enfoca el primer campo inválido y enlaza su mensaje con `aria-describedby`.
- Envía solo tras validar el último paso y comunica carga, éxito o error.

#### Campos condicionales
- Revela campos dependientes cuando la respuesta de control lo requiere.
- Valida solo campos visibles y habilitados; excluye valores ocultos del envío.
- Conserva las asociaciones de etiquetas y ayudas al mostrar/ocultar campos.

#### Subida de archivos
- Etiqueta visible; comunica tipos y límites de tamaño antes de elegir. Los límites numéricos los define la feature/API.
- Muestra nombre y tamaño del archivo y una acción accesible para retirarlo.
- Errores de tipo, tamaño o carga se muestran junto al control; permite reintentar.

#### Combobox
- Usa `role="combobox"`, `aria-expanded`, `aria-controls` y `aria-activedescendant` cuando se abre la lista.
- Soporta escritura/filtrado, flechas, Enter para seleccionar, Escape para cerrar y Tab para continuar.
- Distingue opción activa de opción seleccionada. Anuncia resultados vacíos y deja el campo editable.

---

## 12. Estados del Sistema

### 11.1 Loading

| Tipo | Cuándo | Implementación |
|------|--------|----------------|
| **Skeleton** | Contenido de página cargando | Shapes con `animate-pulse bg-slate-200` |
| **Spinner** | Acciones puntuales (submit) | SVG spinner 16-20px con `animate-spin` |
| **Progress** | Procesos con % estimado | Barra horizontal con porcentaje |
| **Optimistic** | Acciones con alta probabilidad de éxito | UI actualiza inmediato, revierte si falla |

### 11.2 Empty states

```html
<div class="flex flex-col items-center justify-center py-12 text-center">
  <svg class="w-12 h-12 text-slate-300"><!-- Ilustración --></svg>
  <h3 class="mt-4 text-sm font-semibold text-slate-900">No hay elementos</h3>
  <p class="mt-1 text-sm text-slate-500">Comienza creando tu primer elemento.</p>
  <button class="mt-4 ...">Crear elemento</button>
</div>
```

Regla: Todo empty state tiene **descripción + acción**.

### 11.3 Error states

| Tipo | Posición | Ejemplo |
|------|----------|---------|
| Validación inline | Debajo del campo | "Ingresa un correo válido" |
| Toast/Notification | Top-right, z-50 | "Error al guardar. Intenta de nuevo." |
| Full page (500) | Centro de página | Ilustración + "Algo salió mal" + retry |
| Connection lost | Banner top, sticky | "Sin conexión. Reconectando..." |

---

## 13. Accesibilidad

### Contraste mínimo (WCAG 2.1 AA)

| Tipo | Ratio |
|------|-------|
| Texto normal (< 18px) | ≥ 4.5:1 |
| Texto grande (≥ 18px o ≥ 14px bold) | ≥ 3:1 |
| Componentes UI / gráficos | ≥ 3:1 |

### Focus management

```css
/* Focus visible — solo keyboard, no mouse */
:focus-visible {
  outline: 2px solid hsl(243.4 75.4% 58.6%);
  outline-offset: 2px;
}

.dark :focus-visible {
  outline-color: hsl(234.5 89.5% 73.9%);
}

/* NUNCA hacer esto: */
:focus { outline: none; } /* ← PROHIBIDO sin reemplazo visible */
```

### ARIA patterns obligatorios

| Componente | ARIA requerido |
|-----------|----------------|
| Botón sin texto | `aria-label="Descripción"` |
| Input | `id` + `<label for>` (o `aria-label`) |
| Input con error | `aria-invalid="true"` + `aria-describedby` |
| Modal | `role="dialog"` + `aria-modal="true"` + `aria-labelledby` |
| Loading button | `aria-busy="true"` |
| Imágenes | `alt="Descripción"` (vacío solo si decorativa) |

### Navegación por teclado

| Tecla | Acción |
|-------|--------|
| `Tab` | Mover entre elementos focusables |
| `Enter` / `Space` | Activar elemento |
| `Escape` | Cerrar modal/dropdown/overlay |
| `Arrow keys` | Navegar dentro de menús, tabs, selects |

---

## 14. CSS Custom Properties

```css
:root {
  /* Colors */
  --color-primary: hsl(243.4 75.4% 58.6%);
  --color-primary-hover: hsl(244.5 57.9% 50.6%);
  --color-primary-light: hsl(225.9 100% 96.7%);
  --color-secondary: hsl(215.4 16.3% 46.9%);
  --color-success: hsl(160.1 84.1% 39.4%);
  --color-warning: hsl(37.7 92.1% 50.2%);
  --color-error: hsl(349.7 89.2% 60.2%);
  --color-bg-primary: hsl(0 0% 100%);
  --color-bg-secondary: hsl(210 40% 98%);
  --color-text-primary: hsl(222.2 47.4% 11.2%);
  --color-text-secondary: hsl(215.3 19.3% 34.5%);
  --color-text-tertiary: hsl(215 20.2% 42%);
  --color-border: hsl(214.3 31.8% 91.4%);
  --color-border-hover: hsl(212.7 26.8% 83.9%);

  /* Glass surfaces */
  --glass-nav: hsl(0 0% 100% / 72%);
  --glass-card: hsl(0 0% 100% / 70%);
  --glass-solid: hsl(0 0% 100% / 82%);
  --glass-chip: hsl(0 0% 100% / 85%);
  --glass-border: hsl(0 0% 100% / 86%);
  --glass-highlight: hsl(0 0% 100% / 95%);
  --glass-shadow: 0 16px 44px hsl(244 35% 25% / 12%);
  --glass-blur: 16px;
  --glass-blur-nav: 24px;
  --glass-radius-nav: 9999px;
  --glass-radius-card: 16px;
  --glass-radius-panel: 22px;

  /* Typography */
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Spacing (base 4px) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-xxs: var(--space-1);
  --space-xs: var(--space-2);
  --space-sm: var(--space-3);
  --space-md: var(--space-4);
  --space-lg: var(--space-6);
  --space-xl: var(--space-8);
  --space-xxl: var(--space-12);
  --space-section: var(--space-16);

  /* Radii */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);

  /* Transitions */
  --duration-fast: 75ms;
  --duration-normal: 200ms;
  --duration-slow: 300ms;
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.0, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
}

/* Dark mode: manual override wins; otherwise follow system preference. */
:root.dark {
  color-scheme: dark;
  --color-primary: hsl(234.5 89.5% 73.9%);
  --color-primary-hover: hsl(229.7 93.5% 81.8%);
  --color-primary-light: hsl(239.5 83.3% 66.7% / 10%);
  --color-bg-primary: hsl(228.6 84% 4.9%);
  --color-bg-secondary: hsl(222.2 47.4% 11.2%);
  --color-text-primary: hsl(210 40% 98%);
  --color-text-secondary: hsl(215 20.2% 65.1%);
  --color-text-tertiary: hsl(215.4 16.3% 62%);
  --color-border: hsl(215.3 25% 26.7%);
  --color-border-hover: hsl(215.3 19.3% 34.5%);
  --glass-nav: hsl(228.6 84% 4.9% / 78%);
  --glass-card: hsl(222.2 47.4% 11.2% / 78%);
  --glass-solid: hsl(217.2 32.6% 17.5% / 92%);
  --glass-chip: hsl(217.2 32.6% 17.5% / 88%);
  --glass-border: hsl(215.3 25% 26.7% / 80%);
  --glass-highlight: hsl(0 0% 100% / 8%);
  --glass-shadow: 0 16px 44px hsl(0 0% 0% / 30%);
}
:root.light { color-scheme: light; }
@media (prefers-color-scheme: dark) {
  :root:not(.light):not(.dark) {
    color-scheme: dark;
    --color-primary: hsl(234.5 89.5% 73.9%);
    --color-primary-hover: hsl(229.7 93.5% 81.8%);
    --color-primary-light: hsl(239.5 83.3% 66.7% / 10%);
    --color-bg-primary: hsl(228.6 84% 4.9%);
    --color-bg-secondary: hsl(222.2 47.4% 11.2%);
    --color-text-primary: hsl(210 40% 98%);
    --color-text-secondary: hsl(215 20.2% 65.1%);
    --color-text-tertiary: hsl(215.4 16.3% 62%);
    --color-border: hsl(215.3 25% 26.7%);
    --color-border-hover: hsl(215.3 19.3% 34.5%);
    --glass-nav: hsl(228.6 84% 4.9% / 78%);
    --glass-card: hsl(222.2 47.4% 11.2% / 78%);
    --glass-solid: hsl(217.2 32.6% 17.5% / 92%);
    --glass-chip: hsl(217.2 32.6% 17.5% / 88%);
    --glass-border: hsl(215.3 25% 26.7% / 80%);
    --glass-highlight: hsl(0 0% 100% / 8%);
    --glass-shadow: 0 16px 44px hsl(0 0% 0% / 30%);
  }
}
```

---

## 15. Versionado, validación y artefactos

El contrato usa versionado semántico: major para cambios incompatibles, minor para ampliaciones compatibles y patch para correcciones de texto/valor que no cambian el comportamiento. El historial queda en `design-system-changelog.md`.

Desde `mi-bigso-frontend/` ejecuta `npm run design-system:validate` para revisar referencias, roles, CSS-safe values y estructura. Ejecuta `npm run design-system:tokens` para regenerar `src/assets/design-system/tokens.css`; añade `-- --watch` para observar cambios del YAML. El generador aplana mapas tipográficos anidados en custom properties individuales y emite temas `.dark` y preferencia del sistema. La regresión visual Playwright vigente captura el header de /design-system en escritorio y móvil; aún no establece baselines visuales para el resto de esa página ni para /. La suite sí verifica navegación, destinos internos, controles desplegables y descargas de /design-system.

## 16. Criterios de aceptación por implementación

Esta lista es una plantilla para cada entrega. Las casillas vacías no indican brechas del design system: se marcan al verificar una experiencia concreta. El contrato define los criterios; la validación de cada aplicación debe dejar evidencia.

### Visual

- [ ] Sin emojis como iconos (solo SVG)
- [ ] Contraste WCAG 4.5:1 verificado (light + dark)
- [ ] Touch targets ≥ 44×44px
- [ ] Hover states sin layout shift
- [ ] Transiciones 150–300ms
- [ ] Un solo botón primario por sección visible
- [ ] Tipografía solo en tamaños de la escala definida

### Funcional

- [ ] Focus visible en todos los interactivos
- [ ] Dark mode completo y funcional
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] Sin scroll horizontal en ningún breakpoint
- [ ] Loading states para toda carga asíncrona
- [ ] Empty states con acción
- [ ] Error states con mensaje útil + acción

### Accesibilidad

- [ ] Labels en todos los inputs
- [ ] `aria-label` en botones sin texto
- [ ] `alt` en imágenes significativas
- [ ] Navegación completa por teclado
- [ ] `prefers-reduced-motion` respetado
- [ ] Skip-to-content link en páginas largas

---

*Documento mantenido por el equipo de diseño de Bigso · v2.3 · 29 de noviembre de 2026*
