# 🐩 Perle Noire — Portafolio de Diseño de Vestuario

Sitio web de portafolio para **Perle Noire**, una marca de diseño de vestuario. Construido con React + Vite y animaciones con Framer Motion.

![Perle Noire](public/logo-icon.png)

## ✨ Características

- 🎨 Diseño elegante con paleta burgundy, off-white y negro
- 🖋️ Tipografía Bilment (fuente custom)
- 🎬 Animaciones fluidas con Framer Motion (scroll reveal, hover effects)
- 📱 Diseño responsive (mobile-first)
- ⚡ Vite para desarrollo rápido y builds optimizados

## 🛠️ Tech Stack

| Tecnología | Uso |
|------------|-----|
| React 19 | UI / Componentes |
| Vite 8 | Build tool / Dev server |
| Framer Motion | Animaciones |
| Vanilla CSS | Estilos (CSS custom properties) |
| Vercel | Hosting |

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/benhidalgov/PerleNoir.git
cd PerleNoir

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:5173/`

## 📁 Estructura del Proyecto

```
src/
├── assets/
│   └── fonts/           # Bilment Regular + Italic (.otf)
├── components/
│   ├── Navbar.jsx       # Navegación sticky con menú mobile
│   ├── Hero.jsx         # Hero full-screen con logo animado
│   ├── Projects.jsx     # Galería de colecciones
│   ├── About.jsx        # Sección "Sobre Mí"
│   ├── Contact.jsx      # Información de contacto
│   └── Footer.jsx       # Footer con brand y redes
├── App.jsx              # Componente principal
└── index.css            # Design system y estilos globales
```

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Burgundy | `#2A0D10` | Color primario |
| Off-white | `#F7F5F6` | Fondos claros |
| Negro | `#0A0C0C` | Textos y acentos |
| Gold | `#C9A96E` | Detalles decorativos |

## 📦 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generan en la carpeta `dist/`.

## 📄 Licencia

© 2026 Perle Noire. Todos los derechos reservados.