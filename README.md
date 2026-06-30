<div align="center">

# 💼 Portfolio — Javier López Velasco

Portfolio web personal: bilingüe (🇪🇸 / 🇺🇸), con tema claro/oscuro y una
estética inspirada en **Cyberpunk 2077**.

<br />

### 🛠️ Stack & Tecnologías

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

**[Español](#-español) · [English](#-english)**

</div>

---

## 🇪🇸 Español

### 📖 Descripción

Portfolio personal de **Javier López Velasco**, desarrollador Full Stack.
Construido como una SPA con React y Vite, completamente bilingüe (español e
inglés), con modo claro/oscuro y un diseño minimalista de estética cyberpunk
(rojo y amarillo neón).

### ✨ Características

- 🌗 **Tema claro/oscuro** con detección automática de la preferencia del sistema y persistencia.
- 🌐 **Bilingüe (ES/EN)** con cambio de idioma en caliente y banderas.
- 🎨 **Estética Cyberpunk 2077**: paleta rojo + amarillo, foto en marco octagonal con conectores estilo n8n.
- 📱 **Responsive** y accesible (tooltips y etiquetas `aria`).
- 🎬 **Animaciones** al hacer scroll con Framer Motion.
- 📄 **Visor de CV en PDF** integrado (carga diferida).
- 🧩 Contenido **centralizado y fácil de editar** en un único archivo de datos.

### 🧰 Tecnologías

| Categoría        | Tecnologías                                                        |
| ---------------- | ------------------------------------------------------------------ |
| **Framework**    | React 19, Vite 8                                                   |
| **Estilos**      | Tailwind CSS v4, shadcn/ui (Radix UI)                              |
| **Animación**    | Framer Motion                                                      |
| **Iconos**       | Fluent UI System Icons, React Icons (Simple Icons, Font Awesome, Tabler) |
| **PDF**          | react-pdf (pdf.js)                                                 |
| **i18n / extras**| Sistema propio (Context), country-flag-icons                      |
| **Calidad**      | ESLint                                                            |

### 🚀 Puesta en marcha

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo (HMR)
npm run build    # Build de producción en dist/
npm run preview  # Servir el build localmente
npm run lint     # Análisis con ESLint
```

### ✏️ Personalización

- **Contenido** (perfil, sobre mí, skills, experiencia, proyectos, formación,
  certificados): edita `src/data/portfolio.js`. Los campos `{ es, en }` son bilingües.
- **Textos de interfaz** (botones, títulos de sección): `src/i18n/ui.js`.
- **Iconos de tecnologías**: añade entradas en `src/lib/TechIcons.jsx`.
- **Imágenes** en `public/`: `fotoPerfil.jpg` (foto), `cv.pdf` (currículum) y
  los logos de empresas.
- **Colores del tema**: variables CSS en `src/index.css`.

### 📂 Estructura

```
src/
├── components/
│   ├── sections/     # Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
│   ├── ui/           # Componentes shadcn (button, card, dialog, tooltip)
│   └── *.jsx         # ThemeProvider, LanguageToggle, SocialLinks, EntityLogo, ResumeViewer…
├── data/portfolio.js # 📌 Todo el contenido editable
├── i18n/             # ui.js (textos) + LanguageProvider.jsx
└── lib/              # utils, TechIcons, NavIcons
```

---

## 🇺🇸 English

### 📖 Description

Personal portfolio of **Javier López Velasco**, Full Stack developer.
Built as a React + Vite SPA, fully bilingual (Spanish and English), with a
light/dark theme and a minimalist cyberpunk look (neon red and yellow).

### ✨ Features

- 🌗 **Light/dark theme** with automatic OS-preference detection and persistence.
- 🌐 **Bilingual (ES/EN)** with hot language switching and flags.
- 🎨 **Cyberpunk 2077 aesthetic**: red + yellow palette, octagonal photo frame with n8n-style connectors.
- 📱 **Responsive** and accessible (tooltips and `aria` labels).
- 🎬 **Scroll animations** with Framer Motion.
- 📄 Integrated **PDF résumé viewer** (lazy-loaded).
- 🧩 **Centralized, easy-to-edit** content in a single data file.

### 🧰 Tech stack

| Category         | Technologies                                                       |
| ---------------- | ------------------------------------------------------------------ |
| **Framework**    | React 19, Vite 8                                                   |
| **Styling**      | Tailwind CSS v4, shadcn/ui (Radix UI)                             |
| **Animation**    | Framer Motion                                                      |
| **Icons**        | Fluent UI System Icons, React Icons (Simple Icons, Font Awesome, Tabler) |
| **PDF**          | react-pdf (pdf.js)                                                 |
| **i18n / extras**| Custom solution (Context), country-flag-icons                     |
| **Quality**      | ESLint                                                            |

### 🚀 Getting started

```bash
npm install      # Install dependencies
npm run dev      # Development server (HMR)
npm run build    # Production build to dist/
npm run preview  # Serve the build locally
npm run lint     # Run ESLint
```

### ✏️ Customization

- **Content** (profile, about, skills, experience, projects, education,
  certifications): edit `src/data/portfolio.js`. Fields shaped `{ es, en }` are bilingual.
- **UI strings** (buttons, section titles): `src/i18n/ui.js`.
- **Technology icons**: add entries in `src/lib/TechIcons.jsx`.
- **Images** in `public/`: `fotoPerfil.jpg` (photo), `cv.pdf` (résumé) and
  company logos.
- **Theme colors**: CSS variables in `src/index.css`.

### 📂 Structure

```
src/
├── components/
│   ├── sections/     # Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
│   ├── ui/           # shadcn components (button, card, dialog, tooltip)
│   └── *.jsx         # ThemeProvider, LanguageToggle, SocialLinks, EntityLogo, ResumeViewer…
├── data/portfolio.js # 📌 All editable content
├── i18n/             # ui.js (strings) + LanguageProvider.jsx
└── lib/              # utils, TechIcons, NavIcons
```

---

<div align="center">

📌 Consulta el [CHANGELOG](./CHANGELOG.md) para el historial de versiones.

</div>
