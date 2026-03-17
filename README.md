# ARKON — Construcción e Ingeniería · Demo Website

Sitio web demo de portafolio para una empresa ficticia de construcción y ingeniería civil con sede en Monterrey, Nuevo León. Desarrollado como demostración de presencia digital premium para el sector construcción.

> **Nota:** Todos los datos, proyectos, personas e información de contacto son ficticios y tienen fines exclusivamente demostrativos.

---

## Vista previa

**Marca:** ARKON Construcción e Ingeniería
**Tagline:** Precisión. Estructura. Carácter.
**Ubicación ficticia:** Valle Oriente, Monterrey, N.L.

---

## Stack tecnológico

| Tecnología | Uso |
|---|---|
| React 19 | UI framework |
| TypeScript | Tipado estático |
| Vite 8 | Build tool / dev server |
| CSS puro (custom properties) | Estilos — sin frameworks CSS |
| Lucide React | Iconografía |
| Google Fonts | Playfair Display + Inter |

---

## Estructura del proyecto

```
arkon-web/
├── public/
│   └── assets/
│       ├── logos/          # SVG: main-logo, emblem, logo-light, logo-dark
│       ├── brand/          # Imágenes de hero, equipo, planos, supervisión
│       ├── projects/       # 6 proyectos × 2 imágenes c/u (portada + detalle)
│       ├── team/           # Foto del fundador
│       └── textures/       # Textura de concreto + grid arquitectónico
├── src/
│   ├── App.tsx             # Composición principal de secciones
│   ├── index.css           # Sistema de diseño (tokens, tipografía, grid, botones)
│   └── components/
│       ├── Navbar.tsx/css          # Navbar fijo, transparente → sólido al scroll
│       ├── Hero.tsx/css            # Full-screen con stats y animación de zoom
│       ├── About.tsx/css           # Split layout + badge de año de fundación
│       ├── Services.tsx/css        # Grid 3×2 con hover en línea dorada
│       ├── Projects.tsx/css        # Portafolio con filtros por categoría
│       ├── ProjectModal.tsx/css    # Modal de detalle por proyecto
│       ├── Trajectory.tsx/css      # Timeline + sección de filosofía
│       ├── Founder.tsx/css         # Perfil del fundador con bio y credenciales
│       ├── Differentiators.tsx/css # Banner de métricas + cards de diferenciadores
│       ├── Contact.tsx/css         # Formulario de contacto con estado de éxito
│       └── Footer.tsx/css          # Strip CTA + columnas de links + emblem
├── vercel.json             # Rewrite rule para SPA en Vercel
└── index.html              # Meta SEO en español
```

---

## Secciones del sitio

1. **Hero** — Full-screen con imagen de obra, estadísticas clave y CTA
2. **Nosotros** — Quiénes somos, valores y enfoque de trabajo
3. **Servicios** — 6 líneas de servicio con cards interactivas
4. **Proyectos** — Portafolio de 6 proyectos con filtros y modales de detalle
5. **Trayectoria** — Timeline de hitos + filosofía de la empresa
6. **Fundador** — Perfil de Ing. Roberto Garza Vega con bio y credenciales
7. **Diferenciadores** — Por qué elegir ARKON (métricas + 6 puntos clave)
8. **Contacto** — Formulario con selección de servicio y estado de éxito
9. **Footer** — Strip CTA dorado, links rápidos, datos de contacto

---

## Correr localmente

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## Deploy en Vercel

El proyecto está listo para deploy directo desde GitHub:

1. Importar el repo en [vercel.com](https://vercel.com)
2. Vercel detecta Vite automáticamente
3. Build command: `npm run build`
4. Output directory: `dist`
5. El archivo `vercel.json` ya maneja el routing SPA

---

## Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| `--navy` | `#0d0d1a` | Fondos oscuros principales |
| `--charcoal` | `#1a1a2e` | Fondos secundarios |
| `--gold` | `#b89a5a` | Acento principal, CTAs |
| `--gold-light` | `#d4b87a` | Hover de gold |
| `--off-white` | `#f4f4f0` | Fondo base del sitio |
| `--gray-mid` | `#7a7a90` | Texto secundario |

---

## Notas de diseño

- Tipografía display: **Playfair Display** (serif, para headings y quotes)
- Tipografía body: **Inter** (sans-serif, para texto corrido y UI)
- Sin frameworks CSS — todos los estilos son CSS puro con custom properties
- Mobile-first: filtros de proyectos con scroll horizontal, hero apilado, modales como bottom sheet en móvil
- Animaciones sutiles: zoom en hero, fadeUp en contenido, hover con línea dorada en tarjetas

---

## Reemplazar assets

Para adaptar este demo a una empresa real:

1. Sustituir imágenes en `/public/assets/` con fotos reales
2. Actualizar los SVG en `/public/assets/logos/` con el logo real
3. Editar el contenido en cada componente `.tsx`
4. Actualizar datos de contacto en `Contact.tsx` y `Footer.tsx`

---

Desarrollado con Claude Code · Demo con fines de presentación comercial
