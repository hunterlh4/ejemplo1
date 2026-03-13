# Ejemplo1 - E-commerce Product Page

Aplicación web de comercio electrónico desarrollada con React 19, Vite y Tailwind CSS. Página de detalles de producto con galería, variantes, reseñas y recomendaciones.

## Tecnologías

- **Frontend**: React 19 + Vite 8
- **Estilos**: Tailwind CSS 3.4
- **Componentes UI**: Radix UI (Avatar, Separator, Toast)
- **Iconos**: Lucide React
- **Linting**: ESLint 9
- **PostCSS**: Autoprefixer, PostCSS

## Estructura del Proyecto

```
src/
├── App.jsx              # Componente principal
├── main.jsx             # Punto de entrada
├── index.css            # Estilos globales (Tailwind)
├── App.css              # Estilos específicos de App
├── pages/
│   └── ProductPage.jsx  # Página principal de producto
├── components/
│   ├── Navbar.jsx               # Navegación principal
│   ├── ProductGallery.jsx       # Galería de imágenes
│   ├── ProductDetails.jsx       # Detalles del producto
│   ├── ProductDescription.jsx   # Descripción del producto
│   ├── VariantSelector.jsx      # Selector de variantes
│   ├── AddToCartSection.jsx     # Sección añadir al carrito
│   ├── ReviewsSection.jsx       # Sección de reseñas
│   ├── RecommendedProducts.jsx  # Productos recomendados
│   ├── Toast.jsx                # Notificaciones toast
│   └── ui/                      # Componentes UI (Radix)
│       ├── button.jsx
│       ├── card.jsx
│       ├── badge.jsx
│       ├── input.jsx
│       ├── separator.jsx
│       └── avatar.jsx
├── lib/
│   └── utils.js         # Utilidades (cn for classnames)
└── assets/
    ├── images/          # Imágenes de productos
    └── *.svg           # Recursos estáticos
```

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Iniciar servidor de desarrollo |
| `npm run build` | Construir aplicación para producción |
| `npm run lint` | Ejecutar ESLint |
| `npm run preview` | Previsualizar build de producción |

## Componentes Principales

### ProductPage
Página principal que integra todos los componentes del producto.

### Navbar
Barra de navegación con logo, búsqueda y acciones de usuario.

### ProductGallery
Galería de imágenes del producto con navegación.

### ProductDetails
Información del producto: título, precio, calificación, disponibilidad.

### ProductDescription
Descripción detallada del producto.

### VariantSelector
Selector de variantes (color, almacenamiento, etc.).

### AddToCartSection
Botón de añadir al carrito con gestión de cantidad.

### ReviewsSection
Sistema de reseñas con avatar,评级 y comentarios.

### RecommendedProducts
Productos relacionados/recomendados.

### Toast
Sistema de notificaciones usando Radix UI Toast.

## Componentes UI (Radix)

Biblioteca de componentes base basados en Radix UI primitives:

- `Button` - Botones con variantes
- `Card` - Contenedores de contenido
- `Badge` - Etiquetas insignias
- `Input` - Campos de entrada
- `Separator` - Separadores visuales
- `Avatar` - Avatares de usuario

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

El servidor se iniciara en `http://localhost:5173`

## Producción

```bash
npm run build
npm run preview
```

## Licencia

Privado - Todos los derechos reservados